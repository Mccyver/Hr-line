require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const jwt = require('jsonwebtoken');
const path = require('path');
const axios = require('axios');

const DB_PATH = path.join(__dirname,'data','hris.db');
const LINE_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN || '';
const JWT_SECRET = process.env.JWT_SECRET || 'demo_secret';

const db = new sqlite3.Database(DB_PATH);
const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname,'public')));
app.use((req,res,next)=>{ res.setHeader('Access-Control-Allow-Origin','*'); next(); });

app.post('/auth/login', (req,res)=>{
  const {username,password} = req.body;
  if(!username || !password) return res.status(400).json({error:'missing'});
  db.get('SELECT system_users.id, username, role_id, password, employees.id as emp_id FROM system_users LEFT JOIN employees ON system_users.employee_id = employees.id WHERE username = ?', [username], (err,row)=>{
    if(err) return res.status(500).json({error:err.message});
    if(!row || row.password !== password) return res.status(401).json({error:'invalid'});
    const token = jwt.sign({uid: row.id, username: row.username, role: row.role_id, emp_id: row.emp_id}, JWT_SECRET, {expiresIn:'12h'});
    res.json({token});
  });
});

app.post('/auth/line-link', (req,res)=>{
  const {lineUserId} = req.body;
  if(!lineUserId) return res.status(400).json({error:'missing'});
  db.get('SELECT id FROM employees WHERE line_user_id = ?', [lineUserId], (err,row)=>{
    if(err) return res.status(500).json({error:err.message});
    if(!row) return res.status(404).json({error:'no-employee'});
    db.get('SELECT id,username,role_id FROM system_users WHERE employee_id = ?', [row.id], (e,uRow)=>{
      if(e) return res.status(500).json({error:e.message});
      const payload = {emp_id: row.id, username: uRow ? uRow.username : 'line_'+lineUserId, role: uRow ? uRow.role_id : 'employee'};
      const token = jwt.sign(payload, JWT_SECRET, {expiresIn:'12h'});
      res.json({token});
    });
  });
});

function authMiddleware(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({error:'noauth'});
  const token = auth.replace('Bearer ','');
  try{
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  }catch(e){
    return res.status(401).json({error:'invalid token'});
  }
}

app.post('/attendance', authMiddleware, (req,res)=>{
  const {type,geo,source} = req.body;
  const emp = req.user.emp_id;
  if(!emp) return res.status(400).json({error:'no-employee'});
  const ts = new Date().toISOString();
  db.run('INSERT INTO attendance(employee_id,timestamp,type,source,geo) VALUES (?,?,?,?,?)', [emp,ts,type || 'in', source || 'liff', geo || null], function(err){
    if(err) return res.status(500).json({error:err.message});
    res.json({ok:true, id:this.lastID, timestamp:ts});
  });
});

app.post('/forms/:id/submissions', authMiddleware, (req,res)=>{
  const formId = req.params.id;
  const payload = JSON.stringify(req.body.payload || {});
  const emp = req.user.emp_id;

  db.get('SELECT system_users.id FROM system_users JOIN roles ON system_users.role_id = roles.id WHERE roles.name = "supervisor" LIMIT 1', [], (err,row)=>{
    const approverSysUserId = row ? row.id : null;
    db.run('INSERT INTO form_submissions(form_id,employee_id,payload,status,current_approver) VALUES (?,?,?,?,?)', [formId,emp,payload,'submitted',approverSysUserId], function(err2){
      if(err2) return res.status(500).json({error:err2.message});
      const submissionId = this.lastID;

      // --- Flex message to LINE ---
      if(approverSysUserId){
        db.get('SELECT employees.line_user_id FROM system_users JOIN employees ON system_users.employee_id = employees.id WHERE system_users.id = ?', [approverSysUserId], (e2,r2)=>{
          if(r2 && r2.line_user_id && LINE_TOKEN){
            const flexBubble = {
              type: "bubble",
              body: {
                type: "box",
                layout: "vertical",
                contents: [
                  { type: "text", text: "You have a new approval request" },
                  { type: "text", text: "form " + String(formId) }
                ]
              },
              footer: {
                type: "box",
                layout: "vertical",
                contents: [
                  {
                    type: "button",
                    action: {
                      type: "uri",
                      label: "Open",
                      uri: "https://hr-line-buddy.lovable.app/liff_leave.html?submission=" + String(submissionId)
                    }
                  }
                ]
              }
            };

            const message = {
              to: r2.line_user_id,
              messages: [
                {
                  type: "flex",
                  altText: "New approval request",
                  contents: flexBubble
                }
              ]
            };

            axios.post('https://api.line.me/v2/bot/message/push', message, {
              headers: {
                Authorization: 'Bearer ' + LINE_TOKEN,
                'Content-Type': 'application/json'
              }
            }).catch(()=>{});
          }
        });
      }

      res.json({ok:true, submissionId});
    });
  });
});

// --- Routes อื่น ๆ ต้องอยู่ข้างนอก route ข้างบน ---
app.post('/webhook/line', (req,res)=>{
  console.log('LINE event', JSON.stringify(req.body));
  res.sendStatus(200);
});

app.post('/line/send', (req,res)=>{
  if(!LINE_TOKEN) return res.status(500).json({error:'no-line-token'});
  axios.post('https://api.line.me/v2/bot/message/push', req.body, { headers: { Authorization: `Bearer ${LINE_TOKEN}`, 'Content-Type':'application/json' } })
    .then(r=>res.json({ok:true, data:r.data}))
    .catch(err=>res.status(500).json({error:err.message}));
});

app.get('/forms', authMiddleware, (req,res)=>{
  db.all('SELECT * FROM forms', [], (err,rows)=>{ if(err) return res.status(500).json({error:err.message}); res.json(rows); });
});

app.get('/submissions', authMiddleware, (req,res)=>{
  db.all('SELECT * FROM form_submissions ORDER BY created_at DESC', [], (err,rows)=>{ if(err) return res.status(500).json({error:err.message}); res.json(rows); });
});

app.get('/', (req,res)=>{ res.sendFile(path.join(__dirname,'public','index.html')); });

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Server listening on', PORT));


const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const dbDir = './data';
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir);
const dbFile = `${dbDir}/hris.db`;
if (fs.existsSync(dbFile)) fs.unlinkSync(dbFile);

const db = new sqlite3.Database(dbFile);

db.serialize(() => {
  db.exec(`PRAGMA foreign_keys = ON;`);

  db.exec(`
    CREATE TABLE employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      employee_code TEXT,
      first_name TEXT,
      last_name TEXT,
      email TEXT,
      phone TEXT,
      department_id INTEGER,
      position_id INTEGER,
      date_hire TEXT,
      status TEXT DEFAULT 'active',
      line_user_id TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE roles (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, description TEXT);
    CREATE TABLE system_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      employee_id INTEGER,
      username TEXT UNIQUE,
      role_id INTEGER,
      password TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      employee_id INTEGER,
      timestamp TEXT,
      type TEXT,
      source TEXT,
      geo TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE forms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      form_code TEXT,
      title TEXT,
      schema_json TEXT,
      created_by INTEGER
    );

    CREATE TABLE form_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      form_id INTEGER,
      employee_id INTEGER,
      payload TEXT,
      status TEXT DEFAULT 'submitted',
      current_approver INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const roles = ['admin','hr_manager','supervisor','payroll','employee'];
  const insertRole = db.prepare("INSERT INTO roles(name,description) VALUES (?,?)");
  roles.forEach(r => insertRole.run(r, r + " role"));
  insertRole.finalize();

  const insertEmp = db.prepare(`INSERT INTO employees(employee_code,first_name,last_name,email,phone,department_id,position_id,date_hire,line_user_id) VALUES (?,?,?,?,?,?,?,?,?)`);
  insertEmp.run('E001','Somchai','Prasert','somchai@example.com','0891000001',1,1,'2020-01-10','U123LINEID');
  insertEmp.run('E002','Suda','Chaiyawan','suda@example.com','0891000002',2,2,'2019-06-20','U456LINEID');
  insertEmp.run('E003','Anan','Suksai','anan@example.com','0891000003',2,2,'2021-03-15',null);
  insertEmp.run('E004','Nipa','Kong','nipa@example.com','0891000004',3,3,'2018-11-01',null);
  insertEmp.run('E005','Demo','User','demo@example.com','0891000011',3,3,'2024-01-01',null);
  insertEmp.finalize();

  const insertSys = db.prepare("INSERT INTO system_users(employee_id,username,role_id,password) VALUES (?,?,?,?)");
  insertSys.run(2,'admin',1,'Demo@1234');
  insertSys.run(2,'hr_manager',2,'Hr@1234');
  insertSys.run(3,'supervisor',3,'Supervisor@123');
  insertSys.run(4,'payroll',4,'Payroll@123');
  insertSys.run(1,'employee1',5,'Employee@123');
  insertSys.finalize();

  db.run(`INSERT INTO forms(form_code,title,created_by,schema_json) VALUES (?,?,?,?)`,
    ['F001','Leave Request',2, JSON.stringify({fields: [{name:'start_date', type:'date'},{name:'end_date', type:'date'},{name:'reason', type:'text'}]})]);

  console.log('Database created at', dbFile);
});

db.close();
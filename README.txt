HRIS Simple Demo - Quick Start (for beginners)

1) Download and unzip this project.
2) Install Node.js (>=16) from https://nodejs.org/
3) Open terminal/command prompt in project folder.
4) Run:
   npm install
   npm run init-db
   # set environment (on Windows use set VAR=... or create a .env file based on .env.example)
   export LIFF_ID=your_liff_id
   export LINE_CHANNEL_ACCESS_TOKEN=your_token
   export JWT_SECRET=demo_secret
   node server.js
5) Open http://localhost:3000 in your browser. For LIFF pages, open on a mobile device or use LIFF via LINE.

If you want me to update LIFF_ID automatically into pages, tell me and I will create a version that injects LIFF_ID from server.
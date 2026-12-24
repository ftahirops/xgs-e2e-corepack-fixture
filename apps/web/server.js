const http = require('http');
const fs = require('fs');
const path = require('path');
const marker = fs.readFileSync(path.join(__dirname, 'dist', 'built.txt'), 'utf8').trim();
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, marker }));
}).listen(Number(process.env.PORT || 3000), '127.0.0.1');

const http = require('http');
const PORT = process.env.PORT || 3000;
const page = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chennai Time</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#f8fafc;font-family:system-ui,sans-serif;text-align:center}
h1{font-weight:500;color:#94a3b8;font-size:1.2rem}#t{font-size:4rem;font-weight:700;font-variant-numeric:tabular-nums}#d{color:#94a3b8;margin-top:.5rem}</style></head>
<body><div><h1>Current time in Chennai (IST)</h1><div id="t"></div><div id="d"></div></div>
<script>function u(){const n=new Date(),o={timeZone:'Asia/Kolkata'};
t.textContent=n.toLocaleTimeString('en-IN',{...o,hour12:true});
d.textContent=n.toLocaleDateString('en-IN',{...o,weekday:'long',year:'numeric',month:'long',day:'numeric'})}
u();setInterval(u,1000)</script></body></html>`;
http.createServer((q,r)=>{
  if(q.url==='/health'){r.writeHead(200);return r.end('ok')}
  r.writeHead(200,{'Content-Type':'text/html'});r.end(page)
}).listen(PORT,()=>console.log('Listening on '+PORT));

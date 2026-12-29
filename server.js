const http=require('http'),fs=require('fs');
const Q={},KEY=process.env.KEY||'cambia-esto';
http.createServer((req,res)=>{
 const u=new URL(req.url,'http://x'),room=u.searchParams.get('r');
 if(u.pathname==='/'){res.setHeader('content-type','text/html');return res.end(fs.readFileSync('index.html'));}
 if(u.searchParams.get('k')!==KEY){res.statusCode=403;return res.end();}
 const q=Q[room]=Q[room]||{c:[],w:null};
 if(u.pathname==='/send'){let b='';req.on('data',d=>b+=d);req.on('end',()=>{q.c.push(b);if(q.w){const w=q.w;q.w=null;w.end(JSON.stringify(q.c.splice(0)));}res.end('ok');});return;}
 if(u.pathname==='/poll'){
  if(q.c.length)return res.end(JSON.stringify(q.c.splice(0)));
  if(q.w)q.w.end('[]');
  q.w=res;setTimeout(()=>{if(q.w===res){q.w=null;res.end('[]');}},25000);return;}
 res.statusCode=404;res.end();
}).listen(process.env.PORT||3000);

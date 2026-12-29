import html from './index.html';
export class Room {
  constructor(){this.c=[];this.w=null}
  async fetch(req){
    if(new URL(req.url).pathname==='/send'){
      this.c.push(await req.text());
      if(this.w)this.w(this.c.splice(0));
      return new Response('ok');
    }
    if(this.c.length)return Response.json(this.c.splice(0));
    if(this.w)this.w([]);
    return new Promise(res=>{
      const done=a=>{clearTimeout(t);if(this.w===done)this.w=null;res(Response.json(a))};
      const t=setTimeout(()=>done([]),25000);
      this.w=done;
    });
  }
}
export default {
  fetch(req,env){
    const u=new URL(req.url);
    if(u.pathname==='/')return new Response(html,{headers:{'content-type':'text/html;charset=utf-8'}});
    if(u.pathname!=='/send'&&u.pathname!=='/poll')return new Response('',{status:404});
    if(!env.KEY||u.searchParams.get('k')!==env.KEY)return new Response('',{status:403});
    return env.ROOM.get(env.ROOM.idFromName(u.searchParams.get('r')||'sala1')).fetch(req);
  }
}

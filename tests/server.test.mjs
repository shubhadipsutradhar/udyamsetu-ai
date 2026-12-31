import test from 'node:test';
import assert from 'node:assert/strict';
import { server, finance } from '../server.mjs';
const p={idea:'Snack packs',market:'Siliguri',customer:'Students',price:80,cost:45,fixed:1500,units:100,budget:10000};
test('finance baseline and risk',()=>{let m=finance(p);assert.equal(m.margin,35);assert.equal(m.breakEven,43);assert.equal(m.profit,2000);assert.equal(finance({...p,price:30}).breakEven,null);assert.throws(()=>finance({...p,units:-1}));});
test('HTTP flow and input controls',async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
 const send=(body,headers={})=>fetch(url+'/api/generate',{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)});
 try {let home=await fetch(url);assert.equal(home.status,200);assert.ok(home.headers.get('content-security-policy'));assert.ok((await home.text()).includes('UdyamSetu'));
 for(const lang of ['en','bn','hi']){const res=await send({profile:p,lang,kind:'plan',consent:false});assert.equal(res.status,200);const out=await res.json();assert.equal(out.mode,'template');assert.equal(out.metrics.breakEven,43);assert.ok(out.text.length>50);assert.ok(out.sources.length>0)}
 let res=await send({profile:p,lang:'en',kind:'chat',query:'my PAN ABCDE1234F'});assert.equal(res.status,400);
 assert.equal((await send({profile:{...p,price:-1},lang:'en',kind:'plan'})).status,400);
 assert.equal((await send({profile:p,lang:'en',kind:'pitch'},{origin:'https://evil.example'})).status,403);
 assert.equal((await fetch(url+'/.env')).status,404);
 assert.equal((await send({profile:p,lang:'en',kind:'unknown'})).status,400);
 assert.equal((await send({profile:p,lang:'en',kind:'message'})).status,200);
 }finally{await new Promise(r=>server.close(r))}
});

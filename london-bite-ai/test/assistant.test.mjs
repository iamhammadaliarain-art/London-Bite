import test from 'node:test';import assert from 'node:assert/strict';
import {sanitizeMenu,localReply,shortlist,recommendationReply,language,fallback} from '../src/core.mjs';
import worker,{selectedIds} from '../src/worker.mjs';
const product=(id,name,subtitle,category,price,available=true)=>({id,name,subtitle,category,available,variants:[{label:'Regular',price,available}]});
const menu=sanitizeMenu({availabilityLive:true,products:[product('zinger','Ilford Crunch','Zinger Burger','Burgers',399),product('wrap','Zingeratha','Wrapped with flavour','Wraps',399),product('deal','Zinger Deal','Burger and fries','Deals',649),product('bbq','BBQ Wrap','','Wraps',649),product('sold','Pizza','Classic pizza','Pizza',699,false)]});
test('current availability required',()=>{assert.equal(sanitizeMenu({availabilityLive:false,products:[]}),null);assert.equal(menu.length,4)});
test('price and size lookup uses verified data',()=>{assert.match(localReply('Zinger Burger price',menu),/399/);assert.match(localReply('Pizza price',menu),/sold out/);assert.match(localReply('unknown item price',menu),/can.t confirm/)});
test('no tokens for quick tasks',()=>{assert.match(localReply('Timings & Location'),/3:30 AM/);assert.match(localReply('Mild vs Spicy'),/Mild/);assert.match(localReply('BiteLink'),/GPS/);assert.match(localReply("Today's Deals",menu),/649/)});
test('language, topic and safety',()=>{assert.equal(language('Zinger kitne ka hai'),'roman');assert.equal(language('قیمت کیا ہے'),'ur');assert.match(localReply('BBQ wrap price',menu),/do not serve/);assert.match(localReply('write python coding'),/only/)});
test('recommendation cannot invent ID or recommend sold-out items',()=>{const items=shortlist(menu,'recommend burger');assert.ok(!items.some(p=>p.id==='sold'||p.id==='bbq'));assert.equal(recommendationReply(['bogus'],items,'en'),fallback('en'));assert.match(recommendationReply(['zinger'],items,'en'),/399/)});
test('worker fast path and origin blocking',async()=>{const make=(origin,message)=>new Request('https://worker.test/chat',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({message})});const r=await worker.fetch(make('https://londonbite.com','Timings'),{});assert.equal((await r.json()).mode,'local');assert.equal((await worker.fetch(make('https://evil.test','Timings'),{})).status,403)});
test('quota denial never invokes AI; model output only uses validated IDs',async()=>{
 const saved=globalThis.fetch;globalThis.fetch=async()=>Response.json({availabilityLive:true,products:[product('zinger','Ilford Crunch','Zinger Burger','Burgers',399)]});
 const make=()=>new Request('https://worker.test/chat',{method:'POST',headers:{Origin:'https://londonbite.com','Content-Type':'application/json','CF-Connecting-IP':'198.51.100.1'},body:JSON.stringify({message:'Recommend a burger'})});
 let calls=0,permit=false;
 const env={SYSTEM_PROMPT:'restaurant rules',AI_ENABLED:'true',QUOTA:{idFromName:()=>1,get:()=>({fetch:async()=>Response.json({allowed:permit})})},AI:{run:async(model,params)=>{calls++;assert.equal(params.max_tokens,160);return {response:'{"ids":["zinger"]}'}}}};
 try{let r=await worker.fetch(make(),env);const limited=await r.json();assert.equal(limited.mode,'local');assert.equal(limited.stage,'grounded_quota');assert.match(limited.reply,/399/);assert.equal(calls,0);permit=true;r=await worker.fetch(make(),env);const v=await r.json();assert.equal(v.mode,'ai');assert.match(v.reply,/399/);assert.equal(calls,1);}finally{globalThis.fetch=saved;}
});

test('model output tolerates JSON fences or structured response; rejects unknown items',()=>{
 const candidates=shortlist(menu,'recommend burger');
 assert.deepEqual(selectedIds({response:{ids:['zinger']}},candidates),['zinger']);
 assert.deepEqual(selectedIds({response:'here is the result: {"ids":["zinger"]}'},candidates),['zinger']);
 assert.deepEqual(selectedIds({response:'Ilford Crunch'},candidates),['zinger']);
 assert.deepEqual(selectedIds({response:'{"ids":["bogus"]}'},candidates),[]);
 assert.deepEqual(selectedIds({response:'No food recommendations.'},candidates),[]);
});


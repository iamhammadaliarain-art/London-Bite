// Usage: node test/live-catalog-replay.mjs /path/to/menu.json /path/to/info.json
// Local deterministic Worker execution against a recently captured public catalog.
// No live chat POSTs or paid model calls; a synthetic model selects an allowed ID.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import worker from '../src/worker.mjs';
import {sanitizeMenu,sanitizeInfo,localReply,intentOf,language,shortlist,groundedRecommendation,quickChoices,resolveFollowup} from '../src/core.mjs';
const [menuPath,infoPath]=process.argv.slice(2);
const rawMenu=JSON.parse(readFileSync(menuPath,'utf8')),rawInfo=JSON.parse(readFileSync(infoPath,'utf8'));
const menu=sanitizeMenu(rawMenu),info=sanitizeInfo(rawInfo);assert.ok(menu?.length&&info);
const qbank=['questions.txt','conversation-questions.txt','extended-questions.txt'].flatMap(f=>readFileSync(new URL(f,import.meta.url),'utf8').trim().split('\n').filter(Boolean));
const request=message=>new Request('https://worker.test/chat',{method:'POST',headers:{Origin:'https://londonbite.com','Content-Type':'application/json','CF-Connecting-IP':'198.51.100.1'},body:JSON.stringify({message})});
const real=globalThis.fetch;globalThis.fetch=async target=>Response.json(String(target).includes('bite-ai-info')?rawInfo:rawMenu);
const states={local:0,ai:0,fallback:0};let calls=0,allowed=0;
const env={SYSTEM_PROMPT:'test only',AI_ENABLED:'true',QUOTA:{idFromName:()=>1,get:()=>({fetch:async()=>{allowed++;return Response.json({allowed:true})}})},AI:{run:async(_model,o)=>{calls++;assert.equal(o.max_tokens,160);return {response:JSON.stringify({ids:shortlist(menu,o.messages[1].content).slice(0,3).map(p=>p.id)})}}}};
const results=[];
try {
 for(const q of qbank){
  const before=calls;const res=await worker.fetch(request(q),env);assert.equal(res.status,200,q);const b=await res.json();
  assert.ok(typeof b.reply==='string'&&b.reply.trim().length>8,q);if(intentOf(q)!=='no_bbq')assert.doesNotMatch(b.reply,/\b(?:BBQ Wrap|Tikka Pizza|Seekh Kabab)\b/i,q);
  assert.ok(b.mode in states,q);states[b.mode]++;if(intentOf(q)!=='recommend')assert.equal(calls,before,q);
  results.push({q,intent:intentOf(q),lang:language(q),mode:b.mode,answer:b.reply});
 }
 assert.equal(calls,allowed);
 const get=q=>results.find(x=>x.q===q)?.answer||localReply(q,menu,language(q),info);
 assert.match(get('Main theek hoon'),/Allah aap ko khush rakhe/);
 assert.match(get('Meri family bhi theek hai'),/ghar walon/);
 assert.match(get('Tumhari family kaisi hai?'),/AI/);
 assert.match(get('Kia hal hain?'),/Alhamdulillah/);
 assert.match(get('Junior Bite mein kya kya milta hai?'),/4 nuggets/i);
 assert.match(get('Kids meal mein kya milta hai?'),/The Junior Bite/);
 assert.match(get('Small Pizza Duo mein kya milta hai?'),/2 Small Classic Pizzas/);
 assert.match(get('Family Feast mein kya kya hota hai'),/10 Nuggets/);
 assert.match(get('Veggie Lover Pizza price'),/Veggie Lover Pizza/);
 assert.match(get('Crunchy wings mein kya kya hota hai?'),/recipe|ingredients/i);
 assert.match(get('Wings under Rs 500'),/London Crunch Wings/);
 assert.doesNotMatch(get('Wings under Rs 500'),/London Peri Wings/);
 assert.match(get('London Mighty aur Ilford Crunch mein kya farq hai?'),/London Mighty[\s\S]*Ilford Crunch|Ilford Crunch[\s\S]*London Mighty/);
 assert.match(get('Double Patty aur Single Patty mein kya farq hai?'),/ek patty|one patty/i);
 assert.match(get('Payment cut gai'),/Maazrat/);
 assert.match(get('Aaj band hai?'),/orders|ordering/);
 assert.match(get('Mera order cancel karo'),/cancellation/);
 const budget=localReply('Recommend me meal under 500',menu);assert.match(budget,/under Rs 500/);assert.match(budget,/not an official deal/);assert.ok(quickChoices('Recommend me meal under 500',menu,budget).some(x=>x.label==='More options'));
 for(const price of budget.matchAll(/Rs (\d+)/g))assert.ok(Number(price[1])<=500);
 const deals=localReply('Today\'s deals',menu);assert.match(deals,/Zinger Deal/);assert.match(deals,/fries and a regular drink/i);
 const more=quickChoices("Today's deals",menu,deals).find(x=>x.label==='More deals');assert.ok(more);assert.notEqual(localReply(more.question,menu),deals);
 assert.doesNotMatch(groundedRecommendation(menu,'Recommend a beef burger'),/Chicken Nuggets|Small Water/);
 assert.match(localReply(resolveFollowup('ingredients','Crunchy wings'),menu),/London Crunch Wings/);
 // Quota exhaustion must keep the user in local, verified recommendations.
 const free={...env,QUOTA:{idFromName:()=>1,get:()=>({fetch:async()=>Response.json({allowed:false})})}};
 const quota=await (await worker.fetch(request('Recommend a chicken burger'),free)).json();assert.equal(quota.mode,'local');assert.match(quota.reply,/Ilford Crunch|Chelsea Classic|Camden Peri|Brixton Blaze/);
 console.log(JSON.stringify({total:qbank.length,states,modelMockCalls:calls,products:menu.length,checks:'All targeted assertions passed'}));
 process.stdout.write(results.map(r=>JSON.stringify(r)).join('\n')+'\n');
}finally{globalThis.fetch=real;}

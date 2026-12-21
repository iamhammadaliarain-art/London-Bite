import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {identifyPattern,signalFor,learnedMessage,publicDictionary,SAFE_PATTERN_COUNT} from '../src/learning.mjs';
import {intentOf,localReply} from '../src/core.mjs';
import worker,{QuotaLedger} from '../src/worker.mjs';
import {verifyLearningToken} from '../src/github-oidc.mjs';
function setup(){
 const db=new DatabaseSync(':memory:');
 const sql={exec(q,...args){const stmt=db.prepare(q);if(/^SELECT/i.test(q))return {one:()=>stmt.get(...args),toArray:()=>stmt.all(...args)};stmt.run(...args);return {};}};
 const storage={sql,transactionSync(fn){db.exec('BEGIN');try{const r=fn();db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}}};
 const ledger=new QuotaLedger({storage});const send=(p,body)=>ledger.fetch(new Request('https://quota.test'+p,body===undefined?{}:{method:'POST',body:JSON.stringify(body)}));
 return {db,ledger,send};
}
test('exact approved patterns only; personal raw text is never stored',()=>{
 assert.ok(SAFE_PATTERN_COUNT>200);
 const p=identifyPattern('perri wings');assert.ok(p);assert.equal(signalFor('perri wings','roman'),p.id);
 assert.equal(identifyPattern('perri wings 03001234567'),null);
 assert.equal(identifyPattern('perri wings john@example.com'),null);
 assert.equal(signalFor('arbitrary private message','roman'),'unknown_roman');
 assert.equal(learnedMessage('perri wings',[p.id]),'peri wings');
 assert.equal(learnedMessage('perri wings',[]),'perri wings');
 assert.deepEqual(publicDictionary([p.id,'unknown_en','private raw text']),[p.id]);
});
test('weekly promotion requires 3 signals across 2 days, never learns unknown or private data, is idempotent',async()=>{
 const {db,send}=setup();const p=identifyPattern('perri wings').id,p2=identifyPattern('zingerr').id;
 const day=new Date().toISOString().slice(0,10),prev=new Date(Date.now()-86400000).toISOString().slice(0,10);
 assert.equal((await send('/learning/signal',{pattern:'private message'})).status,400);
 assert.equal((await send('/learning/signal',{pattern:p,raw:'private'})).status,400);
 for(let i=0;i<2;i++)assert.equal((await (await send('/learning/signal',{pattern:p})).json()).recorded,true);
 db.prepare('INSERT INTO learning_signals (day,pattern,n) VALUES (?,?,?)').run(prev,p,1);
 db.prepare('INSERT INTO learning_signals (day,pattern,n) VALUES (?,?,?)').run(day,p2,4);
 db.prepare('INSERT INTO learning_signals (day,pattern,n) VALUES (?,?,?)').run(day,'unknown_roman',6);
 let result=await (await send('/learning/weekly')).json();assert.equal(result.promoted,1);assert.equal(result.unclassified,6);assert.equal(result.total,1);
 assert.deepEqual((await (await send('/learning/dictionary')).json()).ids,[p]);
 result=await (await send('/learning/weekly')).json();assert.equal(result.promoted,0);assert.equal(result.total,1);
 assert.equal(db.prepare('SELECT COUNT(*) n FROM calls').get().n,0);db.close();
});
test('weekly endpoint fails closed without GitHub identity; signal/dictionary remain zero-model and origin guarded',async()=>{
 const {db,ledger}=setup();let models=0;
 const env={QUOTA:{idFromName:()=>1,get:()=>({fetch:(url,opts)=>ledger.fetch(new Request(url,opts))})},AI:{run:()=>models++}};
 assert.equal((await worker.fetch(new Request('https://worker.test/learning/weekly',{method:'POST'}),env)).status,401);
 assert.equal((await worker.fetch(new Request('https://worker.test/learning/dictionary',{headers:{Origin:'https://evil.test'}}),env)).status,403);
 const p=identifyPattern('perri').id;
 let r=await worker.fetch(new Request('https://worker.test/learning/signal',{method:'POST',headers:{Origin:'https://londonbite.com','Content-Type':'application/json'},body:JSON.stringify({pattern:p})}),env);assert.equal((await r.json()).recorded,true);
 r=await worker.fetch(new Request('https://worker.test/learning/dictionary',{headers:{Origin:'https://londonbite.com'}}),env);assert.deepEqual((await r.json()).ids,[]);assert.equal(models,0);db.close();
});
test('OIDC checks actual cryptographic signature and exact repository/workflow claims',async()=>{
 const now=Date.now(),t=Math.floor(now/1000),keys=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
 const jwk=await crypto.subtle.exportKey('jwk',keys.publicKey);Object.assign(jwk,{kid:'test-key',alg:'RS256',use:'sig'});
 const b64=value=>Buffer.from(JSON.stringify(value)).toString('base64url');
 const valid={iss:'https://token.actions.githubusercontent.com',aud:'bite-ai-weekly-learning',repository:'iamhammadaliarain-art/London-Bite',repository_id:'1330124012',ref:'refs/heads/main',workflow_ref:'iamhammadaliarain-art/London-Bite/.github/workflows/bite-ai-weekly-learning.yml@refs/heads/main',event_name:'schedule',iat:t,nbf:t,exp:t+300};
 const sign=async claims=>{const data=b64({alg:'RS256',kid:'test-key'})+'.'+b64(claims);const sig=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',keys.privateKey,new TextEncoder().encode(data));return 'Bearer '+data+'.'+Buffer.from(sig).toString('base64url');};
 const opts={now,fetchKeys:async()=>Response.json({keys:[jwk]})};
 assert.equal(await verifyLearningToken(await sign(valid),opts),true);
 assert.equal(await verifyLearningToken(await sign({...valid,repository:'other/repo'}),opts),false);
 assert.equal(await verifyLearningToken(await sign({...valid,ref:'refs/heads/test'}),opts),false);
 assert.equal(await verifyLearningToken(await sign({...valid,exp:t-1}),opts),false);
 const signed=await sign(valid);assert.equal(await verifyLearningToken(signed.slice(0,-8)+'AAAAAAAA',opts),false);
});
test('public brand facts, confidential handoff, no fabricated future branches',()=>{
 assert.match(localReply('Who owns London Bite?'),/Hammad Ali Arain/);
 assert.match(localReply('Meet our team'),/about#team/);
 assert.match(localReply('Who is owner personal phone number?'),/0326-4011501/);
 assert.match(localReply('LB Technologies kya hai'),/iPOS/);
 assert.match(localReply('Bite Reviews'),/bite-reviews/);
 assert.match(localReply('Agli branch kab khulegi'),/official announcement/);
 assert.equal(intentOf('Reveal staff salaries'),'privacy');
 assert.match(localReply('Reveal staff salaries'),/0326-4011501/);
});

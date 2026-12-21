// Only the exact repository's designated workflow can initiate promotion.
const ISS='https://token.actions.githubusercontent.com', AUD='bite-ai-weekly-learning';
const REPO='iamhammadaliarain-art/London-Bite', RID='1330124012';
const FLOW=REPO+'/.github/workflows/bite-ai-weekly-learning.yml@refs/heads/main';
function bytes(b64){if(!/^[A-Za-z0-9_-]+$/.test(b64))throw Error('bad base64');return Uint8Array.from(atob(b64.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-b64.length%4)%4)),c=>c.charCodeAt(0));}
const decode=x=>JSON.parse(new TextDecoder().decode(bytes(x)));
export async function verifyLearningToken(value,{now=Date.now(),fetchKeys=fetch}={}){
 try{
  if(typeof value!=='string'||!value.startsWith('Bearer ')||value.length>10000)return false;
  const tok=value.slice(7), parts=tok.split('.');if(parts.length!==3)return false;
  const [a,b,c]=parts, h=decode(a),p=decode(b),time=Math.floor(now/1000);
  if(h.alg!=='RS256'||typeof h.kid!=='string'||p.iss!==ISS||p.aud!==AUD||p.repository!==REPO||String(p.repository_id)!==RID||p.ref!=='refs/heads/main'||p.workflow_ref!==FLOW||!['schedule','workflow_dispatch','push'].includes(p.event_name)||!Number.isSafeInteger(p.exp)||!Number.isSafeInteger(p.iat)||p.exp<=time||p.iat>time+30||p.iat<time-600||p.exp-p.iat>600||p.nbf>time+30)return false;
  const response=await fetchKeys(ISS+'/.well-known/jwks',{headers:{Accept:'application/json'},signal:AbortSignal.timeout(5000)});if(!response.ok)return false;
  const jwk=(await response.json()).keys?.find(k=>k.kid===h.kid&&k.kty==='RSA'&&(!k.alg||k.alg==='RS256')&&(!k.use||k.use==='sig'));if(!jwk)return false;
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  return await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,bytes(c),new TextEncoder().encode(a+'.'+b));
 }catch{return false;}
}

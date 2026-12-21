import {SITE,WA,MENU_URL,MAX_MESSAGE,language,localReply,fallback,sanitizeMenu} from './core.mjs';
const ENDPOINT='https://london-bite-ai.iam-hammadaliarain.workers.dev/chat';
const allowed=location.hostname==='londonbite.com'||location.hostname==='www.londonbite.com'||location.hostname==='app.londonbite.com';
const excluded=!['/','/menu','/deals','/bite-club','/app','/about','/announcements'].includes(location.pathname.replace(/\/$/,'')||'/')||['management','admin','checkout'].some(k=>new URLSearchParams(location.search).has(k));
if(allowed&&!excluded&&!document.querySelector('lb-ai-chat')){
 const el=document.createElement('lb-ai-chat');document.body.append(el);const shadow=el.attachShadow({mode:'open'});
 shadow.innerHTML=`<style>
 :host{all:initial;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#f6efe2;--cream:#f6efe2;--blue:#243e8a;--red:#a62b37;--edge:#564f49}
 *,*:before,*:after{box-sizing:border-box}
 button,a,input{font:inherit}
 button,a{touch-action:manipulation;cursor:pointer}
 button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #89adff;outline-offset:3px}
 .launcher{position:fixed;right:18px;bottom:calc(82px + env(safe-area-inset-bottom));z-index:9994;border:1px solid #f6efe24a;border-radius:28px;padding:12px 17px;display:flex;align-items:center;gap:9px;background:#16171b;color:var(--cream);box-shadow:0 8px 32px #0005;font-size:14px;font-weight:700;min-height:48px}
 .launcher svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8}
 .sheet{position:fixed;right:18px;bottom:calc(142px + env(safe-area-inset-bottom));z-index:9995;width:min(385px,calc(100vw - 36px));height:min(590px,calc(100dvh - 170px));border:1px solid #d2c5af;box-shadow:0 14px 80px #0008;background:var(--cream);color:#222;overflow:hidden;border-radius:24px;display:flex;flex-direction:column;animation:appear .2s ease;isolation:isolate}
 .sheet[hidden],.veil[hidden]{display:none!important}
 @keyframes appear{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
 header{display:flex;align-items:center;gap:12px;background:#1e2128;color:var(--cream);padding:18px 17px;border-top:4px solid var(--red)}
 .mark{display:grid;place-items:center;width:38px;height:38px;border:1px solid #f6efe263;background:var(--blue);border-radius:12px;font-family:Georgia,serif;font-size:21px;font-weight:bold}
 .header-copy{flex:1}.header-copy strong{font-family:Georgia,serif;font-size:22px;font-weight:600;display:block}.header-copy small{font-size:12px;color:#d8d2c6;display:block;margin-top:3px}
 .close{color:var(--cream);background:transparent;border:1px solid #f6efe24a;border-radius:50%;width:36px;height:36px;font-size:24px;line-height:1}
 .history{flex:1;min-height:0;overflow:auto;padding:17px;display:flex;flex-direction:column;gap:11px;overscroll-behavior:contain}
 .bubble{max-width:92%;padding:11px 13px;font-size:14px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:14px;border:1px solid #d7cbb6;background:#fffdf9;color:#25221f}
 .bubble.user{align-self:flex-end;background:var(--blue);color:#fff;border-color:var(--blue);border-bottom-right-radius:4px}
 .bubble.bot{align-self:flex-start;border-bottom-left-radius:4px}
 .chips{display:flex;gap:6px;flex-wrap:wrap;padding:5px 13px 10px;border-top:1px solid #d9cdbb}
 .chip{border:1px solid #c5bba9;border-radius:20px;background:#fffdf9;padding:7px 10px;color:#27366d;font-size:12px;font-weight:650;min-height:36px}
 .actions{padding:6px 13px 9px;display:grid;grid-template-columns:1fr 1fr;gap:7px}.actions a{color:white;background:var(--blue);font-size:12px;min-height:43px;text-align:center;display:flex;align-items:center;justify-content:center;text-decoration:none;border-radius:11px;font-weight:700;padding:6px}.actions a+ a{background:var(--red)}
 form{display:flex;gap:7px;padding:8px 13px;background:#e9dfce} input{min-width:0;flex:1;height:43px;border:1px solid #b4ab9d;border-radius:11px;background:#fffdf9;padding:8px 11px;font-size:16px;color:#16171b} .send{width:54px;border:0;border-radius:11px;background:#1e2128;color:#fff;font-weight:bold}
 button:disabled{opacity:.52;cursor:default}
 footer{text-align:center;color:#61594f;font-size:11px;padding:6px 8px 10px;background:#e9dfce}
 .veil{display:none}@media(max-width:600px){.sheet{bottom:0;right:0;width:100%;height:min(82dvh,680px);border-radius:22px 22px 0 0;padding-bottom:env(safe-area-inset-bottom)}.veil{display:block;position:fixed;background:#0007;inset:0;z-index:9993;border:0;width:100%;height:100%}.launcher{right:12px;bottom:calc(83px + env(safe-area-inset-bottom))}.sheet .bubble{font-size:15px}}
 @media(prefers-reduced-motion:reduce){.sheet{animation:none}}
 </style><button class="launcher" aria-expanded="false" aria-controls="lb-ai-drawer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5h16v12H10l-6 4v-16Z"/><path d="M8 10h8m-8 3h5"/></svg>London Bite AI</button><button hidden class="veil" aria-label="Close chat"></button>
 <section hidden class="sheet" id="lb-ai-drawer" role="dialog" aria-label="London Bite AI"><header><div class="mark" aria-hidden="true">LB</div><div class="header-copy"><strong>London Bite AI</strong><small>Menu, deals &amp; ordering</small></div><button class="close" aria-label="Close chat">×</button></header>
 <div class="history" role="log" aria-live="polite"><div class="bubble bot">Welcome to London Bite! Ask me about our menu, deals or ordering.</div></div>
 <div class="chips"><button class="chip">Today's Deals</button><button class="chip">Mild vs Spicy</button><button class="chip">Timings &amp; Location</button><button class="chip">Order on WhatsApp</button></div>
 <div class="actions"><a href="${SITE}/menu">Order on Website</a><a href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp 0326-4011501</a></div>
 <form><input aria-label="Your message" placeholder="Ask in Urdu or English…" maxlength="${MAX_MESSAGE}" autocomplete="off" required><button type="submit" class="send">Send</button></form><footer>Powered by Cloudflare AI</footer></section>`;
 const $=s=>shadow.querySelector(s),sheet=$('.sheet'),veil=$('.veil'),launcher=$('.launcher'),field=$('input'),history=$('.history');
 let busy=false;
 function toggle(open){sheet.hidden=!open;veil.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open){$('.close').focus();history.scrollTop=history.scrollHeight;}else launcher.focus();}
 launcher.onclick=()=>toggle(sheet.hidden);$('.close').onclick=veil.onclick=()=>toggle(false);
 shadow.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden){e.preventDefault();toggle(false)}});
 function bubble(text,kind){const b=document.createElement('div');b.className='bubble '+kind;b.dir='auto';b.textContent=text;history.append(b);history.scrollTop=history.scrollHeight;return b}
 async function submit(value){
  const msg=value.trim();if(!msg||msg.length>MAX_MESSAGE||busy)return;busy=true;field.value='';bubble(msg,'user');const pending=bubble('…','bot');$('.send').disabled=true;shadow.querySelectorAll('.chip').forEach(b=>b.disabled=true);
  const lang=language(msg);
  try{
   let answer=localReply(msg,null,lang);if(answer)pending.dataset.mode='local';
   if(!answer){
    // Read the same public menu as the storefront; never use cached member data.
    let menu=null;try{const r=await fetch(MENU_URL,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(6000)});if(r.ok)menu=sanitizeMenu(await r.json());}catch{}
    answer=localReply(msg,menu,lang);if(answer)pending.dataset.mode='local';
    if(!answer&&menu){const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({message:msg}),signal:AbortSignal.timeout(15000)});if(r.ok){const x=await r.json();if(typeof x.reply==='string'){answer=x.reply;pending.dataset.mode=String(x.mode||'unknown');if(typeof x.stage==='string')pending.dataset.stage=x.stage;}}}
   }
   pending.textContent=answer||fallback(lang);
  }catch{pending.textContent=fallback(lang)}finally{busy=false;$('.send').disabled=false;shadow.querySelectorAll('.chip').forEach(b=>b.disabled=false);history.scrollTop=history.scrollHeight;}
 }
 $('form').onsubmit=e=>{e.preventDefault();void submit(field.value);};
 shadow.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{if(b.textContent==='Order on WhatsApp'){window.open(WA,'_blank','noopener,noreferrer');return;}void submit(b.textContent);});
}

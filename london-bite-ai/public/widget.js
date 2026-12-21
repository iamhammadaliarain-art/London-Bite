import {SITE,WA,MENU_URL,INFO_URL,MAX_MESSAGE,language,localReply,fallback,sanitizeMenu,sanitizeInfo,dataNeeded,intentOf,tr,quickChoices,resolveFollowup,FEEDBACK_TOPICS,groundedRecommendation} from './core.mjs?v=4.2';
import {identifyPattern,learnedMessage,canonicalRepair,signalFor,publicDictionary} from './learning.mjs?v=4.2';
const ENDPOINT='https://london-bite-ai.iam-hammadaliarain.workers.dev/chat';
const allowed=['londonbite.com','www.londonbite.com','app.londonbite.com'].includes(location.hostname);
const path=location.pathname.replace(/\/$/,'')||'/';
const qp=new URLSearchParams(location.search);
const excluded=!(path==='/'||path==='/app'||path==='/about'||path==='/deals'||path==='/announcements'||path==='/terms'||path==='/bite-link'||path==='/bite-reviews'||path==='/cake-bouquet-chocolate-delivery'||path==='/menu'||path.startsWith('/menu/')||path.startsWith('/bite-club/'))||['management','admin','checkout','order','key','token','portal'].some(k=>qp.has(k));
if(allowed&&!excluded&&!document.querySelector('lb-ai-chat')){
 const el=document.createElement('lb-ai-chat');document.body.append(el);const shadow=el.attachShadow({mode:'open'});
 const mascot=SITE+'/lb-ai/mascot.webp';
 const learningURL=ENDPOINT.replace('/chat','/learning/');
 shadow.innerHTML=`<style>
 :host{all:initial;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#f8edda;--navy:#101b34;--royal:#263f87;--red:#ad2438;--cream:#f7f1e7;--ink:#1b253a;--edge:#dbd2c5}
 *,*:before,*:after{box-sizing:border-box} button,a,input{font:inherit}button,a{touch-action:manipulation;cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #7e9fff;outline-offset:3px}
 [hidden]{display:none!important}
 .avatar{display:inline-block;flex:none;border-radius:50%;background-image:url('${mascot}');background-size:151% auto;background-position:center 8%;background-repeat:no-repeat;background-color:#0e1431;border:1px solid #e0bd864d;box-shadow:0 3px 10px #0002}
 .launcher{position:fixed;right:18px;bottom:calc(82px + env(safe-area-inset-bottom));z-index:9994;display:flex;align-items:center;gap:9px;min-height:59px;padding:5px 15px 5px 6px;background:linear-gradient(140deg,#1d3370,#101b34);border:1px solid #ffffff28;color:#fff8ed;border-radius:40px;box-shadow:0 7px 26px #0005;font-size:15px;font-weight:750;letter-spacing:.01em}
 .launcher .avatar{width:46px;height:46px;transition:transform .2s}.launcher:hover .avatar{transform:rotate(-7deg) scale(1.05)}.launcher small{display:block;font-size:10px;color:#d4e1f7;font-weight:550;margin-top:2px}
 .veil{position:fixed;inset:0;background:#07112753;border:0;z-index:9993;width:100%;height:100%;cursor:default}
 .sheet{position:fixed;right:18px;bottom:calc(154px + env(safe-area-inset-bottom));z-index:9995;width:min(410px,calc(100vw - 36px));height:min(690px,calc(100dvh - 170px));border:1px solid #c3b79f;background:var(--cream);color:var(--ink);overflow:hidden;border-radius:26px;box-shadow:0 20px 85px #0007;display:flex;flex-direction:column;isolation:isolate;animation:appear .22s cubic-bezier(.2,.8,.2,1)}
 @keyframes appear{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
 header{background:linear-gradient(124deg,#17274f,#0f172d);color:#fff3db;display:flex;align-items:center;gap:10px;padding:13px 15px;border-top:4px solid var(--red);flex:none}
 header .avatar{width:47px;height:47px}.header-copy{flex:1;min-width:0}.header-copy strong{font-family:Georgia,serif;display:block;font-size:24px;line-height:1.05}.header-copy small{display:block;font-size:12px;color:#d6e0f4;margin-top:5px}.close{background:#ffffff0a;color:#fff3db;border:1px solid #ffffff42;border-radius:50%;width:42px;height:42px;font-size:26px;line-height:1}
 .top-nav{display:flex;align-items:center;gap:10px;padding:7px 14px;border-bottom:1px solid var(--edge);background:#fcf9f4;flex:none}
 .top-nav button{border:0;background:none;color:#294477;padding:7px 6px;font-weight:700;font-size:13px}.top-nav .sub{font-size:12px;color:#636c78;margin-left:auto}.top-nav .new-chat{margin-left:auto;white-space:nowrap}
 .scroll{overflow:auto;flex:1;min-height:0;overscroll-behavior:contain;scrollbar-width:thin}
 .home{padding:12px 14px 14px}
 .welcome{display:flex;min-height:124px;align-items:center;gap:10px;background:linear-gradient(135deg,#e6ebf9,#fffaf3);border:1px solid #cbd2df;border-radius:18px;padding:12px;margin-bottom:12px;overflow:hidden}
 .welcome .avatar{width:90px;height:90px;background-size:124% auto;background-position:center 5%;animation:welcome .7s ease-out both}
 @keyframes welcome{0%{transform:translateY(8px) rotate(-9deg);opacity:.5}65%{transform:translateY(-4px) rotate(4deg)}100%{transform:none;opacity:1}}
 .welcome strong{display:block;font-family:Georgia,serif;font-size:22px;line-height:1.1;color:#152e61}.welcome p{font-size:13px;line-height:1.46;margin:7px 0 0;color:#404955}
 .quick{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tile{min-height:76px;border:1px solid #ded4c8;background:#fffdf9;border-radius:13px;text-align:left;padding:11px 10px;display:flex;flex-direction:column;align-items:flex-start;color:#17294e;justify-content:center;gap:5px;transition:box-shadow .18s,transform .18s}
 .tile:hover{border-color:#9faed2;box-shadow:0 4px 12px #19335e14;transform:translateY(-1px)}.tile b{font-size:14px}.tile small{font-size:11px;color:#666c78;line-height:1.2}.tile .symbol{font-size:20px;line-height:1}
 .secondary{display:flex;gap:6px;flex-wrap:wrap;margin-top:11px}.chip{font-size:12px;font-weight:650;border:1px solid #d9d5cf;color:#263d76;background:#fffdf9;border-radius:22px;padding:8px 10px;min-height:37px;text-decoration:none}
 .history{padding:14px;display:flex;flex-direction:column;gap:12px}
 .bubble{max-width:96%;padding:12px 13px;font-size:14px;line-height:1.52;white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid #e1d7cb;border-radius:16px;background:#fffdfa;color:#202939;box-shadow:0 1px 2px #00000006}
 .bubble.user{align-self:flex-end;background:#243d81;color:#fff;border-color:#243d81;border-bottom-right-radius:5px}.bubble.bot{align-self:flex-start;border-bottom-left-radius:5px}.bubble.bot a{color:#203e82;font-weight:650;text-decoration:underline}.bubble.bot .label{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#455470;margin-bottom:7px}.bubble.bot .label .avatar{width:22px;height:22px}
 .bubble .body{white-space:pre-wrap}.bubble[aria-busy=true] .body{display:flex;gap:5px;align-items:center;color:#5e6b80}.dots{display:inline-flex;gap:4px}.dots i{display:block;width:5px;height:5px;background:#365695;border-radius:50%;animation:blink .9s infinite alternate}.dots i:nth-child(2){animation-delay:.16s}.dots i:nth-child(3){animation-delay:.32s}@keyframes blink{to{opacity:.3;transform:translateY(-3px)}}
 .feedback{display:flex;align-items:center;gap:7px;flex-wrap:wrap;color:#5a6576;font-size:12px;margin-top:-5px;padding:2px 2px 5px}.feedback button{min-height:36px;padding:6px 10px;border:1px solid #d9d5cf;border-radius:20px;background:#fffdfa;color:#263d76;font-size:12px;font-weight:650}.suggestions{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-start}
 .actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:8px 12px;background:#fffdfa;border-top:1px solid var(--edge);flex:none}.actions a{display:flex;align-items:center;justify-content:center;gap:7px;min-height:43px;border-radius:11px;background:#203b77;color:#fff;text-decoration:none;font-size:12px;font-weight:750;text-align:center;padding:5px}.actions a+ a{background:#fff6ed;color:#8f2336;border:1px solid #d6a8a9}
 form{display:flex;gap:8px;padding:9px 12px 6px;background:#fffdfa;flex:none}input{flex:1;min-width:0;height:46px;border:1px solid #aab4c0;border-radius:13px;padding:9px 12px;background:#fcfbf8;color:#172032;font-size:16px}.send{min-width:49px;border:0;border-radius:13px;background:#182d59;color:white;padding:8px 11px;font-weight:750}.send svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;vertical-align:middle}
 button:disabled{opacity:.55;cursor:default}
 footer a{color:inherit;text-decoration:underline}footer{font-size:11px;text-align:center;color:#657080;background:#fffdfa;padding:3px 10px 10px;flex:none;line-height:1.4}
 @media(min-width:601px) and (max-height:740px){.sheet{bottom:12px;height:calc(100dvh - 24px)}.launcher[aria-expanded=true]{visibility:hidden}}
 @media(max-width:600px){.launcher{bottom:calc(82px + env(safe-area-inset-bottom));right:12px}.launcher[aria-expanded=true]{visibility:hidden}.sheet{right:0;bottom:0;width:100%;height:min(92dvh,760px);border-radius:24px 24px 0 0;padding-bottom:env(safe-area-inset-bottom)}.home{padding:11px 13px}.bubble{font-size:15px}.actions a{font-size:12px}.welcome{min-height:107px}.welcome .avatar{width:78px;height:78px}}
 @media(max-width:375px){.top-nav .sub{display:none}.top-nav .new-chat{margin-left:auto}.actions a{font-size:11px}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 /* V4.2 — British editorial, restrained, mobile-first. Self-hosted fonts only. */
 @font-face{font-family:LB Outfit;src:url('${SITE}/fonts/outfit.woff2') format('woff2');font-display:swap;font-weight:100 900}
 @font-face{font-family:LB Instrument;src:url('${SITE}/fonts/instrument-sans.woff2') format('woff2');font-display:swap;font-weight:400 700}
 :host{font-family:LB Instrument,system-ui,sans-serif;--navy:#0c1730;--royal:#243d86;--red:#c6253d;--cream:#faf6ee;--ink:#151e34;--edge:#ded8cd}
 .launcher{background:#101b34;border:1px solid #c9b38a80;box-shadow:0 8px 30px #0b173650;min-height:56px;padding:5px 15px 5px 6px;font-family:LB Outfit,system-ui,sans-serif;letter-spacing:0}
 .launcher .avatar{width:44px;height:44px;background-size:160% auto;background-position:center 0%;border:1px solid #e7d9bd}.launcher small{color:#f3e8d6;font-size:11px}
 .sheet{width:min(430px,calc(100vw - 36px));height:min(720px,calc(100dvh - 170px));border:1px solid #c5b28b;border-radius:25px;box-shadow:0 22px 80px #10182d4d;background:var(--cream)}
 header{background:#101b34;color:#fff9ed;border-top:3px solid #d52e41;padding:15px 17px;gap:11px}header .avatar{width:48px;height:48px;background-size:160% auto;background-position:center 0%;border:1px solid #e1cfae}
 .header-copy strong{font-family:LB Outfit,system-ui,sans-serif;font-size:25px;font-weight:650;letter-spacing:-.035em}.header-copy small{color:#d7deee;font-size:13px;margin-top:3px}.close{width:42px;height:42px;background:transparent;border:1px solid #f7f1e735;font-weight:300}
 .home{padding:16px 16px 20px}.welcome{border-radius:18px;min-height:111px;padding:15px;background:#152645;color:#fff9ed;border:1px solid #1d3359;gap:13px;margin-bottom:15px}
 .welcome .avatar{width:80px;height:80px;background-size:160% auto;background-position:center 0%;border:1px solid #dabe89;animation:none}
 .welcome strong{font-family:LB Outfit,system-ui,sans-serif;font-size:23px;font-weight:600;line-height:1.13;letter-spacing:-.04em;color:#fff8e8}.welcome p{font-size:14px;color:#e0e4ec;line-height:1.42;margin:5px 0 0}
 .quick{gap:9px}.tile{min-height:78px;padding:12px;border:1px solid #ddd5c9;background:#fffdfa;border-radius:13px;gap:3px;color:#152645;box-shadow:0 2px 5px #111f3810}
 .tile .symbol{font-size:17px;line-height:1.25}.tile b{font-family:LB Outfit,system-ui,sans-serif;font-size:15px;font-weight:600;letter-spacing:-.015em}.tile small{font-size:12px;color:#606b7a}.tile:hover{border-color:#253b78}
 .secondary{gap:7px;margin-top:14px}.chip{min-height:42px;padding:8px 12px;font-size:13px;font-weight:600;background:#fffdfa;border:1px solid #d8d0c4;color:#21355c}
 .top-nav{padding:8px 16px;background:#fffdfa}.top-nav button{font-size:14px;min-height:36px}.bubble{font-size:15px;line-height:1.57;border-radius:16px;padding:12px 14px}.bubble.bot .label{font-size:12px}.history{padding:16px}
 .actions{padding:10px 14px 4px;background:#fffdfa;border-top:1px solid #dbd3c6;gap:8px}.actions a{min-height:44px;border-radius:10px;font-family:LB Outfit,system-ui,sans-serif;background:#1c3773;font-size:14px;font-weight:600}.actions a+a{background:#fffdfa;color:#9f1f32;border:1px solid #cda2a9}
 form{padding:8px 14px 6px}input{height:48px;border:1px solid #b9c1cd;background:#fffdfa;font-size:16px;border-radius:12px}.send{border-radius:12px;background:#1c3773}
 footer{padding:4px 12px 10px;font-size:11px;color:#596476;line-height:1.45;letter-spacing:.005em}footer b{font-weight:650;color:#25354f}footer .privacy-note{display:block;font-size:10px;color:#69717c}
 @media(max-width:600px){.sheet{right:0;bottom:0;width:100%;height:min(92dvh,760px);border-radius:23px 23px 0 0}.home{padding:12px 13px 16px}.welcome{min-height:96px;padding:12px}.welcome .avatar{width:69px;height:69px}.welcome strong{font-size:21px}.tile{min-height:73px}.tile b{font-size:14px}.actions a{font-size:13px}}
 @media(max-width:375px){.home{padding:10px}.welcome{gap:9px}.welcome .avatar{width:60px;height:60px}.welcome strong{font-size:20px}.actions a{font-size:12px}.secondary{gap:6px}}
 </style><button class="launcher"  aria-expanded="false" aria-controls="lb-ai-drawer" aria-label="Bite AI"><span class="avatar" aria-hidden="true"></span><span>Bite AI<small>Your London Bite companion</small></span></button><button class="veil" hidden aria-hidden="true" tabindex="-1"></button>
 <section class="sheet" hidden id="lb-ai-drawer" role="dialog" aria-modal="true" aria-label="Bite AI"><header><span class="avatar" aria-hidden="true"></span><div class="header-copy"><strong>Bite AI</strong><small>Your London Bite companion</small></div><button class="close" aria-label="Close Bite AI">×</button></header>
 <div class="top-nav" hidden><button class="home-btn">⌂ Home</button><span class="sub">English · Urdu · Roman Urdu</span><button class="new-chat" aria-label="Start a new conversation">New chat</button></div>
 <div class="scroll"><div class="home"><div class="welcome"><span class="avatar" aria-hidden="true"></span><div><strong>Fancy a bite?</strong><p>I'm your London Bite assistant. Ask me about food, deals or our story.</p></div></div><div class="quick">
 <button class="tile" data-question="Help me choose"><span class="symbol" aria-hidden="true">🍔</span><b>Help me choose</b><small>Find your next favourite</small></button>
 <button class="tile" data-question="Today's deals"><span class="symbol" aria-hidden="true">🎁</span><b>Today's deals</b><small>Live menu offers</small></button>
 <button class="tile" data-question="Bite Club"><span class="symbol" aria-hidden="true">👑</span><b>Bite Club</b><small>Points &amp; rewards</small></button>
 <button class="tile" data-question="BiteLink"><span class="symbol" aria-hidden="true">📦</span><b>BiteLink</b><small>Order status &amp; bill</small></button>
 </div><div class="secondary"><button class="chip" data-question="Full menu">Menu</button><button class="chip" data-question="Delivery areas">Delivery</button><button class="chip" data-question="Latest announcements">Announcements</button><button class="chip" data-question="Timings & location">Timings &amp; location</button><button class="chip" data-question="Mild vs Spicy">Mild vs Spicy</button><button class="chip" data-question="Meet our team">Our team</button><button class="chip" data-question="Our story">Our story</button><button class="chip" data-question="New branches">Branches</button><button class="chip" data-question="Bite Reviews">Bite Reviews</button></div></div>
 <div class="history" role="log" aria-live="polite" hidden></div></div>
 <div class="actions"><a href="${SITE}/menu">Order on website</a><a href="${WA}" target="_blank" rel="noopener noreferrer">Talk to our team</a></div>
 <form><input aria-label="Your message" placeholder="Ask me in English, Urdu or Roman Urdu…" maxlength="${MAX_MESSAGE}" autocomplete="off" required><button type="submit" class="send" aria-label="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 9-18 9 4-9-4-9Zm4 9h14"/></svg></button></form><footer>Powered by Cloudflare AI · <b>Designed by LB Technologies</b><span class="privacy-note">Anonymous learning · No chat history stored</span></footer></section>`;
 const $=s=>shadow.querySelector(s),sheet=$('.sheet'),veil=$('.veil'),launcher=$('.launcher'),field=$('input'),history=$('.history'),scroll=$('.scroll'),home=$('.home'),nav=$('.top-nav');
 let busy=false,lastFood='',lastLanguage='en',dictionary=[],dictionaryLoaded=false,dictionaryPromise=null;const seenSignals=new Set();
 // iOS/Android keyboard: use visual viewport when supported, reset on close.
 const viewport=window.visualViewport;
 function fitKeyboard(){
  if(!viewport||sheet.hidden||!matchMedia('(max-width:600px)').matches){sheet.style.removeProperty('bottom');sheet.style.removeProperty('height');return;}
  const inset=Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop);
  sheet.style.bottom=inset+'px';sheet.style.height=Math.min(viewport.height*.94,760)+'px';
 }
 viewport?.addEventListener('resize',fitKeyboard,{passive:true});viewport?.addEventListener('scroll',fitKeyboard,{passive:true});
 function toggle(open){
  sheet.hidden=!open;veil.hidden=!open;launcher.setAttribute('aria-expanded',String(open));
  if(open){void loadDictionary();fitKeyboard();$('.close').focus();scroll.scrollTop=history.hidden?0:scroll.scrollHeight;}
  else{fitKeyboard();launcher.focus();}
 }
 launcher.onclick=()=>toggle(sheet.hidden);$('.close').onclick=veil.onclick=()=>toggle(false);
 shadow.addEventListener('keydown',e=>{
  if(sheet.hidden)return;if(e.key==='Escape'){e.preventDefault();toggle(false);}
  if(e.key==='Tab'){
   const nodes=[...sheet.querySelectorAll('button:not([disabled]),a[href],input:not([disabled])')].filter(n=>n.getClientRects().length);
   const f=nodes[0],l=nodes[nodes.length-1];if(e.shiftKey&&shadow.activeElement===f){e.preventDefault();l?.focus();}else if(!e.shiftKey&&shadow.activeElement===l){e.preventDefault();f?.focus();}
  }
 });
 function showChat(){home.hidden=true;history.hidden=false;nav.hidden=false;}
 function goHome(){home.hidden=false;nav.hidden=true;history.hidden=true;scroll.scrollTop=0;}
 $('.home-btn').onclick=goHome;
 $('.new-chat').onclick=()=>{if(busy)return;history.replaceChildren();field.value='';lastFood='';lastLanguage='en';goHome();$('.tile').focus();};
 const trustedURL=/https:\/\/(?:www\.)?londonbite\.com(?:\/[\w#?&=./%-]*)?|https:\/\/maps\.google\.com\/maps\?cid=\d+|https:\/\/maps\.app\.goo\.gl\/[A-Za-z0-9]+|https:\/\/wa\.me\/923264011501|0326-4011501|(?<![\w@])londonbite\.com(?:\/[\w#?&=./%-]*)?/g;
 function setMessage(b,text){
  const target=b.querySelector('.body');target.replaceChildren();
  if(b.classList.contains('user')){target.textContent=text;return;}
  let pos=0;for(const m of text.matchAll(trustedURL)){
   target.append(document.createTextNode(text.slice(pos,m.index)));let literal=m[0].replace(/[.,;]$/,'');const a=document.createElement('a');a.href=literal==='0326-4011501'?WA:literal.startsWith('https:')?literal:'https://'+literal;a.textContent=literal;a.target='_blank';a.rel='noopener noreferrer';target.append(a);if(literal.length!==m[0].length)target.append(m[0].slice(literal.length));pos=m.index+m[0].length;
  }target.append(document.createTextNode(text.slice(pos)));scroll.scrollTop=scroll.scrollHeight;
 }
 function bubble(text,kind){
  const b=document.createElement('div');b.className='bubble '+kind;b.dir='auto';if(kind==='bot'){const lab=document.createElement('div');lab.className='label';const av=document.createElement('span');av.className='avatar';av.setAttribute('aria-hidden','true');lab.append(av,'Bite AI');b.append(lab);}
  const body=document.createElement('div');body.className='body';b.append(body);history.append(b);setMessage(b,text);return b;
 }
 async function loadDictionary(){
  if(dictionaryLoaded)return dictionary;if(dictionaryPromise)return dictionaryPromise;
  dictionaryPromise=(async()=>{try{const r=await timedFetch(learningURL+'dictionary',{credentials:'omit',cache:'no-store'},2500);if(r.ok){dictionary=publicDictionary((await r.json()).ids);dictionaryLoaded=true;}}catch{}finally{dictionaryPromise=null;}return dictionary;})();return dictionaryPromise;
 }
 function recordLearning(message,lang){
  if(navigator.onLine===false||['privacy','confidential','allergen','payment'].includes(intentOf(message)))return;
  const pattern=signalFor(message,lang);if(seenSignals.has(pattern)||seenSignals.size>=20)return;seenSignals.add(pattern);
  void timedFetch(learningURL+'signal',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({pattern})},4000).catch(()=>{});
 }
 function addFeedback(topic,lang,message){
  if(!FEEDBACK_TOPICS.has(topic))return;
  const row=document.createElement('div');row.className='feedback';const label=document.createElement('span');label.textContent=tr(lang,'Was this helpful?','Kya jawab madadgar tha?','کیا جواب مددگار تھا؟');row.append(label);
  for(const [helpful,title] of [[true,tr(lang,'Yes','Haan','ہاں')],[false,tr(lang,'Not quite','Thora aur','مزید بتائیں')]]){
   const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=()=>{
    if(row.dataset.sent)return;row.dataset.sent='true';row.replaceChildren();row.textContent=tr(lang,'Thanks for the feedback.','Feedback ka shukriya.','آراء کا شکریہ۔');
    // Explicit, anonymous feedback only: topic and yes/no; no user text, no chat history or IP field.
    if(navigator.onLine!==false)void timedFetch(ENDPOINT.replace('/chat','/feedback'),{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({topic,helpful})},5000).catch(()=>{});
    if(!helpful){recordLearning(message,lang);bubble(tr(lang,'Let’s try again! Tell me a little more about what you want to know.','Chaliye dobara try karte hain! Thora aur bata dein aap kya janana chahte hain.','چلیے دوبارہ کوشش کرتے ہیں! بتائیں آپ مزید کیا جاننا چاہتے ہیں۔'),'bot');scroll.scrollTop=scroll.scrollHeight;}
   };row.append(b);
  }
  history.append(row);
 }
 function appendChoices(choices){
  if(!Array.isArray(choices)||!choices.length)return;
  const row=document.createElement('div');row.className='suggestions';
  choices.slice(0,7).forEach(c=>{if(typeof c?.label!=='string'||typeof c?.question!=='string'||c.question.length>MAX_MESSAGE)return;const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=c.label;b.onclick=()=>void submit(c.question);row.append(b);});
  if(row.childElementCount)history.append(row);
 }
 function suggestions(){
  const row=document.createElement('div');row.className='suggestions';for(const [t,q] of [['For children','Which pizza is good for children?'],['Under Rs 500','Recommend a meal under Rs 500'],['Crispy chicken','Recommend crispy chicken'],['Family deals','Recommend a family meal']]){const button=document.createElement('button');button.className='chip';button.type='button';button.textContent=t;button.onclick=()=>void submit(q);row.append(button)}history.append(row);scroll.scrollTop=scroll.scrollHeight;
 }
 async function timedFetch(url,options={},ms=6500){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
  try{return await fetch(url,{...options,signal:controller.signal});}finally{clearTimeout(timer);}
 }
 async function fetchPublic(url,parse){
  try{const r=await timedFetch(url,{credentials:'omit',cache:'no-store'});return r.ok?parse(await r.json()):null;}catch{return null;}
 }
 async function askWorker(message){
  const r=await timedFetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({message})},20000);
  return r.ok?await r.json():null;
 }
 async function submit(value){
  const msg=value.trim();if(!msg||msg.length>MAX_MESSAGE||busy)return;
  showChat();field.value='';const initialIntent=intentOf(msg);bubble(initialIntent==='privacy'?tr(language(msg),'Private information omitted','Private maloomat hide kar di gayi','نجی معلومات چھپا دی گئی ہیں'):msg,'user');
  if(msg.toLowerCase()==='help me choose'){
   bubble('Of course! 😊 Tell me your budget, who you are ordering for, or what you are craving. Here are a few ideas to get started.','bot').dataset.mode='local';suggestions();return;
  }
  busy=true;const pending=bubble('Thinking…','bot');pending.setAttribute('aria-busy','true');const dots=document.createElement('span');dots.className='dots';dots.innerHTML='<i></i><i></i><i></i>';pending.querySelector('.body').append(dots);$('.send').disabled=true;$('.new-chat').disabled=true;shadow.querySelectorAll('[data-question]').forEach(b=>b.disabled=true);
  const original=resolveFollowup(msg,lastFood),lang=original!==msg?lastLanguage:language(msg);let effective=original;
  const pattern=identifyPattern(original);
  if(pattern&&!['privacy','confidential','allergen'].includes(intentOf(original))){
   if(dictionary.includes(pattern.id))effective=learnedMessage(original,dictionary);
   else if(intentOf(original)==='scope'){effective=canonicalRepair(original);recordLearning(original,lang);} else if(pattern.canonical!==original.toLowerCase().trim()){recordLearning(original,lang);}
  }
  const intent=intentOf(effective);if(intent==='scope'||intent==='repair')recordLearning(original,lang);if(intent==='privacy'){lastFood='';lastLanguage='en';}
  else if(['product','product_detail','recommend','preferences','budget','flavour','economical','group','deals'].includes(intent)){lastFood=effective;lastLanguage=lang;}
  else if(!['acknowledge','thanks','smalltalk','closing','wellbeing','personal_chat','empathy','friendly_chat','ai_personal'].includes(intent)){lastFood='';lastLanguage=lang;}
  try{
   let answer=localReply(effective,null,lang),menu=null,choices=[];if(answer)pending.dataset.mode='local';
   if(!answer){
    const need=dataNeeded(effective);
    if(need==='info'){const info=await fetchPublic(INFO_URL,sanitizeInfo);answer=localReply(effective,null,lang,info);if(answer)pending.dataset.mode='local';}
    else if(need==='menu'){menu=await fetchPublic(MENU_URL,sanitizeMenu);answer=localReply(effective,menu,lang);if(answer)pending.dataset.mode='local';}
    if(!answer&&need!=='none'&&navigator.onLine!==false){
     let x;try{x=await askWorker(effective)}catch{}if(typeof x?.reply==='string'){answer=x.reply;pending.dataset.mode=String(x.mode||'unknown');if(typeof x.stage==='string')pending.dataset.stage=x.stage;if(Array.isArray(x.choices))choices=x.choices;}
    }
   }
   if(!answer&&menu&&intent==='recommend'){answer=groundedRecommendation(menu,effective,lang);pending.dataset.mode='local'}
   setMessage(pending,answer||fallback(lang));if(!answer){pending.dataset.mode='fallback';recordLearning(original,lang);addFeedback(intent,lang,original);}
   if(answer){const qs=choices.length?choices:quickChoices(effective,menu,answer,lang);appendChoices(qs);if(['recommend','flavour','budget','product_detail','scope','deals','repair'].includes(intent)||pending.dataset.mode==='fallback')addFeedback(intent,lang,original);}

  }catch{setMessage(pending,fallback(lang));pending.dataset.mode='fallback';recordLearning(original,lang);}finally{pending.removeAttribute('aria-busy');busy=false;$('.send').disabled=false;$('.new-chat').disabled=false;shadow.querySelectorAll('[data-question]').forEach(b=>b.disabled=false);scroll.scrollTop=scroll.scrollHeight;}
 }
 $('form').onsubmit=e=>{e.preventDefault();void submit(field.value);};
 shadow.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>void submit(b.dataset.question));
}

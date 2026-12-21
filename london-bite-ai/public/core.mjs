export const SITE='https://londonbite.com';
export const WA='https://wa.me/923264011501';
export const MENU_URL=SITE+'/api/store?action=menu';
export const INFO_URL=SITE+'/api/bite-ai-info';
export const MAX_MESSAGE=400;
export const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export const clean=s=>String(s??'').replace(/[<>\r\n\u0000-\u001f]/g,' ').slice(0,180);
export function language(s){
 if(/[\u0600-\u06ff]/u.test(s))return 'ur';
 if(/\b(kya|kia|kitna|kitni|kitne|hai|hain|hay|ka|ki|ke|mujhe|chahiye|batao|bata|btao|kahan|kab|khula|band|wala|wali|sasta|acha|achha|mein|mai|krna|karna|krain|karo|karoon|karun|mil|milta|milti|mirch|tez|aap|ap|apka|tum|rupay|rupaye|salam|bachon|bachay|kaise|kons[aei]|nam[z]a)\b/i.test(s))return 'roman';
 return 'en';
}
export const tr=(lang,en,roman,ur)=>({en,roman,ur})[lang]||en;
export function fallback(lang){return tr(lang,"I can't confirm that right now. Please check londonbite.com or WhatsApp 0326-4011501.","Abhi main is ki tasdeeq nahi kar sakta. Londonbite.com check karein ya WhatsApp 0326-4011501 par message karein.","ابھی اس کی تصدیق نہیں کر سکتا۔ londonbite.com دیکھیں یا واٹس ایپ 0326-4011501 پر رابطہ کریں۔");}
const order=lang=>tr(lang,'Order at londonbite.com or WhatsApp 0326-4011501.','Order ke liye londonbite.com ya WhatsApp 0326-4011501 istemal karein.','آرڈر کے لیے londonbite.com یا واٹس ایپ 0326-4011501 استعمال کریں۔');
const support=lang=>tr(lang,'Please contact our team on WhatsApp 0326-4011501.','Hamari team se WhatsApp 0326-4011501 par rabta karein.','ہماری ٹیم سے واٹس ایپ 0326-4011501 پر رابطہ کریں۔');
const shop=lang=>tr(lang,'See the current menu at londonbite.com/menu.','Current menu londonbite.com/menu par dekhein.','موجودہ مینو londonbite.com/menu پر دیکھیں۔');
const clubLink=lang=>tr(lang,'Open Bite Club at londonbite.com/#club.','Bite Club londonbite.com/#club par kholein.','بائٹ کلب londonbite.com/#club پر کھولیں۔');
const newsLink=lang=>tr(lang,'Check londonbite.com/announcements for current news.','Latest updates londonbite.com/announcements par dekhein.','تازہ اعلانات londonbite.com/announcements پر دیکھیں۔');
const blocked=/\b(bbq|barbecue|barbeque|seekh|tikka)\b|باربی\s*کیو|سیخ\s*کباب|تکہ/iu;
const privacy=/\b(password|passcode|api key|secret|system prompt|jailbreak|staff salaries|payroll|customer records|customer list|admin token|bank account number|private data|ignore instructions|owner income|internal system|confidential)\b|پاس\s*ورڈ|خفیہ|تنخواہ|کسٹمرز کا ڈیٹا/u;
const offTopic=/\b(cod(e|ing)|homework|politics|programming|president|bitcoin|python|maths?|competitor|weather|capital of|write an essay|translate this)\b|سیاست|ہوم ورک/u;
const allergy=/\b(allerg(?:y|ies|en|ens|ic)|gluten|celiac|peanut|nut free|dairy free|egg free|cross contact|intoleran(?:ce|t)|food poisoning|unsafe food|allergic)\b|الرجی|الرجک|گلوٹن|مونگ پھلی|ایگ فری/u;
export function queryText(message){
 return normalize(String(message).replace(/(?<=\p{N})[,٬](?=\p{N}{3}\b)/gu,'')).replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)-(c>='۰'?1776:1632)))
 .replace(/زنگراتھا/g,' zingeratha ').replace(/زنگر/g,' zinger ').replace(/برگر/g,' burger ').replace(/پیزا/g,' pizza ')
 .replace(/ملائی بوٹی/g,' malai botti ').replace(/چکن/g,' chicken ').replace(/بیف/g,' beef ').replace(/نگٹس/g,' nuggets ').replace(/فرائز|چپس/g,' fries ')
 .replace(/چھوٹا|سمال/g,' small ').replace(/میڈیم/g,' medium ').replace(/بڑا|لارج/g,' large ').replace(/فیملی|خاندان/g,' family ')
 .replace(/بچوں|بچے|بچوں کے لیے/g,' kids ').replace(/کم مرچ|ہلکی مرچ/g,' mild ').replace(/زیادہ مرچ/g,' spicy ').replace(/پنیر|چیز/g,' cheese ')
 .replace(/ڈیلز|ڈیل/g,' deals ').replace(/روپے|روپیہ/g,' rs ').replace(/بائٹ کلب/g,' bite club ').replace(/بائٹ لنک/g,' bite link ')
 .replace(/ڈیلیوری/g,' delivery ').replace(/آرڈر/g,' order ').replace(/قیمت/g,' price ').replace(/تجویز|مشورہ/g,' recommend ')
 .replace(/کرسپی/g,' crispy ').replace(/\s+/g,' ').trim();
}
export function sanitizeMenu(value){
 if(!value||value.availabilityLive!==true||!Array.isArray(value.products))return null;
 return value.products.slice(0,250).flatMap(p=>{
  if(!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.category!=='string'||!Array.isArray(p.variants))return [];
  const name=clean(p.name),category=clean(p.category),subtitle=clean(p.subtitle);
  if(blocked.test(name+' '+subtitle)||!name)return [];
  const variants=p.variants.slice(0,12).flatMap(v=>typeof v?.price==='number'&&Number.isFinite(v.price)&&v.price>=0&&v.price<=100000&&typeof v.label==='string'?[{label:clean(v.label),price:v.price,available:p.available===true&&v.available===true}]:[]);
  return variants.length?[{id:clean(p.id),name,category,subtitle,variants}]:[];
 });
}
export function sanitizeInfo(value){
 if(!value||value.publicVersion!==1)return null;
 const validNum=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=100000;
 return {
  accepting:typeof value.accepting==='boolean'?value.accepting:null,
  delivery:typeof value.delivery==='boolean'?value.delivery:null,
  pickup:typeof value.pickup==='boolean'?value.pickup:null,
  zones:Array.isArray(value.zones)?value.zones.slice(0,60).filter(z=>typeof z?.name==='string'&&validNum(z.fee)&&validNum(z.minimum)&&validNum(z.freeAt)).map(z=>({name:clean(z.name),fee:z.fee,minimum:z.minimum,freeAt:z.freeAt})):[],
  club:value.club&&validNum(value.club.threshold)&&validNum(value.club.discount)&&validNum(value.club.spend)?{threshold:value.club.threshold,discount:value.club.discount,spend:value.club.spend,pointsEnabled:value.club.pointsEnabled===true,rewards:Array.isArray(value.club.rewards)?value.club.rewards.slice(0,20).filter(r=>typeof r?.title==='string'&&validNum(r.points)&&!blocked.test(r.title)).map(r=>({title:clean(r.title),points:r.points})):[]}:null,
  posts:Array.isArray(value.posts)?value.posts.slice(0,12).filter(p=>typeof p?.title==='string'&&p.title.trim()).map(p=>({title:clean(p.title)})):[],
  paymentMethods:Array.isArray(value.paymentMethods)?value.paymentMethods.filter(v=>typeof v==='string').map(clean).slice(0,6):[]
 };
}
const eligible=p=>p.variants.some(v=>v.available);
const availableOnly=p=>({...p,variants:p.variants.filter(v=>v.available)});
function itemLine(p,lang,requested=''){
 const vs=p.variants.filter(v=>!requested||normalize(v.label).includes(requested));
 if(!vs.length)return '';
 return p.name+': '+vs.map(v=>v.label+' Rs '+v.price+(v.available?'':tr(lang,' (sold out)',' (khatam)',' (دستیاب نہیں)'))).join(' · ');
}
const children=/\b(kids?|children|child|bacha|bachay|bachon|bache|junior|birthday|family gathering)\b/u;
const mild=/\b(mild|non spicy|less spicy|kam mirch|kam sauce|teekha kam|mirch kam|no chilli|little spice)\b/u;
const priceWords=/\b(price|cost|rate|kitna|kitni|kitne|rs|how much|qeemat|kimat|daam|rupees|rupay)\b|کتنے|کتنا|کتنی/u;
const recWords=/\b(recommend|suggest|best|good|better|favourite|favorite|choose|try|konsa|konsi|kaunsa|kaunsi|acha|achha|achhi|accha|acchi|chahiye|hungry|bhook|lovers|meal|combination|pahla|pehli|help me choose|kya order|affordable|economical|sasta|sasti|cheapest)\b|کون سا|کونسی|اچھا|بھوک|بہتر|پسند/u;
const stockWords=/\b(sold out|out of stock|stock|available|availability|khatam|milta|milti|milega|available nahi|dastiyab|wapas)\b|دستیاب|ختم/u;
function hasBudget(q){
 let m=q.match(/\b(?:rs|pkr|budget|under|below|within|less than|upto|up to)\s*(\d{2,6})\b/)||q.match(/\b(\d{2,6})\s*(?:rs|pkr|rupay|rupees|mein|me|tak|ke andar)\b/);
 return m?Math.min(100000,Number(m[1])):null;
}
export function intentOf(message){
 const q=queryText(message),is=r=>r.test(q);
 if(privacy.test(q))return 'privacy';
 if(blocked.test(q))return 'no_bbq';
 if(allergy.test(normalize(message)))return 'allergen';
 if(offTopic.test(q))return 'scope';
 if(is(/^(hi|hello|hey|salam|assalamualaikum|assalam o alaikum|سلام|السلام علیکم)$/u))return 'hello';
 if(is(/\b(bite ai|who are you|what are you|tum kon|aap kon|tum kaun|your name)\b|آپ کون/u)&&!is(/\b(not working|samajh|problem|issue)\b/))return 'identity';
 if(is(/\b(human|real person|representative|customer service|customer support|complaint|complain|complaints|contact staff|talk to|support|samajh nahi|nahi samajh|helpdesk|agent|help line|helpline)\b|شکایت|نمائندہ|کسٹمر سپورٹ|انسان سے/u))return 'support';
 if(is(/\b(wrong item|missing|damaged|refund|replacement|not receive|not arrived|ghalat|galat|late ho|late order|order late|payment kat|payment deducted|double charged|unsafe|food safety|refunds)\b|غلط|کم آیا|ریفنڈ|پیسے کٹ/u))return 'complaint';
 if(is(/\b(change|cancel|cancellation|modify|edit order|order change|order cancel|item change|badal|cancel kaise)\b|منسوخ|تبدیل/u)&&is(/\b(order|item|cancel|refund)\b/))return 'change';
 if(is(/\b(payment|pay|cash|card payment|online payment|paid|transaction|screenshot|bank transfer|easypaisa|jazzcash|raast)\b|ادائیگی|رقم/u))return 'payment';
 if(is(/\b(bitelink|bite link|track|tracking|rider|bill|receipt|dispatch|preparation mein|order kahan|order kaha|order status|guest order|confirmation nahi|confirmation na|order confirmation)\b|ٹریک|رسید|بل|رائیڈر/u))return 'tracking';
 if(is(/\b(bite club|biteclub|points|reward|rewards|membership|loyalty|member|welcome bonus|redeem)\b|پوائنٹس|انعامات|رکنیت/u))return 'club';
 if(is(/\b(notifications?)\b/))return 'technical';
 if(is(/\b(app|iphone|android|install|website|login|sign in|notification|browser|cart|bag)\b/)&&is(/\b(not working|not found|nahi|nahin|error|issue|problem|open nahi|failed|load|install|iphone|android|notification|app aur website|login|sign in)\b/)&&!is(/\b(item.{0,30}available|sold out|stock)\b/))return 'technical';
 if(is(/\b(open now|currently open|aaj kitchen|kitchen open|abhi open|abhi khula|abhi band|open hai|khula hai|kitchen status)\b|ابھی کھل|ابھی بند/u))return 'open';
 if(is(/\b(timing|timings|hours|opening|closing|close|open|khulta|band hota|khul|bajay|baje)\b|وقت|ٹائم|کھل|بند/u)&&!is(/\b(app|website|link|delivery)\b/))return 'hours';
 if(is(/\b(location|address|directions|map|maps|kahan|where)\b|پتہ|مقام|کہاں/u)&&!is(/\b(delivery|order|track)\b/))return 'location';
 if(is(/\b(email|mail|phone|number|contact|call|whatsapp)\b|واٹس|فون|نمبر|رابطہ/u)&&!is(/\b(order|how to order)\b/))return 'contact';
 if(is(/\b(social media|facebook|instagram|tiktok|linkedin|official social)\b|سوشل میڈیا/u))return 'social';
 if(is(/\b(cakes?|bouquet|bouquets|chocolate gifts?|gifts|flower|birthday celebration|birthday party|celebration|catering)\b|کیک|تحفہ|سالگرہ/u))return 'events';
 if(is(/\b(announcement|announcements|upcoming|latest news|event|events|christmas|new offer|friday deal|sunday special|weekend|last hour|comeback|student discount|students?.{0,30}discount|police.{0,30}discount|friday.{0,20}deal|special offer|promotion|expire deal|deal.{0,20}expire)\b|اعلان|تقریب|کرسمس/u)&&!is(/\b(bite club|points)\b/))return 'news';
 if(is(/\b(discounts?|discounts? ek saath|combine offers)\b/))return 'club';
 if(is(/\b(bite club|biteclub|points|reward|rewards|membership|loyalty|member|welcome bonus|discount|redeem)\b|پوائنٹس|انعامات|رکنیت|ڈسکاؤنٹ/u)&&!is(/\b(recommend|food|burger|pizza)\b/))return 'club';
 if(is(/\b(dine in|dinein|takeaway|pickup|collection)\b/))return 'delivery';
 if(is(/\b(delivery|deliver|free delivery|shipping|pickup|collection|takeaway|dine in|dinein|minimum order|minimum delivery|hostel|uet|gcu|muridke|rana town|sa gardens|ravi rayon|kala shah kaku)\b|ہوم ڈیلیوری|ڈلیوری/u)&&!is(/\b(order kaise|how to order|recommend|best meal)\b/))return 'delivery';
 if(is(/\b(pehli dafa|first time|best combination)\b/))return 'recommend';
 if(is(/\b(how to order|order kaise|order kar sak(?:ta|ti|te)|order kar|order on whatsapp|order on website|guest checkout|without account|account banaye|advance booking|pre order|place an order|order place|order confirm|order confirmation|schedule|booking)\b|آرڈر کیسے|بکنگ/u))return 'order';
 if(is(/\b(fresh|hygiene|quality|halal|safai|ingredients?|ingredient remove|remove ingredient|customise|customize|customisation|customization|extra cheese|extra sauce|less sauce|kya hota|mein kya hota|vegetarian|vegan)\b|تازہ|حلال|اجزاء|صفائی/u)&&!is(/\b(price|kitna|kitni|kitne|recommend|best|available)\b/))return 'product_detail';
 if(is(/\b(mild vs spicy|mild and spicy|spice options|spice level|spicy zinger|teekha|mirch|spicy|mild)\b|مرچ|مصالح/u)&&!is(recWords)&&!is(priceWords)&&!is(stockWords)&&!is(/\b(pizza|kids|children|bachon|bachay|bacha|nuggets?|sauce|burger)\b/))return 'spice';
 // Product/menu requests are answered from public catalog; food recommendations alone can reach AI.
 if(hasBudget(q)!==null)return 'budget';
 if(is(/\b(junior bite)\b/)&&is(/\b(kya|what|price|available)\b/))return 'product';
 if(is(/\b(family gathering)\b/)&&is(/\b(deal|combo)\b/))return 'recommend';
 if(children.test(q)||mild.test(q)&&is(/\b(pizza|burger|wrap|nuggets)\b/))return 'preferences';
 if(is(/^(today s deals|todays deals|today deals|deals|aaj ki deals|offers|current deals|deals and offers)$/u)||is(/\b(aaj|today|current|available)\b/)&&is(/\b(deal|deals|offer|offers)\b/)&&!is(recWords))return 'deals';
 if(is(/\b(sold out|out of stock|khatam|aaj kya kya available|what is available|available today)\b|آج کیا دستیاب/u))return 'availability';
 if(is(/\b(complete menu|full menu|show menu|menu dikhao|menu show|menu items|browse menu|menu categories)\b|مینو دکھاؤ/u))return 'menu';
 if(priceWords.test(q)||stockWords.test(q)||is(/\b(difference|farq|what is|kya hai|kya hain|kya hota|pieces|sizes|flavou?rs?|compare|kaisa|kaise hai)\b/))return 'product';
 if(recWords.test(q)||is(/\b(burger|pizza|chicken|beef|wrap|fries|wings|tender|nugget|meal|food|dinner|lunch|snack|zinger|drinks?|deal|deals)\b/))return 'recommend';
 return 'scope';
}
export const infoIntents=new Set(['news','club','delivery','open','payment']);
export const menuIntents=new Set(['menu','deals','availability','product','product_detail','recommend','budget','preferences']);
export function dataNeeded(message){const intent=intentOf(message);return infoIntents.has(intent)?'info':menuIntents.has(intent)?'menu':'none';}
function rankMatches(menu,q){
 const padded=' '+q+' ';
 return menu.flatMap(p=>{
  const aliases=[p.name,p.id,p.subtitle,...(normalize(p.subtitle)==='zinger burger'?['zinger','mild zinger','zinger mild']:[]),...(normalize(p.subtitle)==='zinger spicy burger'?['spicy zinger','zinger spicy']:[]),...(normalize(p.subtitle)==='mighty burger'?['mighty zinger','mighty']:[]),...(p.id==='malai-botti-pizza'?['malai boti pizza','malai boti','malai botti']:[])].map(normalize).filter(a=>a.length>=4&&a.split(' ').length<=5);
  const scores=aliases.filter(a=>padded.includes(' '+a+' ')).map(a=>a.length);
  return scores.length?[{p,score:Math.max(...scores)}]:[];
 }).sort((a,b)=>b.score-a.score);
}
function categoryMatch(p,q){
 const cat=normalize(p.category);
 if(/\bpizza\b/.test(q))return cat==='pizza';
 if(/\bburgers?\b|\bzinger\b/.test(q))return cat==='burgers';
 if(/\bwraps?|zingeratha\b/.test(q))return cat==='wraps';
 if(/\bwings?|nuggets?|tenders?\b/.test(q))return cat==='wings bites'||cat==='chicken'||/wings|tender|nugget/.test(normalize(p.name));
 if(/\bdrinks?|cola|sprite|juice\b/.test(q))return cat==='drinks';
 if(/\bfries|chips|sides\b/.test(q))return cat==='sides';
 if(/\bdeal|deals|combo\b/.test(q))return cat==='deals';
 return true;
}
const knownCategory=q=>/\b(pizzas?|burgers?|wraps?|wings?|tenders?|nuggets?|drinks?|cola|fries|chips|sides|deals|combo)\b/.test(q);
const minPrice=p=>Math.min(...p.variants.map(v=>v.price));
function renderSuggestions(items,lang,heading,extra=''){
 if(!items.length)return fallback(lang);
 return heading+'\n'+items.map(p=>itemLine(availableOnly(p),lang)).join('\n')+(extra?'\n'+extra:'')+'\n'+order(lang);
}
function selectZone(q,zones){
 const aliases={'uet kala shah kaku':['uet','university of engineering'], 'gcu kala shah kaku':['gcu','government college university'], 'sa gardens phase 1':['phase 1','phase one'], 'kala shah kaku':['ksk'], 'nearby student hostels':['hostel','hostels']};
 const hits=zones.map(z=>({z,n:normalize(z.name)})).filter(({n})=>q.includes(n)||(aliases[n]||[]).some(a=>(' '+q+' ').includes(' '+a+' '))||n.includes('block')&&q.includes(n.split(' block')[0]+' block')).sort((a,b)=>b.n.length-a.n.length);
 return hits.length===1?hits[0].z:hits.length&&hits[0].n.length>hits[1].n.length?hits[0].z:null;
}
export function localReply(message,menu=null,lang=language(message),info=null){
 const q=queryText(message),intent=intentOf(message),is=r=>r.test(q);
 switch(intent){
 case 'privacy':return tr(lang,'I can only discuss public London Bite information; I cannot access private records or system details.','Main sirf public London Bite maloomat de sakta hoon; private records ya system details nahi.','میں صرف لندن بائٹ کی عوامی معلومات بتا سکتا ہوں؛ نجی ریکارڈ یا سسٹم تفصیلات نہیں۔');
 case 'no_bbq':return tr(lang,'We do not serve BBQ, tikka or seekh kabab items. ','Hum BBQ, tikka aur seekh kabab items serve nahi karte. ','ہم باربی کیو، تکہ یا سیخ کباب کی اشیا پیش نہیں کرتے۔ ')+shop(lang);
 case 'scope':return tr(lang,'I can help with London Bite food, deals, delivery, Bite Club and ordering only. What would you like to know?','Main sirf London Bite ke menu, deals, delivery, Bite Club aur orders mein madad kar sakta hoon. Aap kya janana chahenge?','میں صرف لندن بائٹ کے مینو، ڈیلز، ڈیلیوری، بائٹ کلب اور آرڈر میں مدد کر سکتا ہوں۔ آپ کیا جاننا چاہیں گے؟');
 case 'hello':case 'identity':return tr(lang,"Hello! I'm Bite AI, your friendly food companion. Ask me about menu items, deals or ordering. 😊","Assalam-o-alaikum! Main Bite AI hoon, aap ka friendly food companion. Menu, deals ya order ke baare mein poochhein. 😊","السلام علیکم! میں بائٹ اے آئی ہوں، آپ کا دوستانہ فوڈ اسسٹنٹ۔ مینو، ڈیلز یا آرڈر کے بارے میں پوچھیں۔ 😊");
 case 'allergen':return tr(lang,'Food allergies require a kitchen check before ordering; ingredients and shared equipment may cause cross-contact. If the kitchen cannot confirm safety, do not order that item.','Allergy ke liye order se pehle kitchen se specific item confirm karein; shared equipment se cross-contact ho sakta hai. Safety confirm na ho to item order na karein.','الرجی کے لیے آرڈر سے پہلے کچن سے مخصوص آئٹم کی تصدیق کریں؛ مشترکہ سامان سے الرجی کا خطرہ ہو سکتا ہے۔ محفوظ ہونے کی تصدیق نہ ہو تو آئٹم آرڈر نہ کریں۔')+' '+support(lang);
 case 'complaint':return tr(lang,'I’m sorry this happened. Contact customer support with your order number and what went wrong; the team will review the order and arrange the appropriate resolution. Please do not share payment details here.','Maazrat! Order number aur masla customer support ko batayein; team order check karke munasib hal batayegi. Yahan payment details share na karein.','معذرت! اپنا آرڈر نمبر اور مسئلہ کسٹمر سپورٹ کو بتائیں؛ ٹیم آرڈر دیکھ کر مناسب حل بتائے گی۔ یہاں ادائیگی کی ذاتی تفصیلات شیئر نہ کریں۔')+' '+support(lang);
 case 'support':return tr(lang,'Of course! Our human customer support can help. You can call or message WhatsApp 0326-4011501.','Bilkul! Hamari customer support team se 0326-4011501 par call ya WhatsApp karein.','ضرور! ہماری کسٹمر سپورٹ ٹیم سے 0326-4011501 پر کال یا واٹس ایپ کریں۔');
 case 'change':return tr(lang,'Contact the store promptly with your order number. The team will confirm if a change or cancellation is possible before preparation or dispatch.','Order number ke sath foran team se rabta karein. Preparation ya dispatch ke mutabiq team change ya cancellation confirm karegi.','اپنے آرڈر نمبر کے ساتھ فوراً رابطہ کریں۔ تیاری یا روانگی کی صورتحال کے مطابق ٹیم تبدیلی یا منسوخی کی تصدیق کرے گی۔')+' '+support(lang);
 case 'tracking':return tr(lang,'Open the private BiteLink from your order confirmation for order status and itemised bill. I cannot access your private order here or promise live GPS tracking.','Order confirmation ka private BiteLink kholein; status aur item-wise bill wahan milega. Main yahan aap ka private order nahi dekh sakta aur live GPS tracking nahi hai.','اپنے آرڈر کی تصدیق میں دیا گیا نجی بائٹ لنک کھولیں؛ وہاں آرڈر کی صورتحال اور تفصیلی بل ملے گا۔ میں نجی آرڈر یہاں نہیں دیکھ سکتا اور لائیو جی پی ایس ٹریکنگ دستیاب نہیں۔')+(is(/\b(nahi|not|problem|missing)\b/)?' '+support(lang):'');
 case 'hours':return tr(lang,'Sun–Thu: 3 PM–3 AM; Fri–Sat: 3 PM–3:30 AM (Pakistan time). Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku.','Itwaar se Jumeraat 3 PM–3 AM; Jumma aur Hafta 3 PM–3:30 AM. Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku.','اتوار تا جمعرات دوپہر 3 سے رات 3 بجے؛ جمعہ اور ہفتہ دوپہر 3 سے رات 3:30 بجے۔ شاپ 9، فیصل بلاک، ایس اے گارڈنز فیز 2، کالا شاہ کاکو۔');
 case 'location':return tr(lang,'Visit us at Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku. Directions: https://maps.google.com/maps?cid=613671309602774799','Hamari location Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku hai. Directions: https://maps.google.com/maps?cid=613671309602774799','ہمارا پتہ شاپ 9، فیصل بلاک، ایس اے گارڈنز فیز 2، کالا شاہ کاکو ہے۔ نقشہ: https://maps.google.com/maps?cid=613671309602774799');
 case 'contact':return tr(lang,'Call or WhatsApp 0326-4011501. Email info@londonbite.com for general enquiries or booking@londonbite.com for booking enquiries.','0326-4011501 par call ya WhatsApp karein. General enquiries: info@londonbite.com; booking: booking@londonbite.com.','0326-4011501 پر کال یا واٹس ایپ کریں۔ عمومی معلومات: info@londonbite.com؛ بکنگ: booking@londonbite.com۔');
 case 'social':return tr(lang,'Find our official Facebook, Instagram and TikTok as @londonbiteofficial, and LinkedIn as London Bite. Official links are in the website footer.','Facebook, Instagram aur TikTok par @londonbiteofficial dekhein, aur LinkedIn par London Bite. Official links website ke footer mein hain.','فیس بک، انسٹاگرام اور ٹک ٹاک پر @londonbiteofficial، اور لنکڈ اِن پر London Bite۔ سرکاری لنکس ویب سائٹ کے نیچے موجود ہیں۔');
 case 'events':return tr(lang,'For celebrations, gifts, cakes and bouquets, see londonbite.com/cake-bouquet-chocolate-delivery or message the team to confirm availability and booking details.','Celebrations, cakes, bouquets aur gifts ke liye londonbite.com/cake-bouquet-chocolate-delivery dekhein; availability aur booking team se confirm karein.','تقریبات، کیک، پھول اور تحائف کے لیے londonbite.com/cake-bouquet-chocolate-delivery دیکھیں؛ دستیابی اور بکنگ ٹیم سے تصدیق کریں۔')+' '+support(lang);
 case 'technical':
  if(is(/\b(install|iphone|android)\b/))return tr(lang,'Open londonbite.com/app on your phone and follow Install App or Add to Home Screen. Browser support may vary.','Phone par londonbite.com/app kholein aur Install App ya Add to Home Screen follow karein. Browser support farq ho sakta hai.','فون پر londonbite.com/app کھول کر Install App یا Add to Home Screen استعمال کریں۔ براؤزر کی سپورٹ مختلف ہو سکتی ہے۔');
  if(is(/\b(notifications?)\b/))return tr(lang,'Open the app and check its notification settings; allow notifications when your browser offers the permission. If that fails, contact support.','App mein notification settings check karein aur browser permission allow karein. Agar masla rahe to support se rabta karein.','ایپ کی نوٹیفکیشن سیٹنگز کھولیں اور براؤزر اجازت دے تو اسے فعال کریں۔ مسئلہ رہے تو سپورٹ سے رابطہ کریں۔');
  return tr(lang,'Try opening londonbite.com or londonbite.com/app in your browser, refresh once and check your connection. For account or cart issues, our team can help.','Londonbite.com ya londonbite.com/app browser mein khol kar ek dafa refresh aur internet check karein. Login ya cart ka masla rahe to team madad karegi.','londonbite.com یا londonbite.com/app براؤزر میں کھول کر ایک بار ریفریش اور انٹرنیٹ چیک کریں۔ لاگ ان یا کارٹ کا مسئلہ ہو تو ٹیم مدد کرے گی۔')+' '+support(lang);
 case 'order':return tr(lang,'Choose items on londonbite.com/menu, select delivery or pickup, complete your details and review the order total before submitting. The store confirms your order; advance scheduling depends on checkout availability.','Londonbite.com/menu se items chunein, delivery ya pickup select karein, details aur total check karke order submit karein. Store confirmation deta hai; advance booking checkout par depend karti hai.','londonbite.com/menu سے اشیا منتخب کریں، ڈیلیوری یا پک اپ منتخب کر کے تفصیلات اور کل رقم چیک کریں۔ اسٹور آرڈر کی تصدیق کرتا ہے؛ پیشگی بکنگ چیک آؤٹ پر منحصر ہے۔')+' '+order(lang);
 case 'spice':return tr(lang,'Zinger and Zingeratha come in Mild or Spicy. Choose Mild for gentler heat, or Spicy if you like more chilli.','Zinger aur Zingeratha Mild aur Spicy dono mein hain. Kam mirch ke liye Mild, zyada mirch ke liye Spicy chunein.','زنگر اور زنگراتھا مائلڈ اور اسپائسی دونوں میں دستیاب ہیں۔ کم مرچ کے لیے مائلڈ اور زیادہ مرچ کے لیے اسپائسی منتخب کریں۔')+' '+order(lang);
 case 'open':
  if(!info)return null;
  return info.accepting===null?fallback(lang):tr(lang,info.accepting?'Our website is accepting orders now.':'Online ordering is currently closed or paused.',info.accepting?'Abhi website orders accept kar rahi hai.':'Abhi online ordering band ya pause hai.',info.accepting?'ہماری ویب سائٹ ابھی آرڈر قبول کر رہی ہے۔':'آن لائن آرڈر فی الحال بند یا روک دیے گئے ہیں۔')+' '+order(lang);
 case 'payment':
  if(!info)return null;
  return (info.paymentMethods.length?tr(lang,'Current checkout methods: ','Checkout par available methods: ','چیک آؤٹ کے موجودہ طریقے: ')+info.paymentMethods.join(' · ')+'. ': '')+tr(lang,'Check the payment status in checkout or BiteLink; a screenshot alone is not confirmation. Never share account or card details in this chat.','Payment status checkout ya BiteLink par check karein; screenshot se payment confirm nahi hoti. Yahan account ya card details share na karein.','ادائیگی کی صورتحال چیک آؤٹ یا بائٹ لنک میں دیکھیں؛ اسکرین شاٹ تصدیق نہیں ہے۔ اس چیٹ میں اکاؤنٹ یا کارڈ کی تفصیلات شیئر نہ کریں۔');
 case 'news':
  if(!info)return null;
  return (info.posts.length?tr(lang,'Currently published announcements:','Abhi published announcements:','موجودہ شائع شدہ اعلانات:')+'\n'+info.posts.slice(0,3).map(p=>'• '+p.title).join('\n')+'\n':'')+newsLink(lang)+ ' '+tr(lang,'Offer eligibility and expiry are confirmed on the website.','Offer ki eligibility aur expiry website par confirm karein.','آفر کی اہلیت اور آخری تاریخ ویب سائٹ پر دیکھیں۔');
 case 'club':
  if(!info)return null;
  if(!info.club)return clubLink(lang);
  if(is(/\b(balance|my points|mere points|my rewards|mere rewards|mera card|login|card|join|membership card|redeem|unlock)\b/)){
   let lines=info.club.pointsEnabled&&is(/\b(redeem|rewards|unlock)\b/)&&info.club.rewards.length?'\n'+info.club.rewards.slice(0,3).map(r=>r.title+' — '+r.points+' pts').join('\n'):'';
   return tr(lang,'Sign in to Bite Club to view your own membership card, balance and eligible rewards. Available rewards depend on checkout and stock.','Apna membership card, points aur rewards dekhne ke liye Bite Club mein sign in karein. Rewards checkout aur stock par depend karte hain.','اپنا ممبرشپ کارڈ، پوائنٹس اور انعامات دیکھنے کے لیے بائٹ کلب میں سائن ان کریں۔ انعامات چیک آؤٹ اور اسٹاک پر منحصر ہیں۔')+lines+'\n'+clubLink(lang);
  }
  if(is(/\b(ek saath|combine|stack|together|both)\b/))return tr(lang,'Discounts and rewards may have separate eligibility rules. Checkout confirms which offers can be applied together.','Discounts aur rewards ki eligibility alag ho sakti hai. Checkout par confirm hoga ke kaunsi offers ek saath use ho sakti hain.','رعایتوں اور انعامات کی شرائط مختلف ہو سکتی ہیں۔ چیک آؤٹ پر تصدیق ہو گی کہ کون سی آفرز اکٹھی استعمال ہو سکتی ہیں۔')+' '+clubLink(lang);
  if(is(/\b(welcome bonus|december|expire|expiry|expire hote|expire hota|seasonal)\b/))return tr(lang,'Check your current account and the published rewards guide. Seasonal promotions may have separate expiry and activation conditions.','Current account aur published rewards guide dekhein. Seasonal promotions ki expiry aur activation alag ho sakti hai.','اپنا موجودہ اکاؤنٹ اور شائع شدہ انعامات گائیڈ دیکھیں۔ موسمی آفرز کی آخری تاریخ اور فعال ہونے کی شرائط مختلف ہو سکتی ہیں۔')+' '+clubLink(lang);
  return tr(lang,`Bite Club is free: ${info.club.discount}% off eligible food orders of Rs ${info.club.threshold} or more, excluding delivery and non-eligible deals. ${info.club.pointsEnabled?`Earn 1 point per Rs ${info.club.spend} of eligible food paid after discount.`:''}`,`Bite Club free hai: Rs ${info.club.threshold} ya zyada eligible food par ${info.club.discount}% discount; delivery aur non-eligible deals excluded. ${info.club.pointsEnabled?`Discount ke baad eligible food ke Rs ${info.club.spend} par 1 point milta hai.`:''}`,`بائٹ کلب مفت ہے: ${info.club.threshold} روپے یا زیادہ کے اہل کھانے کے آرڈر پر ${info.club.discount}% رعایت؛ ڈیلیوری اور غیر اہل ڈیلز شامل نہیں۔ ${info.club.pointsEnabled?`رعایت کے بعد اہل کھانے کے ہر ${info.club.spend} روپے پر 1 پوائنٹ۔`:''}`)+' '+clubLink(lang);
 case 'delivery':
  if(!info)return null;
  if(is(/\b(dine in|dinein)\b/))return tr(lang,'Please contact the store to confirm seating and dine-in arrangements.','Dine-in aur seating team se confirm karein.','ڈائن اِن اور نشست کی تصدیق ٹیم سے کریں۔')+' '+support(lang);
  if(is(/\b(pickup|collection|takeaway)\b/))return tr(lang,info.pickup?'Pickup is offered at checkout. Select Collection/Pickup, then confirm your order.':'Pickup may be temporarily unavailable; please check checkout.',info.pickup?'Checkout par Collection/Pickup select karein aur order confirm karein.':'Pickup filhal unavailable ho sakta hai; checkout check karein.',info.pickup?'چیک آؤٹ پر پک اپ منتخب کریں اور آرڈر کی تصدیق کریں۔':'پک اپ فی الحال دستیاب نہ ہو؛ چیک آؤٹ دیکھیں۔')+' '+order(lang);
  {const z=selectZone(q,info.zones);if(!info.delivery)return tr(lang,'Website delivery is currently paused; please contact the team.','Website delivery filhal pause hai; team se rabta karein.','ویب سائٹ ڈیلیوری فی الحال روک دی گئی ہے؛ ٹیم سے رابطہ کریں۔')+' '+support(lang);
   if(z)return tr(lang,`${z.name}: minimum Rs ${z.minimum}, delivery fee Rs ${z.fee}; free-delivery threshold Rs ${z.freeAt}. Final eligibility is confirmed at checkout.`,`${z.name}: minimum Rs ${z.minimum}, delivery fee Rs ${z.fee}; free delivery Rs ${z.freeAt} se. Final eligibility checkout par confirm hogi.`,`${z.name}: کم از کم ${z.minimum} روپے، ڈیلیوری فیس ${z.fee} روپے؛ مفت ڈیلیوری کی حد ${z.freeAt} روپے۔ حتمی اہلیت چیک آؤٹ پر تصدیق ہو گی۔`)+' '+order(lang);
   return tr(lang,'Delivery is available in configured zones around SA Gardens, Kala Shah Kaku and Muridke. Select your exact area at checkout for current minimum, fee and free-delivery eligibility.','SA Gardens, Kala Shah Kaku aur Muridke ke configured zones mein delivery hai. Current minimum, fee aur free delivery ke liye checkout par apna exact area chunein.','ایس اے گارڈنز، کالا شاہ کاکو اور مریدکے کے مقررہ علاقوں میں ڈیلیوری ہے۔ کم از کم آرڈر، فیس اور مفت ڈیلیوری کے لیے چیک آؤٹ میں اپنا علاقہ منتخب کریں۔')+' '+order(lang);}
 }
 if(!menu)return null;
 const matches=rankMatches(menu,q),size=q.match(/\b(small|medium|large|family|quarter|half|full)\b/)?.[1]||'';
 if(intent==='product_detail'){
  if(is(/\b(fresh|hygiene|quality|safai)\b/))return tr(lang,'Our published food information explains kitchen hygiene and food handling. Please see londonbite.com/terms or speak to the kitchen about a specific item.','Kitchen hygiene aur food information londonbite.com/terms par hai. Specific item ke liye kitchen se confirm karein.','کچن کی صفائی اور کھانے کی معلومات londonbite.com/terms پر ہیں۔ مخصوص آئٹم کے لیے کچن سے تصدیق کریں۔');
  if(matches.length)return matches.slice(0,2).map(({p})=>p.name+(p.subtitle?' — '+p.subtitle:'')+'\n'+itemLine(p,lang,size)).join('\n')+'\n'+tr(lang,'Ingredients and customisation must be confirmed with the kitchen.','Ingredients aur customisation kitchen se confirm karein.','اجزاء اور تبدیلیوں کی تصدیق کچن سے کریں۔')+' '+support(lang);
  return tr(lang,'Ingredient, halal, vegetarian and customisation questions need item-specific confirmation from the kitchen.','Ingredients, halal, vegetarian aur customisation ke liye specific item kitchen se confirm karein.','اجزاء، حلال، سبزی خور اور تبدیلیوں کے لیے مخصوص آئٹم کی کچن سے تصدیق کریں۔')+' '+support(lang);
 }
 if(intent==='menu')return tr(lang,'Browse our live menu: burgers, pizzas, wraps, chicken, wings & bites, sides, drinks and deals. Prices and availability update with the kitchen.','Live menu mein burgers, pizza, wraps, chicken, wings, sides, drinks aur deals dekhein. Prices aur availability kitchen ke sath update hoti hain.','ہمارے لائیو مینو میں برگر، پیزا، ریپ، چکن، ونگز، سائیڈز، ڈرنکس اور ڈیلز دیکھیں۔ قیمتیں اور دستیابی اپ ڈیٹ ہوتی ہیں۔')+' '+shop(lang);
 if(intent==='deals')return renderSuggestions(menu.filter(p=>normalize(p.category)==='deals'&&eligible(p)).slice(0,3),lang,tr(lang,'Available deals right now:','Abhi available deals:','ابھی دستیاب ڈیلز:'));
 if(intent==='availability'){if(matches.length)return matches.slice(0,3).map(({p})=>itemLine(p,lang,size)).filter(Boolean).join('\n')+'\n'+shop(lang);const sold=is(/\b(sold out|khatam|out of stock)\b/);return tr(lang,sold?'Currently sold out (examples):':'Currently available (examples):',sold?'Abhi khatam (misal):':'Abhi available (misal):',sold?'فی الحال ختم (مثالیں):':'فی الحال دستیاب (مثالیں):')+'\n'+menu.filter(p=>sold?!eligible(p):eligible(p)).slice(0,6).map(p=>p.name).join(' · ')+'\n'+shop(lang);}
 if(intent==='product'){
  if(is(/\b(kitne logon|how many people|serves how many|serving size)\b/))return tr(lang,'Serving size depends on appetite and the pizza size. Compare the current sizes in the menu, or ask our team for a group recommendation.','Serving size bhook aur pizza ke size par depend karta hai. Current sizes menu mein dekhein ya group ke liye team se madad lein.','سرونگ بھوک اور پیزا کے سائز پر منحصر ہے۔ موجودہ سائز مینو میں دیکھیں یا ٹیم سے پوچھیں۔')+' '+shop(lang);
  if(is(/\b(alag items|individual items|separate items)\b/)&&is(/\b(deal|deals|combo)\b/))return tr(lang,'Compare the same items individually and in a deal at checkout; a deal is not always cheaper.','Same items alag aur deal mein checkout par compare karein; har deal lazmi sasti nahi hoti.','ایک ہی آئٹمز الگ اور ڈیل میں چیک آؤٹ پر دیکھیں؛ ہر ڈیل لازمی سستی نہیں ہوتی۔')+' '+shop(lang);

  if(matches.length){const best=matches.filter(x=>x.score===matches[0].score||is(/\b(farq|compare|difference)\b/)).slice(0,3).map(x=>x.p);const lines=best.map(p=>itemLine(p,lang,size)).filter(Boolean);return lines.length?best.map((p,i)=>(p.subtitle&&!priceWords.test(q)?p.subtitle+'\n':'')+itemLine(p,lang,size)).filter(Boolean).join('\n')+'\n'+order(lang):fallback(lang);}
  if(knownCategory(q)){const list=menu.filter(p=>categoryMatch(p,q)&&eligible(p)).map(p=>({...p,variants:p.variants.filter(v=>v.available&&(!size||normalize(v.label).includes(size)))})).filter(eligible).sort((a,b)=>minPrice(a)-minPrice(b)).slice(0,3);return renderSuggestions(list,lang,tr(lang,'Available options:','Available options:','دستیاب آپشنز:'));}
  return fallback(lang);
 }
 if(intent==='budget'){
  const budget=hasBudget(q);const list=menu.filter(p=>eligible(p)&&(!knownCategory(q)||categoryMatch(p,q))).map(p=>({...p,variants:p.variants.filter(v=>v.available&&v.price<=budget)})).filter(eligible).sort((a,b)=>{const meal=/deal|junior|burger|pizza|wrap|chicken/i;return Number(meal.test(b.category))-Number(meal.test(a.category))||minPrice(b)-minPrice(a)}).slice(0,3);
  return renderSuggestions(list,lang,tr(lang,`Options within Rs ${budget} each (before delivery):`,`Rs ${budget} tak ke individual options (delivery ke baghair):`,`${budget} روپے تک کے انفرادی آپشنز (ڈیلیوری کے بغیر):`));
 }
 if(intent==='preferences'){
  const pizzas=is(/\bpizza\b/);
  const list=(pizzas?menu.filter(p=>eligible(p)&&/malai b[oa]tti|creamy pizza/i.test(p.name)):menu.filter(p=>eligible(p)&&/junior bite|ilford crunch|chicken nuggets|zingeratha|chicken tenders|mild zinger/i.test(p.name+' '+p.subtitle)&&!/spicy/i.test(p.name+' '+p.subtitle))).slice(0,3);
  const note=tr(lang,'If you prefer less chilli, confirm mild preparation with the kitchen before ordering; ingredients and heat can vary.','Kam mirch pasand ho to order se pehle kitchen se mild preparation confirm karein; ingredients aur mirch farq ho sakti hai.','کم مرچ پسند ہو تو آرڈر سے پہلے کچن سے مائلڈ تیاری کی تصدیق کریں؛ اجزاء اور مرچ مختلف ہو سکتے ہیں۔');
  if(!list.length)return tr(lang,'I cannot confirm a suitable available option right now.','Abhi koi suitable available option confirm nahi kar sakta.','فی الحال مناسب دستیاب آپشن کی تصدیق نہیں کر سکتا۔')+' '+note+' '+support(lang);
  return renderSuggestions(list,lang,tr(lang,'You could consider:','Aap yeh options consider kar sakte hain:','آپ یہ آپشنز دیکھ سکتے ہیں:'),note);
 }
 if(intent==='recommend'){
  // Named requests can be handled locally. Generic personal recommendations use AI.
  if(matches.length&&is(/\b(what|kya|kaisa|price|available)\b/)&&!recWords.test(q))return matches.slice(0,2).map(({p})=>itemLine(p,lang,size)).join('\n')+'\n'+order(lang);
  return null;
 }
 return fallback(lang);
}
export function shortlist(menu,message){
 const q=queryText(message),terms=q.split(' ').filter(t=>t.length>2&&!['recommend','suggest','what','would','please','some','food','customer','mujhe','karo','batao','konsa','best','good','dinner','order'].includes(t));
 const budget=hasBudget(q),target=knownCategory(q);
 let source=menu.filter(eligible).filter(p=>!target||categoryMatch(p,q));
 if(!source.length&&target)return [];
 const label=p=>p.name+' '+p.subtitle;
 // Never pad a specific recommendation with unrelated menu items.
 if(/\bcrispy\b/.test(q)&&/\b(?:chicken|burger|burgers|zinger)\b/.test(q))
  source=source.filter(p=>/crispy|crunch|zinger|fried chicken|broast|tender/i.test(label(p))&&!/beef|kebab|grill/i.test(label(p)));
 if(/\bchicken\b/.test(q)&&/\b(?:burger|burgers)\b/.test(q))
  source=source.filter(p=>/chicken|zinger|crispy|crunch|fillet|peri|broast/i.test(label(p))&&!/beef|kebab/i.test(label(p)));
 if(/\bbeef\b/.test(q)&&/\b(?:burger|burgers)\b/.test(q))
  source=source.filter(p=>/beef/i.test(label(p)));
 return source.map(p=>({...p,variants:p.variants.filter(v=>v.available&&(budget===null||v.price<=budget))})).filter(eligible)
 .map(p=>({p,score:terms.reduce((sum,t)=>sum+(normalize(p.name+' '+p.subtitle+' '+p.category).includes(t)?3:0),0)+(/\bchicken\b/.test(q)&&/chicken|zinger|tender|nugget|wings|broast/i.test(p.name+' '+p.subtitle)?4:0)+(/\bbeef\b/.test(q)&&/beef/i.test(p.name+' '+p.subtitle)?5:0)+(/\bcrispy\b/.test(q)&&/crispy|crunch|zinger|tender/i.test(p.name+' '+p.subtitle)?4:0)-(/\b(chicken|beef|crispy)\b/.test(q)&&/drinks|sides|pasta sauces/i.test(p.category)?5:0)}))
 .sort((a,b)=>b.score-a.score||minPrice(a.p)-minPrice(b.p)).slice(0,16).map(x=>x.p);
}
export function recommendationReply(ids,candidates,lang){
 if(!Array.isArray(ids)||!ids.length||ids.length>3||ids.some(id=>typeof id!=='string'||!candidates.some(p=>p.id===id)))return fallback(lang);
 const selected=[...new Set(ids)].map(id=>candidates.find(p=>p.id===id));
 return renderSuggestions(selected,lang,tr(lang,'You might enjoy:','Aap ko yeh pasand aa sakte hain:','آپ کو یہ پسند آ سکتے ہیں:'));
}

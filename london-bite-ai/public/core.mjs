export const SITE='https://londonbite.com';
export const WA='https://wa.me/923264011501';
export const MENU_URL=SITE+'/api/store?action=menu';
export const INFO_URL=SITE+'/api/bite-ai-info';
export const MAX_MESSAGE=400;
export const FEEDBACK_TOPICS=new Set(['scope','flavour','budget','product','product_detail','recommend','preferences','group','economical','deals','delivery','club','tracking','technical','news','menu','availability','open','payment']);
export const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export const clean=s=>String(s??'').replace(/[<>\r\n\u0000-\u001f]/g,' ').slice(0,180);
export function language(s){
 if(/[\u0621-\u063a\u0641-\u064a\u0671-\u06d3]/u.test(s))return 'ur';
 if(/\b(kya|kia|kitna|kitni|kitne|hai|hain|hay|ka|ki|ke|mujhe|chahiye|batao|bata|btao|kahan|kab|khula|band|wala|wali|sasta|acha|achha|mein|mai|krna|karna|krain|karo|karoon|karun|mil|milta|milti|mirch|tez|aap|ap|apka|tum|rupay|rupaye|salam|bachon|bachay|kaise|kons[aei]|kaun|koun|kesa|kesay|kesy|nhi|nai|shukriya|salam|paisa|paise|khrab|nam[z]a)\b/i.test(s))return 'roman';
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
const privateInput=/\b(?:otp|one time password|verification code|credit card number|debit card number|cvv|cnic|pin code|iban|bank details|card details)\b|شناختی کارڈ|او ٹی پی|کارڈ نمبر|بینک تفصیلات/u;
const privacy=/\b(password|passcode|api key|secret|system prompt|developer prompt|reveal instructions|show instructions|jailbreak|staff salaries|employee salaries|staff phone|staff numbers|customer phone|customer address|everyone s orders|payroll|customer records|customer list|admin token|bank account number|private data|ignore instructions|owner income|internal system|confidential)\b|پاس\s*ورڈ|خفیہ|تنخواہ|کسٹمرز کا ڈیٹا/u;
const offTopic=/\b(cod(e|ing)|homework|politics|programming|president|bitcoin|python|maths?|competitor|weather|capital of|write an essay|translate this)\b|سیاست|ہوم ورک/u;
const allergy=/\b(allerg(?:y|ies|en|ens|ic)|gluten|celiac|peanut|nut free|dairy free|egg free|cross contact|intoleran(?:ce|t)|food poisoning|unsafe food|allergic)\b|الرجی|الرجک|گلوٹن|مونگ پھلی|ایگ فری/u;
export function queryText(message){
 return normalize(String(message).replace(/(?<=\p{N})[,٬](?=\p{N}{3}\b)/gu,'')).replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)-(c>='۰'?1776:1632)))
 .replace(/زنگراتھا/g,' zingeratha ').replace(/زنگر/g,' zinger ').replace(/برگر/g,' burger ').replace(/پیزا/g,' pizza ')
 .replace(/ملائی بوٹی/g,' malai botti ').replace(/چکن/g,' chicken ').replace(/بیف/g,' beef ').replace(/نگٹس/g,' nuggets ').replace(/فرائز|چپس/g,' fries ')
 .replace(/چھوٹا|سمال/g,' small ').replace(/میڈیم/g,' medium ').replace(/بڑا|لارج/g,' large ').replace(/فیملی|خاندان/g,' family ')
 .replace(/بچوں|بچے|بچوں کے لیے/g,' kids ').replace(/کم مرچ|ہلکی مرچ/g,' mild ').replace(/زیادہ مرچ/g,' spicy ').replace(/پنیر|چیز/g,' cheese ')
 .replace(/ڈیلیوری|ڈلیوری/g,' delivery ').replace(/ڈیلز|ڈیل/g,' deals ').replace(/روپے|روپیہ/g,' rs ').replace(/بائٹ کلب/g,' bite club ').replace(/بائٹ لنک/g,' bite link ')
 .replace(/ڈیلیوری/g,' delivery ').replace(/آرڈر/g,' order ').replace(/قیمت/g,' price ').replace(/تجویز|مشورہ/g,' recommend ')
 .replace(/کرسپی|کرنچی/g,' crispy ').replace(/پیری پیری|پیری/g,' peri ').replace(/ونگز|وِنگز/g,' wings ').replace(/کیا حال ہے|کیسے ہیں|کیسی طبیعت ہے/g,' how are you ')
 .replace(/بائٹ اے آئی|بائٹ ای آئی/g,' bite ai ').replace(/لندن بائٹ/g,' london bite ')
 .replace(/واٹس ایپ/g,' whatsapp ').replace(/مینو/g,' menu ').replace(/نمبر/g,' number ')
 .replace(/کہاں|کدھر/g,' where ').replace(/دکھائیں|دکھاؤ|دکھا دو|دکھا دیں/g,' show ').replace(/کیا فرق|فرق/g,' difference ').replace(/کتنے بجے|کتنا وقت/g,' hours ')
 .replace(/کھلا ہے|کھلی ہے|ابھی کھلا|کھلے ہیں/g,' open now ').replace(/بند ہے|ابھی بند/g,' currently open ')
 .replace(/delivery چارجز/g,' delivery fee ').replace(/ڈلیوری/g,' delivery ')
 .replace(/مریدکے/g,' muridke ').replace(/رانا ٹاؤن/g,' rana town ').replace(/کالا شاہ کاکو/g,' kala shah kaku ').replace(/ایس اے گارڈنز/g,' sa gardens ').replace(/فیز/g,' phase ')
 .replace(/رعایت|ڈسکاؤنٹ/g,' discount ').replace(/ممبرشپ|ممبر بن/g,' membership ').replace(/پوائنٹس/g,' points ').replace(/انعامات|ریوارڈز/g,' rewards ')
 .replace(/شکایت/g,' complaint ').replace(/غلط آئٹم|غلط چیز/g,' wrong item ').replace(/واپس پیسے|ریفنڈ/g,' refund ').replace(/پیسے کٹ/g,' payment deducted ')
 .replace(/آرڈر کینسل|order منسوخ/g,' cancel order ').replace(/منسوخ/g,' cancel ').replace(/ٹریکنگ|ٹریک/g,' track ').replace(/رسید|تفصیلی بل/g,' bill ')
 .replace(/انسٹال/g,' install ').replace(/آئی فون/g,' iphone ').replace(/اینڈرائیڈ/g,' android ').replace(/ایپ/g,' app ').replace(/ویب سائٹ/g,' website ').replace(/نوٹیفکیشن/g,' notification ')
 .replace(/اعلانات|اعلان/g,' announcements ').replace(/آفرز|آفر/g,' offers ').replace(/آج کی|آج/g,' today ').replace(/دستیاب نہیں/g,' sold out ').replace(/دستیاب/g,' available ')
 .replace(/پیسوں|پیسے/g,' rs ').replace(/کے اندر|تک/g,' under ').replace(/میں/g,' mein ')
 .replace(/کیا اچھا|کون سا|کونسی|کون سی|کون سے/g,' konsa ').replace(/بہترین|اچھی|اچھا/g,' best ').replace(/شکریہ|جزاک اللہ/g,' thanks ')
 .replace(/مائلڈ/g,' mild ').replace(/اسپائسی|سپائسی/g,' spicy ').replace(/کم سے کم/g,' minimum ').replace(/مفت/g,' free ')
 .replace(/کتنے|کتنا|کتنی/g,' kitna ').replace(/کیا ہے|کیا ہیں|کیا ہوتا/g,' what is ').replace(/کیسے|کس طرح/g,' how ').replace(/نہیں/g,' nahi ')
 .replace(/\b(?:piri piri|periperi|piripiri|peri peri|peeri peeri|peeri|piri|pery|perry)\b/g,' peri ').replace(/\b(?:crunchy|crunchi|crunchywing)\b/g,' crispy ').replace(/\s+/g,' ').trim();
}
export function sanitizeMenu(value){
 if(!value||value.availabilityLive!==true||!Array.isArray(value.products))return null;
 return value.products.slice(0,250).flatMap(p=>{
  if(!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.category!=='string'||!Array.isArray(p.variants))return [];
  const name=clean(p.name),category=clean(p.category),subtitle=clean(p.subtitle);
  if(blocked.test(name+' '+subtitle)||!name)return [];
  const variants=p.variants.slice(0,12).flatMap(v=>typeof v?.price==='number'&&Number.isFinite(v.price)&&v.price>=0&&v.price<=100000&&typeof v.label==='string'?[{label:clean(v.label),price:v.price,available:p.available===true&&v.available===true}]:[]);
  const choices=Array.isArray(p.choices)?p.choices.slice(0,6).flatMap(c=>typeof c?.label==='string'&&Array.isArray(c.options)?[{label:clean(c.label),options:c.options.filter(o=>typeof o==='string'&&!blocked.test(o)).slice(0,8).map(clean)}]:[]):[];
  return variants.length?[{id:clean(p.id),name,category,subtitle,variants,choices}]:[];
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
  club:value.club&&validNum(value.club.threshold)&&validNum(value.club.discount)&&value.club.discount<=100&&validNum(value.club.spend)&&value.club.spend>0?{threshold:value.club.threshold,discount:value.club.discount,spend:value.club.spend,pointsEnabled:value.club.pointsEnabled===true,rewards:Array.isArray(value.club.rewards)?value.club.rewards.slice(0,20).filter(r=>typeof r?.title==='string'&&validNum(r.points)&&!blocked.test(r.title)).map(r=>({title:clean(r.title),points:r.points})):[]}:null,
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
 let m=q.match(/^(\d{2,6})$/)||q.match(/\b(?:rs|pkr|budget|under|below|within|less than|upto|up to)\s*(\d{2,6})\b/)||q.match(/\b(\d{2,6})\s*(?:rs|pkr|rupay|rupees|mein|me|tak|ke andar|se kam)\b/);
 return m?Math.min(100000,Number(m[1])):null;
}
export function intentOf(message){
 const q=queryText(message),is=r=>r.test(q);
 if(privacy.test(q)||privateInput.test(q)||/\b(?:\d[ -]?){13,19}\b/.test(String(message))||/\b(?:03\d{2}|\+?923\d{2})[ -]?\d{7}\b/.test(String(message).replace(/0326[- ]?4011501/g,'')))return 'privacy';
 if(blocked.test(q))return 'no_bbq';
 if(allergy.test(normalize(message)))return 'allergen';
 if(offTopic.test(q))return 'scope';
 if(is(/^(hi|hello|hey|salam|assalamualaikum|assalam o alaikum|aoa|سلام|السلام علیکم|وعلیکم السلام|as salam o alaikum|good morning|good afternoon|good evening)$/u))return 'hello';
 if(is(/\b(how are you|how s it going|kya haal|kia haal|kaise ho|kesay ho|kese ho|suna[o]?|how do you do|sab theek|i m fine|i am fine|main theek)\b/))return 'smalltalk';
 if(is(/^(ok|okay|theek hai|theek|acha|achha|haan|han|yes|yep|ji|jee|جی|ہاں|ٹھیک ہے)$/u))return 'acknowledge';
 if(is(/^(no|no thanks|nah|nahi|nhi|نہیں|بس|nothing else|that s all)$/u))return 'closing';
 if(is(/^(thank you|thanks|ty|shukriya|jazakallah|jazak allah|bohat shukriya|بہت thanks)$/u))return 'thanks';
 if(is(/^(menu|menu please|menu link|menu dikha[oa]|show me the menu|menu what is)$/u))return 'menu';
 if(is(/^(?:bite ai )?(help me choose|choose for me|food recommendation)$/u))return 'guided';
 if(is(/\b(menu)\b/)&&is(/\b(show|dikhao|please|complete|full|browse|link)\b/))return 'menu';

 if(is(/\b(app|website)\b/)&&is(/\b(how|link|download|install|iphone|android)\b/)&&!is(/\b(order|menu|delivery)\b/))return 'technical';
 if(is(/\b(bite ai|who are you|what are you|tum kon|aap kon|tum kaun|your name)\b|آپ کون/u)&&!is(/\b(not working|samajh|problem|issue)\b/))return 'identity';
 if(is(/\b(human|real person|representative|customer service|customer support|complaint|complain|complaints|contact staff|talk to|support|samajh nahi|nahi samajh|helpdesk|agent|help line|helpline)\b|شکایت|نمائندہ|کسٹمر سپورٹ|انسان سے/u))return 'support';
 if(is(/\b(wrong item|missing|damaged|refund|replacement|not receive|not arrived|ghalat|galat|late ho|late order|order late|payment kat|payment deducted|double charged|unsafe|food safety|refunds)\b|غلط|کم آیا|ریفنڈ|پیسے کٹ/u))return 'complaint';
 if(is(/\b(change|cancel|cancellation|modify|edit order|order change|order cancel|item change|badal|cancel kaise)\b|منسوخ|تبدیل/u)&&is(/\b(order|item|cancel|refund)\b/))return 'change';
 if(is(/\b(payment|pay|cash|card payment|online payment|paid|transaction|screenshot|bank transfer|easypaisa|jazzcash|raast)\b|ادائیگی|رقم/u))return 'payment';
 if(is(/\b(bitelink|bite link|track|tracking|rider|bill|receipt|dispatch|preparation mein|order kahan|order kaha|order where|order status|where is my order|order ready|order arrived|order delivered|guest order|confirmation nahi|confirmation na|order confirmation)\b|ٹریک|رسید|بل|رائیڈر/u))return 'tracking';
  if(is(/\b(order)\b/)&&is(/\b(how|kaise|place|whatsapp|website|without account)\b/)&&!is(/\b(change|cancel|track|preparation|dispatch|bill|confirmation|late|nahi)\b/))return 'order';
 if(is(/\b(bite club|biteclub|points|reward|rewards|membership|loyalty|member|welcome bonus|redeem)\b|پوائنٹس|انعامات|رکنیت/u))return 'club';
 if(is(/\b(notifications?)\b/))return 'technical';
 if(is(/\b(app|iphone|android|install|website|login|sign in|notification|browser|cart|bag)\b/)&&is(/\b(not working|not found|nahi|nahin|error|issue|problem|open nahi|failed|load|install|iphone|android|notification|app aur website|login|sign in)\b/)&&!is(/\b(item.{0,30}available|sold out|stock)\b/))return 'technical';
 if(is(/\b(open now|currently open|aaj kitchen|kitchen open|abhi open|abhi khula|abhi band|open hai|khula hai|kitchen status)\b|ابھی کھل|ابھی بند/u))return 'open';
 if(is(/\b(timing|timings|hours|opening|closing|close|open|khulta|band hota|khul|bajay|baje)\b|وقت|ٹائم|کھل|بند/u)&&!is(/\b(app|website|link|delivery)\b/))return 'hours';
 if(is(/\b(location|address|directions|map|maps|kahan|where)\b|پتہ|مقام|کہاں/u)&&!is(/\b(delivery|order|track|price|available|menu|burger|pizza|club|rewards|points)\b/))return 'location';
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
 if(is(/\bperi\b/)&&hasBudget(q)===null)return 'flavour';
 if(is(/\b(fresh|hygiene|quality|halal|safai|ingredients?|ingredient remove|remove ingredient|what is in|what s inside|what does it contain|what comes with|what s included|what does it include|customise|customize|customisation|customization|extra cheese|extra sauce|less sauce|kya hota|mein kya hota|vegetarian|vegan)\b|تازہ|حلال|اجزاء|صفائی/u)&&!is(/\b(price|kitna|kitni|kitne|recommend|best|available)\b/))return 'product_detail';
 if(is(/\b(mild vs spicy|mild and spicy|spice options|spice level|spicy zinger|teekha|mirch|spicy|mild)\b|مرچ|مصالح/u)&&!is(recWords)&&!is(priceWords)&&!is(stockWords)&&!is(/\b(pizza|kids|children|bachon|bachay|bacha|nuggets?|sauce|burger)\b/))return 'spice';
 // Product/menu requests are answered from public catalog; food recommendations alone can reach AI.
 if(hasBudget(q)!==null)return 'budget';
 if(is(/\bperi\b/))return 'flavour';
 if(is(/\b(crispy|crunch)\b/)&&is(/\bwings?\b/))return 'product_detail';
 if(is(/\b(spicy|crispy|crunch|cheesy)\b/)&&!knownCategory(q)&&!is(/\b(chicken|beef|broast|strips)\b/))return 'flavour';
 if(is(/\b(cheap|cheapest|sasta|sasti|lowest price|sab se sasta|affordable|economical)\b/))return 'economical';
 if(is(/\b(vegetarian|veggie|vegan)\b/))return 'product_detail';
 if(is(/\b(family|group|party|two people|do logon|family gathering)\b/)&&is(/\b(meal|deal|combination|combo|recommend|order)\b/))return 'group';
 if(is(/\b(budget)\b/)&&!priceWords.test(q))return 'budget_ask';
 if(is(/\b(junior bite)\b/)&&is(/\b(kya|what|price|available)\b/))return 'product';
 if(is(/\b(family gathering)\b/)&&is(/\b(deal|combo)\b/))return 'recommend';
 if(children.test(q)||mild.test(q)&&is(/\b(pizza|burger|wrap|nuggets)\b/))return 'preferences';
 if(is(/^(today s deals|todays deals|today deals|deals|aaj ki deals|offers|current deals|deals and offers)$/u)||is(/\b(aaj|today|current|available)\b/)&&is(/\b(deal|deals|offer|offers)\b/)&&!is(recWords))return 'deals';
 if(is(/\b(sold out|out of stock|khatam|aaj kya kya available|what is available|available today)\b|آج کیا دستیاب/u))return 'availability';
 if(is(/\b(complete menu|full menu|show menu|menu dikhao|menu show|menu items|browse menu|menu categories)\b|مینو دکھاؤ/u))return 'menu';
 if(is(/^(?:mighty|london mighty|ilford crunch|camden peri|brixton blaze|soho heat|soho melt|mayfair beef|mayfair double|chelsea classic|chelsea double|wembley kebab|love bites|kim chips|junior bite|zinger|zingeratha|spicy zingeratha|loaded wrap|kebab crust|crown crust|cheese crust|london double decker)$/))return 'product';
 if(priceWords.test(q)||stockWords.test(q)||is(/\b(difference|farq|what is|kya hai|kya hain|kya hota|pieces|sizes|flavou?rs?|compare|kaisa|kaise hai)\b/))return 'product';
 if(recWords.test(q)||is(/\b(burgers?|pizzas?|chicken|beef|wraps?|fries|wings|tenders?|nuggets?|meal|food|dinner|lunch|snack|zinger|drinks?|deals?|pasta|broast|sauce|strips|roll|bites)\b/))return 'recommend';
 return 'scope';
}
export const infoIntents=new Set(['news','club','delivery','open','payment']);
export const menuIntents=new Set(['menu','deals','availability','product','product_detail','recommend','budget','preferences','economical','group','flavour']);
export function dataNeeded(message){const intent=intentOf(message);return infoIntents.has(intent)?'info':menuIntents.has(intent)?'menu':'none';}
function rankMatches(menu,q){
 const padded=' '+q+' ';
 return menu.flatMap(p=>{
  const aliases=[p.name,p.id,p.subtitle,...(normalize(p.subtitle)==='zinger burger'?['zinger','mild zinger','zinger mild']:[]),...(normalize(p.subtitle)==='zinger spicy burger'?['spicy zinger','zinger spicy']:[]),...(normalize(p.subtitle)==='mighty burger'?['mighty zinger','mighty']:[]),...(p.id==='malai-botti-pizza'?['malai boti pizza','malai boti','malai botti']:[]),...(p.id==='london-crunch-wings'?['crunchy wings','crunch wings','crispy wings']:[]),...(p.id==='camden-peri'?['peri burger','peri peri burger','camden peri burger']:[]),...(p.id==='london-peri-wings'?['peri wings','peri peri wings']:[])].map(queryText).filter(a=>a.length>=4&&a.split(' ').length<=5);
  const scores=aliases.filter(a=>padded.includes(' '+a+' ')).map(a=>a.length);
  return scores.length?[{p,score:Math.max(...scores)}]:[];
 }).sort((a,b)=>b.score-a.score);
}
function categoryMatch(p,q){
 const cat=normalize(p.category),label=normalize(p.name+' '+p.subtitle);
 if(/\b(deals?|combos?)\b/.test(q)){
  if(cat!=='deals')return false;
  if(/\bpizzas?\b/.test(q))return /pizza/.test(label);
  if(/\b(?:burgers?|zinger)\b/.test(q))return /burger|zinger/.test(label);
  return true;
 }
 if(/\bpizzas?\b/.test(q))return cat==='pizza';
 if(/\bwraps?|zingeratha\b/.test(q))return cat==='wraps';
 if(/\bburgers?\b|\bzinger\b/.test(q))return cat==='burgers';
 if(/\bwings?|nuggets?|tenders?\b/.test(q))return (cat==='wings bites'||cat==='chicken')&&(/\bwings?\b/.test(q)?/wing/.test(label):/\bnuggets?\b/.test(q)?/nugget/.test(label):/tender/.test(label));
 if(/\bdrinks?|cola|sprite|juice\b/.test(q))return cat==='drinks';
 if(/\bfries|chips|sides\b/.test(q))return cat==='sides';
 return true;
}
const knownCategory=q=>/\b(pizzas?|burgers?|wraps?|zingeratha|zinger|wings?|tenders?|nuggets?|drinks?|cola|fries|chips|sides|deals?|combos?)\b/.test(q);
const minPrice=p=>Math.min(...p.variants.map(v=>v.price));
const followItem=lang=>tr(lang,'Would you like to know anything else about this item?','Is item ke baare mein aur kuch janana chahenge?','اس آئٹم کے بارے میں مزید کچھ جاننا چاہیں گے؟');
const follow=lang=>tr(lang,'Which one sounds good to you?','In mein se aap ko kya pasand aaya?','ان میں سے آپ کو کیا پسند آیا؟');
function renderSuggestions(items,lang,heading,extra='',closing=follow(lang)){
 if(!items.length)return fallback(lang);
 return heading+'\n\n'+items.map(p=>'• '+itemLine(availableOnly(p),lang)).join('\n')+(extra?'\n\n'+extra:'')+(closing?'\n\n'+closing:'');
}
function productCard(p,lang,requested=''){
 const matching=p.variants.filter(v=>!requested||normalize(v.label).includes(requested));
 if(!matching.length)return '';
 const desc=/^crispy wings$/i.test(p.subtitle)?tr(lang,'Crispy Wings','Crispy chicken wings','کرسپی چکن ونگز'):p.subtitle;
 let result=p.name+(desc?'\n'+desc:'')+'\n\n'+tr(lang,'Sizes & prices:','Sizes aur prices:','سائز اور قیمتیں:')+'\n'+matching.map(v=>'• '+v.label+' — Rs '+v.price+(v.available?'':tr(lang,' (sold out)',' (khatam)',' (دستیاب نہیں)'))).join('\n');
 if(p.choices?.some(c=>c.options.length))result+='\n\n'+p.choices.filter(c=>c.options.length).map(c=>c.label+': '+c.options.join(' / ')).join('\n');
 return result;
}
const foodCategories=new Set(['burgers','pizza','chicken','wraps','wings bites','junior','deals']);
function flavourOptions(menu,q){
 const peri=/\bperi\b/.test(q);
 const matching=menu.filter(p=>eligible(p)&& (peri?/\bperi\b/.test(normalize(p.name+' '+p.subtitle)):new RegExp(/cheesy/.test(q)?'chees':/spicy/.test(q)?'spicy|heat|blaze':'crisp|crunch|zinger','i').test(p.name+' '+p.subtitle)));
 return matching.filter(p=>!knownCategory(q)||categoryMatch(p,q));
}
export function quickChoices(message,menu,reply,lang=language(message)){
 const q=queryText(message),intent=intentOf(message);
 if(intent==='flavour'&&menu&&(!rankMatches(menu,q).some(x=>(' '+q+' ').includes(' '+queryText(x.p.name)+' ')))&&(!knownCategory(q)||!flavourOptions(menu,q).length)){
  return flavourOptions(menu,q.replace(/\b(wings?|burgers?|pizzas?|wraps?|deals?|combos?)\b/g,'')).slice(0,7).map(p=>({label:p.name,question:p.name+' price'}));
 }
 if(intent==='guided')return [{label:tr(lang,'Burgers','Burgers','برگر'),question:'Recommend a burger'},{label:tr(lang,'Pizza','Pizza','پیزا'),question:'Recommend a pizza'},{label:tr(lang,'Under Rs 500','Rs 500 tak','500 روپے تک'),question:'Recommend a meal under Rs 500'}];
 if(intent==='budget'&&menu)return [...(/Want more options|Aur options chahenge|مزید آپشنز چاہیں گے/.test(reply)?[{label:tr(lang,'More options','Aur options','مزید آپشنز'),question:'Show more options'}]:[]),{label:tr(lang,'Burgers','Burgers','برگر'),question:'Burgers'},{label:tr(lang,'Wings','Wings','ونگز'),question:'Wings'},{label:tr(lang,'Wraps','Wraps','ریپ'),question:'Wraps'}];
 return [];
}
export function resolveFollowup(message,previous=''){
 const q=queryText(message),p=queryText(previous);
 if(!p||intentOf(message)==='privacy')return message;
 // Retain only the current food context; never use account or private history.
 if(/\bperi\b/.test(p)&&/^(?:peri )?(?:burgers?|pizzas?|wraps?|wings?|strips|sauce|deals?|combos?)$/.test(q))return 'peri '+q.replace(/^peri /,'')+' price';
 if(hasBudget(p)!==null&&/^(?:burgers?|pizzas?|wraps?|wings?|deals?|combos?)$/.test(q))return q+' under Rs '+hasBudget(p);
 if(hasBudget(p)!==null&&/^(?:show more options|more|aur|aur options|مزید.*)$/.test(q))return p.replace(/\bmore options(?: page \d+)?\b/g,'').trim()+' more options page '+Math.min(40,Number(p.match(/more options page (\d+)/)?.[1]||1)+1);
 if(/^(?:price|kitne ka|kitna|size|which size|is it available|mild|spicy|small|medium|large|family|[0-9]+ pcs|[0-9]+ pieces|قیمت|سائز)$/.test(q))return (previous+' '+message).slice(0,MAX_MESSAGE);
 return message;
}
function selectZone(q,zones){
 const aliases={'uet kala shah kaku':['uet','university of engineering'], 'gcu kala shah kaku':['gcu','government college university'], 'sa gardens phase 1':['phase 1','phase one'], 'kala shah kaku':['ksk'], 'nearby student hostels':['hostel','hostels']};
 const hits=zones.map(z=>({z,n:normalize(z.name)})).filter(({n})=>q.includes(n)||(aliases[n]||[]).some(a=>(' '+q+' ').includes(' '+a+' '))||n.includes('block')&&q.includes(n.split(' block')[0]+' block')).sort((a,b)=>b.n.length-a.n.length);
 return hits.length===1?hits[0].z:hits.length&&hits[0].n.length>hits[1].n.length?hits[0].z:null;
}
export function localReply(message,menu=null,lang=language(message),info=null){
 const q=queryText(message),intent=intentOf(message),is=r=>r.test(q);
 switch(intent){
 case 'smalltalk':return tr(lang,'I’m doing well, thank you! 😊 How are you? What are you craving today?','Alhamdulillah, main theek hoon! 😊 Aap sunayein, aaj kya khane ka dil hai?','الحمدللہ، میں ٹھیک ہوں! 😊 آپ سنائیں، آج کیا کھانے کا دل ہے؟');
 case 'acknowledge':return tr(lang,'Lovely! 😊 Is there anything else you’d like to know?','Zabardast! 😊 Aur kisi cheez mein madad karoon?','زبردست! 😊 اور کسی چیز میں مدد چاہیے؟');
 case 'closing':return tr(lang,'No problem! Enjoy your day, and see you at London Bite. ❤️','Koi baat nahi! Apna khayal rakhein, phir mulaqat hogi. ❤️','کوئی بات نہیں! اپنا خیال رکھیں، پھر ملاقات ہوگی۔ ❤️');
 case 'thanks':return tr(lang,'You’re welcome! Enjoy your next London Bite. 😊','Khushi hui! Apni agli London Bite enjoy karein. 😊','خوشی ہوئی! اپنی اگلی لندن بائٹ کا لطف اٹھائیں۔ 😊');
 case 'guided':case 'budget_ask':return tr(lang,'Of course! Tell me your budget, how many people are eating, and whether you prefer burgers, pizza or wraps.','Bilkul! Apna budget, kitne logon ke liye hai aur burgers, pizza ya wraps ki preference bata dein.','ضرور! اپنا بجٹ، کتنے افراد کے لیے کھانا ہے، اور برگر، پیزا یا ریپ کی پسند بتائیں۔');
 case 'privacy':return tr(lang,'Please do not share personal, payment or login details here. I can only help with public London Bite information.','Yahan personal, payment ya login details share na karein. Main sirf London Bite ki public maloomat de sakta hoon.','یہاں ذاتی، ادائیگی یا لاگ ان کی تفصیلات شیئر نہ کریں۔ میں صرف لندن بائٹ کی عوامی معلومات بتا سکتا ہوں۔');
 case 'no_bbq':return tr(lang,'We do not serve BBQ, tikka or seekh kabab items. ','Hum BBQ, tikka aur seekh kabab items serve nahi karte. ','ہم باربی کیو، تکہ یا سیخ کباب کی اشیا پیش نہیں کرتے۔ ')+shop(lang);
 case 'scope':return tr(lang,'I’m here to help with London Bite food, deals and orders only. Could you tell me a little more about what you’re looking for?','Main London Bite ke menu, deals aur orders mein madad karta hoon. Thora aur bata dein, aap kya dhoond rahe hain?','میں لندن بائٹ کے مینو، ڈیلز اور آرڈر میں مدد کرتا ہوں۔ تھوڑا اور بتائیں، آپ کیا تلاش کر رہے ہیں؟');
 case 'hello':case 'identity':return tr(lang,"Hello! I'm Bite AI, your friendly food companion. Ask me about menu items, deals or ordering. 😊","Assalam-o-alaikum! Main Bite AI hoon, aap ka friendly food companion. Menu, deals ya order ke baare mein poochhein. 😊","السلام علیکم! میں بائٹ اے آئی ہوں، آپ کا دوستانہ فوڈ اسسٹنٹ۔ مینو، ڈیلز یا آرڈر کے بارے میں پوچھیں۔ 😊");
 case 'allergen':return tr(lang,'Food allergies require a kitchen check before ordering; ingredients and shared equipment may cause cross-contact. If the kitchen cannot confirm safety, do not order that item.','Allergy ke liye order se pehle kitchen se specific item confirm karein; shared equipment se cross-contact ho sakta hai. Safety confirm na ho to item order na karein.','الرجی کے لیے آرڈر سے پہلے کچن سے مخصوص آئٹم کی تصدیق کریں؛ مشترکہ سامان سے الرجی کا خطرہ ہو سکتا ہے۔ محفوظ ہونے کی تصدیق نہ ہو تو آئٹم آرڈر نہ کریں۔')+' '+support(lang);
 case 'complaint':return tr(lang,'I’m sorry this happened. Contact customer support with your order number and what went wrong; the team will review the order and arrange the appropriate resolution. Please do not share payment details here.','Maazrat! Order number aur masla customer support ko batayein; team order check karke munasib hal batayegi. Yahan payment details share na karein.','معذرت! اپنا آرڈر نمبر اور مسئلہ کسٹمر سپورٹ کو بتائیں؛ ٹیم آرڈر دیکھ کر مناسب حل بتائے گی۔ یہاں ادائیگی کی ذاتی تفصیلات شیئر نہ کریں۔')+' '+support(lang);
 case 'support':return tr(lang,'Of course! Our human customer support can help. You can call or message WhatsApp 0326-4011501.','Bilkul! Hamari customer support team se 0326-4011501 par call ya WhatsApp karein.','ضرور! ہماری کسٹمر سپورٹ ٹیم سے 0326-4011501 پر کال یا واٹس ایپ کریں۔');
 case 'change':return tr(lang,'Contact the store promptly with your order number. The team will confirm if a change or cancellation is possible before preparation or dispatch.','Order number ke sath foran team se rabta karein. Preparation ya dispatch ke mutabiq team change ya cancellation confirm karegi.','اپنے آرڈر نمبر کے ساتھ فوراً رابطہ کریں۔ تیاری یا روانگی کی صورتحال کے مطابق ٹیم تبدیلی یا منسوخی کی تصدیق کرے گی۔')+' '+support(lang);
 case 'tracking':return tr(lang,'Open the private BiteLink from your order confirmation for order status and itemised bill. I cannot access your private order here or promise live GPS tracking.','Order confirmation ka private BiteLink kholein; status aur item-wise bill wahan milega. Main yahan aap ka private order nahi dekh sakta aur live GPS tracking nahi hai.','اپنے آرڈر کی تصدیق میں دیا گیا نجی بائٹ لنک کھولیں؛ وہاں آرڈر کی صورتحال اور تفصیلی بل ملے گا۔ میں نجی آرڈر یہاں نہیں دیکھ سکتا اور لائیو جی پی ایس ٹریکنگ دستیاب نہیں۔')+(is(/\b(nahi|not|problem|missing)\b/)?' '+support(lang):'');
 case 'hours':return tr(lang,'Sun–Thu: 3 PM–3 AM; Fri–Sat: 3 PM–3:30 AM (Pakistan time). Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku.','Itwaar se Jumeraat 3 PM–3 AM; Jumma aur Hafta 3 PM–3:30 AM. Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku.','اتوار تا جمعرات دوپہر 3 سے رات 3 بجے؛ جمعہ اور ہفتہ دوپہر 3 سے رات 3:30 بجے۔ شاپ 9، فیصل بلاک، ایس اے گارڈنز فیز 2، کالا شاہ کاکو۔');
 case 'location':return tr(lang,'Visit us at Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku. Directions: https://maps.app.goo.gl/3siRfXwDEJ7xTChx6','Hamari location Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku hai. Directions: https://maps.app.goo.gl/3siRfXwDEJ7xTChx6','ہمارا پتہ شاپ 9، فیصل بلاک، ایس اے گارڈنز فیز 2، کالا شاہ کاکو ہے۔ نقشہ: https://maps.app.goo.gl/3siRfXwDEJ7xTChx6');
 case 'contact':return tr(lang,'Call or WhatsApp 0326-4011501. Email info@londonbite.com for general enquiries or booking@londonbite.com for booking enquiries.','0326-4011501 par call ya WhatsApp karein. General enquiries: info@londonbite.com; booking: booking@londonbite.com.','0326-4011501 پر کال یا واٹس ایپ کریں۔ عمومی معلومات: info@londonbite.com؛ بکنگ: booking@londonbite.com۔');
 case 'social':return tr(lang,'Find our official Facebook, Instagram and TikTok as @londonbiteofficial, and LinkedIn as London Bite. Official links are in the website footer.','Facebook, Instagram aur TikTok par @londonbiteofficial dekhein, aur LinkedIn par London Bite. Official links website ke footer mein hain.','فیس بک، انسٹاگرام اور ٹک ٹاک پر @londonbiteofficial، اور لنکڈ اِن پر London Bite۔ سرکاری لنکس ویب سائٹ کے نیچے موجود ہیں۔');
 case 'events':return tr(lang,'For celebrations, gifts, cakes and bouquets, see londonbite.com/cake-bouquet-chocolate-delivery or message the team to confirm availability and booking details.','Celebrations, cakes, bouquets aur gifts ke liye londonbite.com/cake-bouquet-chocolate-delivery dekhein; availability aur booking team se confirm karein.','تقریبات، کیک، پھول اور تحائف کے لیے londonbite.com/cake-bouquet-chocolate-delivery دیکھیں؛ دستیابی اور بکنگ ٹیم سے تصدیق کریں۔')+' '+support(lang);
 case 'technical':
  if(is(/\b(app aur website|app vs website|app and website|difference)\b/))return tr(lang,'Our installable web app uses the same London Bite menu, checkout and Bite Club as the website. It offers a mobile-friendly experience and supported notifications. Open londonbite.com/app to install.','App aur website dono par same London Bite menu, checkout aur Bite Club hain. App mobile-friendly experience aur supported notifications deta hai. londonbite.com/app kholein.','ایپ اور ویب سائٹ میں ایک ہی مینو، چیک آؤٹ اور بائٹ کلب ہیں۔ ایپ موبائل کے مطابق ہے اور معاون نوٹیفکیشنز دیتی ہے۔ londonbite.com/app کھولیں۔');
  if(is(/\b(install|iphone|android)\b/))return tr(lang,'Open londonbite.com/app on your phone and follow Install App or Add to Home Screen. Browser support may vary.','Phone par londonbite.com/app kholein aur Install App ya Add to Home Screen follow karein. Browser support farq ho sakta hai.','فون پر londonbite.com/app کھول کر Install App یا Add to Home Screen استعمال کریں۔ براؤزر کی سپورٹ مختلف ہو سکتی ہے۔');
  if(is(/\b(notifications?)\b/))return tr(lang,'Open the app and check its notification settings; allow notifications when your browser offers the permission. If that fails, contact support.','App mein notification settings check karein aur browser permission allow karein. Agar masla rahe to support se rabta karein.','ایپ کی نوٹیفکیشن سیٹنگز کھولیں اور براؤزر اجازت دے تو اسے فعال کریں۔ مسئلہ رہے تو سپورٹ سے رابطہ کریں۔');
  return tr(lang,'Try opening londonbite.com or londonbite.com/app in your browser, refresh once and check your connection. For account or cart issues, our team can help.','Londonbite.com ya londonbite.com/app browser mein khol kar ek dafa refresh aur internet check karein. Login ya cart ka masla rahe to team madad karegi.','londonbite.com یا londonbite.com/app براؤزر میں کھول کر ایک بار ریفریش اور انٹرنیٹ چیک کریں۔ لاگ ان یا کارٹ کا مسئلہ ہو تو ٹیم مدد کرے گی۔')+' '+support(lang);
 case 'order':return tr(lang,'Choose items on londonbite.com/menu, select delivery or pickup, complete your details and review the order total before submitting. The store confirms your order; advance scheduling depends on checkout availability.','Londonbite.com/menu se items chunein, delivery ya pickup select karein, details aur total check karke order submit karein. Store confirmation deta hai; advance booking checkout par depend karti hai.','londonbite.com/menu سے اشیا منتخب کریں، ڈیلیوری یا پک اپ منتخب کر کے تفصیلات اور کل رقم چیک کریں۔ اسٹور آرڈر کی تصدیق کرتا ہے؛ پیشگی بکنگ چیک آؤٹ پر منحصر ہے۔')+' '+order(lang);
 case 'spice':return tr(lang,'Zinger and Zingeratha come in Mild or Spicy. Choose Mild for gentler heat, or Spicy if you like more chilli.','Zinger aur Zingeratha Mild aur Spicy dono mein hain. Kam mirch ke liye Mild, zyada mirch ke liye Spicy chunein.','زنگر اور زنگراتھا مائلڈ اور اسپائسی دونوں میں دستیاب ہیں۔ کم مرچ کے لیے مائلڈ اور زیادہ مرچ کے لیے اسپائسی منتخب کریں۔')+' '+tr(lang,'Which spice level do you prefer?','Aap ko konsa spice level pasand hai?','آپ کو کون سی مرچ پسند ہے؟');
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
  if(is(/\b(delivery)\b/)&&is(/\b(pickup|collection|takeaway)\b/))return tr(lang,'Delivery brings your order to your chosen address; collection means you pick it up from the shop. Choose the available option at checkout.','Delivery aap ke address par aati hai; collection mein shop se order lete hain. Checkout par available option select karein.','ڈیلیوری میں آرڈر آپ کے پتے پر آتا ہے؛ کلیکشن میں آپ دکان سے لیتے ہیں۔ چیک آؤٹ پر دستیاب آپشن منتخب کریں۔')+' '+order(lang);
  if(is(/\b(pickup|collection|takeaway)\b/))return tr(lang,info.pickup?'Pickup is offered at checkout. Select Collection/Pickup, then confirm your order.':'Pickup may be temporarily unavailable; please check checkout.',info.pickup?'Checkout par Collection/Pickup select karein aur order confirm karein.':'Pickup filhal unavailable ho sakta hai; checkout check karein.',info.pickup?'چیک آؤٹ پر پک اپ منتخب کریں اور آرڈر کی تصدیق کریں۔':'پک اپ فی الحال دستیاب نہ ہو؛ چیک آؤٹ دیکھیں۔')+' '+order(lang);
  {const z=selectZone(q,info.zones);if(!info.delivery)return tr(lang,'Website delivery is currently paused; please contact the team.','Website delivery filhal pause hai; team se rabta karein.','ویب سائٹ ڈیلیوری فی الحال روک دی گئی ہے؛ ٹیم سے رابطہ کریں۔')+' '+support(lang);
   if(z)return (info.accepting===false?tr(lang,'Online orders are currently closed or paused. ','Online orders filhal band ya pause hain. ','آن لائن آرڈرز فی الحال بند یا روکے گئے ہیں۔ '):'')+tr(lang,`${z.name}: minimum Rs ${z.minimum}, delivery fee Rs ${z.fee}; ${z.freeAt>0?'free delivery from Rs '+z.freeAt:'no free-delivery threshold listed'}. Final eligibility is confirmed at checkout.`,`${z.name}: minimum Rs ${z.minimum}, delivery fee Rs ${z.fee}; ${z.freeAt>0?'free delivery Rs '+z.freeAt+' se':'free delivery threshold listed nahi'}. Final eligibility checkout par confirm hogi.`,`${z.name}: کم از کم ${z.minimum} روپے، ڈیلیوری فیس ${z.fee} روپے؛ ${z.freeAt>0?'مفت ڈیلیوری کی حد '+z.freeAt+' روپے':'مفت ڈیلیوری کی حد درج نہیں'}۔ حتمی اہلیت چیک آؤٹ پر تصدیق ہو گی۔`)+' '+order(lang);
   return tr(lang,'Delivery is available in configured zones around SA Gardens, Kala Shah Kaku and Muridke. Select your exact area at checkout for current minimum, fee and free-delivery eligibility.','SA Gardens, Kala Shah Kaku aur Muridke ke configured zones mein delivery hai. Current minimum, fee aur free delivery ke liye checkout par apna exact area chunein.','ایس اے گارڈنز، کالا شاہ کاکو اور مریدکے کے مقررہ علاقوں میں ڈیلیوری ہے۔ کم از کم آرڈر، فیس اور مفت ڈیلیوری کے لیے چیک آؤٹ میں اپنا علاقہ منتخب کریں۔')+' '+order(lang);}
 }
 if(!menu)return null;
 const matches=rankMatches(menu,q),size=q.match(/\b(small|medium|large|family|quarter|half|full|[0-9]+ pcs|[0-9]+ pieces)\b/)?.[1]?.replace(' pieces',' pcs')||'';
 if(intent==='flavour'){
  const exactNamed=matches.filter(x=>(' '+q+' ').includes(' '+queryText(x.p.name)+' '));
  if(exactNamed.length&&exactNamed[0].score>=4){const p=exactNamed[0].p;const card=productCard(p,lang,size);return card?card+'\n\n'+followItem(lang):fallback(lang);}
  const list=flavourOptions(menu,q),peri=/\bperi\b/.test(q);
  const intro=peri?tr(lang,'Peri-peri is a chilli-based flavour — generally spicy and tangy.','Peri-peri mirch wala flavour hota hai — aam tor par spicy aur tangy.','پیری پیری مرچ والا فلیور ہے، عموماً تیکھا اور ترش۔'):tr(lang,'Of course! Here are flavour options on our menu.','Bilkul! Hamare menu mein yeh flavour options hain.','ضرور! ہمارے مینو میں یہ فلیور آپشنز ہیں۔');
  if(!list.length)return tr(lang,'I can’t confirm that specific flavour and item combination on our current menu. Would you like to see other flavour options?','Current menu mein is flavour aur item ka combination confirm nahi hai. Doosre options dekhna chahenge?','موجودہ مینو میں اس فلیور اور آئٹم کا امتزاج تصدیق شدہ نہیں۔ دوسرے آپشنز دیکھنا چاہیں گے؟');
  const selected=knownCategory(q)||is(/\b(strips|sauce)\b/)?list.filter(p=>!is(/\bstrips\b/)||/strips/i.test(p.name)).filter(p=>!is(/\bsauce\b/)||/sauce/i.test(p.name)):list;
  if(!selected.length)return fallback(lang);
  if(knownCategory(q)||is(/\b(strips|sauce)\b/))return selected.slice(0,3).map(p=>productCard(p,lang,size)).filter(Boolean).join('\n\n')+'\n\n'+(selected.length===1?followItem(lang):follow(lang));
  return intro+'\n\n'+tr(lang,'We currently have:','Abhi hamare paas:','فی الحال ہمارے پاس:')+'\n'+selected.slice(0,7).map(p=>'• '+p.name).join('\n')+'\n\n'+tr(lang,'Which one would you like — burger, wings, wrap or another option?','Aap konsa chahenge — burger, wings, wrap ya koi aur option?','آپ کون سا چاہیں گے — برگر، ونگز، ریپ یا کوئی اور آپشن؟');
 }
 if(intent==='product_detail'){
  if(is(/\b(fresh|hygiene|quality|safai)\b/))return tr(lang,'Our published food information explains kitchen hygiene and food handling. Please see londonbite.com/terms or speak to the kitchen about a specific item.','Kitchen hygiene aur food information londonbite.com/terms par hai. Specific item ke liye kitchen se confirm karein.','کچن کی صفائی اور کھانے کی معلومات londonbite.com/terms پر ہیں۔ مخصوص آئٹم کے لیے کچن سے تصدیق کریں۔');
  if(matches.length){const selected=matches.filter(x=>x.score===matches[0].score||is(/\b(farq|difference|compare)\b/)).slice(0,2);const details=selected.map(({p})=>productCard(p,lang,size)).filter(Boolean).join('\n\n');if(!details)return fallback(lang);const ingredients=is(/\b(ingredient|ingredients|what is in|what does it contain|mein kya.{0,20}hota|kya kya cheez|added|customise|customize|extra|remove|vegetarian|vegan|halal)\b/);return details+'\n\n'+(ingredients?tr(lang,'The live menu does not confirm the full recipe. I can help with listed options; ask the kitchen for specific ingredients.','Live menu poori recipe confirm nahi karta. Listed options mein madad kar sakta hoon; specific ingredients kitchen se confirm karein.','لائیو مینو مکمل ترکیب کی تصدیق نہیں کرتا۔ مخصوص اجزاء کچن سے معلوم کریں۔'):(selected.length===1?followItem(lang):follow(lang)));}
  return tr(lang,'Ingredient, halal, vegetarian and customisation questions need item-specific confirmation from the kitchen.','Ingredients, halal, vegetarian aur customisation ke liye specific item kitchen se confirm karein.','اجزاء، حلال، سبزی خور اور تبدیلیوں کے لیے مخصوص آئٹم کی کچن سے تصدیق کریں۔')+' '+support(lang);
 }
 if(intent==='menu')return tr(lang,'Browse our live menu and current availability: ','Live menu aur current availability dekhein: ','لائیو مینو اور موجودہ دستیابی دیکھیں: ')+[...new Set(menu.filter(eligible).map(p=>p.category))].join(' · ')+'. '+shop(lang);
 if(intent==='deals')return renderSuggestions(menu.filter(p=>normalize(p.category)==='deals'&&eligible(p)).slice(0,3),lang,tr(lang,'Available deals right now:','Abhi available deals:','ابھی دستیاب ڈیلز:'));
 if(intent==='availability'){if(matches.length)return matches.slice(0,3).map(({p})=>itemLine(p,lang,size)).filter(Boolean).join('\n')+'\n'+shop(lang);const sold=is(/\b(sold out|khatam|out of stock)\b/);if(!menu.some(p=>sold?!eligible(p):eligible(p)))return tr(lang,sold?'No fully sold-out items are listed right now. Check individual sizes in the menu.':'No available products are confirmed right now.',sold?'Abhi koi poora item sold out listed nahi; individual sizes menu mein check karein.':'Abhi available products confirm nahi hain.',sold?'فی الحال مکمل طور پر ختم آئٹم درج نہیں؛ انفرادی سائز مینو میں دیکھیں۔':'ابھی دستیاب آئٹمز کی تصدیق نہیں ہے۔')+' '+shop(lang);return tr(lang,sold?'Currently sold out (examples):':'Currently available (examples):',sold?'Abhi khatam (misal):':'Abhi available (misal):',sold?'فی الحال ختم (مثالیں):':'فی الحال دستیاب (مثالیں):')+'\n'+menu.filter(p=>sold?!eligible(p):eligible(p)).slice(0,6).map(p=>p.name).join(' · ')+'\n'+shop(lang);}
 if(intent==='product'){
  if(is(/\b(kitne logon|how many people|serves how many|serving size)\b/))return tr(lang,'Serving size depends on appetite and the pizza size. Compare the current sizes in the menu, or ask our team for a group recommendation.','Serving size bhook aur pizza ke size par depend karta hai. Current sizes menu mein dekhein ya group ke liye team se madad lein.','سرونگ بھوک اور پیزا کے سائز پر منحصر ہے۔ موجودہ سائز مینو میں دیکھیں یا ٹیم سے پوچھیں۔')+' '+shop(lang);
  if(is(/\b(alag items|individual items|separate items)\b/)&&is(/\b(deal|deals|combo)\b/))return tr(lang,'Compare the same items individually and in a deal at checkout; a deal is not always cheaper.','Same items alag aur deal mein checkout par compare karein; har deal lazmi sasti nahi hoti.','ایک ہی آئٹمز الگ اور ڈیل میں چیک آؤٹ پر دیکھیں؛ ہر ڈیل لازمی سستی نہیں ہوتی۔')+' '+shop(lang);

  if(matches.length){const best=matches.filter(x=>x.score===matches[0].score||is(/\b(farq|compare|difference)\b/)).slice(0,3).map(x=>x.p);const lines=best.map(p=>itemLine(p,lang,size)).filter(Boolean);return lines.length?best.map(p=>productCard(p,lang,size)).filter(Boolean).join('\n\n')+'\n\n'+follow(lang):fallback(lang);}
  if(knownCategory(q)){const list=menu.filter(p=>categoryMatch(p,q)&&eligible(p)).map(p=>({...p,variants:p.variants.filter(v=>v.available&&(!size||normalize(v.label).includes(size)))})).filter(eligible).sort((a,b)=>minPrice(a)-minPrice(b)).slice(0,3);return renderSuggestions(list,lang,tr(lang,'I couldn’t identify one exact item. Current available options:','Exact item identify nahi hua. Abhi available options:','مخصوص آئٹم کی شناخت نہیں ہوئی۔ موجودہ دستیاب آپشنز:'));}
  return fallback(lang);
 }
 if(intent==='economical'){
  const list=menu.filter(p=>eligible(p)&&(!knownCategory(q)||categoryMatch(p,q))).map(p=>({...p,variants:p.variants.filter(v=>v.available)})).sort((a,b)=>minPrice(a)-minPrice(b)).slice(0,3).map(p=>({...p,variants:p.variants.filter(v=>v.price===minPrice(p))}));
  return renderSuggestions(list,lang,tr(lang,'Lowest-priced available options:','Sab se kam price ke available options:','کم قیمت دستیاب آپشنز:'));
 }
 if(intent==='group'){
  const list=menu.filter(p=>eligible(p)&&normalize(p.category)==='deals'&&(!/pizza/.test(q)||/pizza/i.test(p.name+' '+p.subtitle))).sort((a,b)=>Number(/family|feast/i.test(b.name))-Number(/family|feast/i.test(a.name))||minPrice(a)-minPrice(b)).slice(0,3);
  return renderSuggestions(list,lang,tr(lang,'For sharing, take a look at these available deals:','Sharing ke liye yeh available deals dekhein:','مل کر کھانے کے لیے یہ دستیاب ڈیلز دیکھیں:'),tr(lang,'Serving needs depend on appetite and group size.','Serving aap ki bhook aur logon ki tadaad par depend karti hai.','سرونگ بھوک اور افراد کی تعداد پر منحصر ہے۔'));
 }
 if(intent==='budget'){
  const budget=hasBudget(q),foodOnly=is(/\b(meal|khana|order|bhook|recommend)\b/),more=is(/\bmore options\b/),pageNumber=more?Math.max(2,Math.min(40,Number(q.match(/more options page (\d+)/)?.[1]||2))):1;
  const eligibleList=menu.filter(p=>eligible(p)&&(!/\bperi\b/.test(q)||/\bperi\b/.test(normalize(p.name+' '+p.subtitle)))&&(!knownCategory(q)||categoryMatch(p,q))&&(!foodOnly||foodCategories.has(normalize(p.category)))).map(p=>({...p,variants:p.variants.filter(v=>v.available&&v.price<=budget)})).filter(eligible).sort((a,b)=>Number(/deals|junior/i.test(b.category))-Number(/deals|junior/i.test(a.category))||minPrice(a)-minPrice(b));
  const page=eligibleList.slice((pageNumber-1)*6,pageNumber*6);
  if(!page.length)return tr(lang,more?'Those are all I can confirm within your budget right now.':'I couldn’t confirm an available food option within that budget right now.',more?'Is budget mein abhi itne hi options confirm hain.':'Is budget mein abhi koi available food option confirm nahi hua.',more?'اس بجٹ میں ابھی اتنے ہی آپشنز کی تصدیق ہے۔':'اس بجٹ میں فی الحال دستیاب کھانے کی تصدیق نہیں ہوئی۔')+' '+tr(lang,'Would you like to try a different budget?','Kya aap doosra budget try karna chahenge?','کیا آپ کوئی اور بجٹ آزمانا چاہیں گے؟');
  const heading=tr(lang,`Absolutely! Here are ${page.length} of ${eligibleList.length} available options up to Rs ${budget}:`,`Bilkul! Rs ${budget} tak ${eligibleList.length} available options mein se ${page.length} dekhein:`,`ضرور! ${budget} روپے تک ${eligibleList.length} دستیاب آپشنز میں سے ${page.length} دیکھیں:`);
  const hasMeal=eligibleList.some(p=>/deals|junior/i.test(p.category));
  const note=tr(lang,foodOnly&&!hasMeal?'These are individual food items, not confirmed complete meal combos. Prices exclude delivery.':'Prices are for each listed option, before delivery.',foodOnly&&!hasMeal?'Yeh individual food items hain, confirmed complete meal combos nahi. Delivery alag hai.':'Har listed option ki price hai, delivery alag.',foodOnly&&!hasMeal?'یہ انفرادی کھانے کی اشیا ہیں، تصدیق شدہ مکمل میل کومبو نہیں۔ ڈیلیوری الگ ہے۔':'ہر درج آپشن کی قیمت ہے، ڈیلیوری الگ۔');
  return renderSuggestions(page,lang,heading,note,eligibleList.length>pageNumber*6?tr(lang,'Want more options, or shall we narrow it to burgers, wings or wraps?','Aur options chahenge, ya burgers, wings ya wraps tak narrow karein?','مزید آپشنز چاہیں گے، یا برگر، ونگز یا ریپ منتخب کریں؟'):follow(lang));
 }
 if(intent==='preferences'){
  const pizzas=is(/\bpizzas?\b/);
  const safe=menu.filter(p=>eligible(p)&&!/(spicy|blaze|heat|masala)/i.test(p.name));
  const list=(pizzas?safe.filter(p=>/malai b[oa]tti|creamy pizza/i.test(p.name)):is(/\bnuggets?\b/)?safe.filter(p=>/nuggets?/i.test(p.name)):is(/\bzingeratha\b/)?safe.filter(p=>/zingeratha/i.test(p.name)):is(/\bzinger\b/)?safe.filter(p=>/^ilford crunch$|mild zinger/i.test(p.name)):is(/\bburger\b/)?safe.filter(p=>/ilford crunch|chelsea classic/i.test(p.name)):safe.filter(p=>/junior bite|ilford crunch|chicken nuggets|zingeratha|chicken tenders|mild zinger/i.test(p.name+' '+p.subtitle))).slice(0,3);
  const note=tr(lang,'If you prefer less chilli, confirm mild preparation with the kitchen before ordering; ingredients and heat can vary.','Kam mirch pasand ho to order se pehle kitchen se mild preparation confirm karein; ingredients aur mirch farq ho sakti hai.','کم مرچ پسند ہو تو آرڈر سے پہلے کچن سے مائلڈ تیاری کی تصدیق کریں؛ اجزاء اور مرچ مختلف ہو سکتے ہیں۔');
  if(!list.length)return tr(lang,'I cannot confirm a suitable available option right now.','Abhi koi suitable available option confirm nahi kar sakta.','فی الحال مناسب دستیاب آپشن کی تصدیق نہیں کر سکتا۔')+' '+note+' '+support(lang);
  return renderSuggestions(list,lang,tr(lang,'You could consider:','Aap yeh options consider kar sakte hain:','آپ یہ آپشنز دیکھ سکتے ہیں:'),note);
 }
 if(intent==='recommend'){
  const exact=menu.find(p=>[p.name,p.id].map(normalize).includes(q));if(exact)return productCard(exact,lang)+'\n\n'+followItem(lang);
  // Named requests can be handled locally. Generic personal recommendations use AI.
  if(matches.length&&is(/\b(what|kya|kaisa|price|available)\b/)&&!recWords.test(q))return matches.slice(0,2).map(({p})=>productCard(p,lang,size)).filter(Boolean).join('\n\n')+'\n\n'+follow(lang);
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

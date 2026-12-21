export const SITE='https://londonbite.com';
export const WA='https://wa.me/923264011501';
export const MENU_URL=SITE+'/api/store?action=menu';
export const INFO_URL=SITE+'/api/bite-ai-info';
export const MAX_MESSAGE=400;
export const FEEDBACK_TOPICS=new Set(['scope','flavour','budget','product','product_detail','recommend','preferences','group','economical','deals','delivery','club','tracking','technical','news','menu','availability','open','payment','repair']);
export const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export const clean=s=>String(s??'').replace(/[<>\r\n\u0000-\u001f]/g,' ').slice(0,180);
export function language(s){
 if(/[\u0621-\u063a\u0641-\u064a\u0671-\u06d3]/u.test(s))return 'ur';
 if(/\b(kya|kia|kitna|kitni|kitne|hai|hain|hay|ka|ki|ke|mujhe|chahiye|batao|bata|btao|kahan|kab|khula|band|wala|wali|sasta|acha|achha|mein|mai|krna|karna|krain|karo|karoon|karun|mil|milta|milti|mirch|tez|aap|ap|apka|tum|rupay|rupaye|salam|bachon|bachay|kaise|kons[aei]|kaun|koun|kesa|kesay|kesy|nhi|nai|shukriya|salam|paisa|paise|khrab|nam[z]a|aapka|aapke|aapki|apki|apke|mera|meri|mere|main|mein|hoon|hun|ho|hain|bohat|bahut|bht|bhejo|bhej|dikhao|dikha|gay[ai]|gayi|lekin|waisay|theek|thik|sahi|yaar|bhai|dost|aoa|assalamualaikum|walaikum|shukria|tak|se|wala|waale|kro|krdo|kr|konsa|konse|hog[ai]|hogaya|milayga|milega|milay|milegi|aaj|din|guzra|gai|aya|aaya|mila|chahye|chahie|ktnay|bura|tumhari|hamari|sorry bhai|shukria)\b/i.test(s))return 'roman';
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
 .replace(/اجزا|اجزاء|ترکیب|کیا کیا شامل/g,' ingredients ').replace(/اندر کیا|کیا شامل/g,' what is in ')
 .replace(/سبزی والا|سبزی خور|ویجی/g,' vegetarian ').replace(/پنیر زیادہ|اضافی چیز/g,' extra cheese ')
 .replace(/پیس|عدد/g,' pcs ').replace(/بھوک/g,' bhook ').replace(/مہنگا/g,' expensive ').replace(/سستا|کم قیمت/g,' cheap ')
 .replace(/میرے گھر والے ٹھیک ہیں|گھر والے ٹھیک ہیں/g,' family is fine ').replace(/گھر والے|گھر والوں/g,' family ').replace(/کیا آپ ٹھیک ہیں|آپ ٹھیک ہیں/g,' how are you ').replace(/میرے پاس/g,' budget ').replace(/کتنی دیر/g,' how long ').replace(/بند ہیں/g,' closed ').replace(/میں ٹھیک ہوں|الحمدللہ ٹھیک/g,' i am fine ')
 .replace(/کیسی ہو|کیسے ہو|آپ کیسے/g,' how are you ').replace(/خدا حافظ|اللہ حافظ/g,' bye ')
 .replace(/کتنے|کتنا|کتنی/g,' kitna ').replace(/کیا ہے|کیا ہیں|کیا ہوتا/g,' what is ').replace(/کیسے|کس طرح/g,' how ').replace(/نہیں/g,' nahi ')
 .replace(/\b(?:piri piri|periperi|piripiri|peri peri|peeri peeri|peeri|piri|pery|perry)\b/g,' peri ').replace(/\b(?:crunchy|crunchi|crunchywing)\b/g,' crispy ').replace(/\b(?:zngr|zingr|zingerburger|zinger burgur)\b/g,' zinger ').replace(/\b(?:zingratha|zinger atha|zingerata|zinger paratha|zingeratha)\b/g,' zingeratha ')
 .replace(/\b(?:piza|pizaa|pizaah|pizzza|piza)\b/g,' pizza ').replace(/\b(?:burgur|burgr|brgr|buger)\b/g,' burger ')
 .replace(/\b(?:delivry|delvery|delivary|dilivery)\b/g,' delivery ').replace(/\b(?:deels|deel|dilz)\b/g,' deals ')
 .replace(/\b(?:konsay|konse|kon sa|konsa|kaun sa)\b/g,' konsa ').replace(/\b(?:krdo|krna|krne|kro)\b/g,' karna ')
 .replace(/\b(?:plz|pls)\b/g,' please ').replace(/\b(?:chahye|chahie|chahiyے)\b/g,' chahiye ').replace(/\b(?:ktnay|kitnay)\b/g,' kitne ').replace(/\b(?:prices|rates)\b/g,' price ').replace(/\b(?:cut gai|kat gai)\b/g,' payment deducted ').replace(/\b(?:nahin|nai|nhi|ni)\b/g,' nahi ')
 .replace(/\b(?:qeemat|keemat|kimat|qimat|prize)\b/g,' price ').replace(/\b(?:pcs|pieces)\b/g,' pcs ')
 .replace(/\b(?:daily deals?|today s deal|todays deal|aaj ki deal)\b/g,' today deals ')
 .replace(/\s+/g,' ').trim();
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
 if(/\b(?:personal (?:phone|number|address|email|life)|owner s (?:phone|address|income|salary)|kitni kamai|kitna profit|daily sales|monthly sales|profit margin|recipe secret|supplier list|wholesale costs|staff salary|staff attendance|employee records|ownership shares|business accounts|unpublished|private branch|internal reports|private contact|owner personal|owner family|founder family|hammad.{0,24}(?:ghar|family|personal|cnic|phone number))\b|نجی معلومات|ملازمین کی تنخواہ/u.test(q))return 'confidential';
 if(is(/\b(?:who (?:owns|founded|started|runs) london bite|who is (?:the )?(?:owner|founder|chairman|ceo)|owner|founder|chairman|maalik|malik|malk|foundr|hammad ali(?: arain)?|hammad arain|kis ka restaurant)\b|مالک|بانی|حماد علی|چیئرمین/u))return 'founder';
 if(is(/\b(?:meet (?:my|our|the) team|our team|meet team|team members|who works|team kaun|staff kaun|head chef|chef ka naam|manager ka naam|staff names|team k bare|team ke bare)\b|ٹیم سے ملیں|عملہ|ٹیم کون/u))return 'team';
 if(is(/\b(?:branches|branch|franchise|expansion|next location|new outlet|nayi branch|nai branch|agli branch|naya outlet)\b|برانچ|شاخیں|فرنچائز/u))return 'branches';
 if(is(/\b(?:lb technologies|rasmivo|london bite care foundation|london bite tourism|chicks inn|recipe partner|our projects|business projects|our initiatives)\b|ایل بی ٹیکنالوجیز/u))return 'projects';
 if(is(/\b(?:our story|our mission|our vision|about london bite|about us|company history|business story|brand story|why london bite|london bite history|london bite ke bare|london bite kia hai|london bite kya hai)\b|ہمارا تعارف|لندن بائٹ کے بارے|ہمارا مقصد/u))return 'story';
 if(is(/\b(?:bite reviews|customer reviews|google reviews|rating|ratings|review link|leave a review|write a review|feedback link)\b|ریویو|ریٹنگ/u))return 'reviews';
 if(offTopic.test(q))return 'scope';
 if(is(/^(?:hi|hello|hey|salam|assalamualaikum|assalam o alaikum|aoa|as salamu alaykum|salaam|walaikum salam|wa alaikum assalam|good morning|good afternoon|good evening)(?: (?:bite ai|bhai|dost))?$/u))return 'hello';
 if(is(/\b(how are you|how s it going|kya haal|kia haal|kaise ho|kesay ho|kese ho|kaisi ho|kaise hain|kesay hain|kesi ho|kya hal|kia hal|what s up|what are you doing|kya kar rahe|sab theek|suna[o]?)\b/))return 'smalltalk';
 if(is(/\b(?:your family|tumhari family|aapki family|aap ke ghar|tumhare ghar|where do you live|ghar mein kahan rehte)\b/))return 'ai_personal';
 if(is(/\b(i m fine|i am fine|i m good|i am good|main theek|mai theek|mein theek|main acha|alhamdulillah|allah ka shukar|sab acha)\b/))return 'wellbeing';
 if(is(/\b(ghar (?:mein|pe|par|wale|walay|walon)|family (?:is|are|doing)|meri family|mere ghar|ghar ka haal|parents|ammi|abbu|ami|abu|mama|papa|my family|my day|meri tabiyat|tabiyat kharab|today was|aaj mera din|aaj din|din bura|bura guzra|udas|sad today|feeling sad|i am sad|i feel lonely|bura din|tired|thak gaya|thak gayi)\b/)&&!is(/\b(order|pizza|burger|food|khana|delivery|meal|deal|bhook|hungry|wrap)\b/))return 'personal_chat';
 if(is(/\b(?:sad today|bura din|bura guzra|tabiyat kharab|feeling sad|i am sad|thak gaya|thak gayi|udas)\b/)&&!is(/\b(order|food|pizza|burger)\b/))return 'empathy';
 if(is(/\b(joke|jokes|mazak|mazaq|funny|you are cute|cute ho|pyare ho|pyaare ho|nice bot|good bot|shabash|love you|i like you|bohat achay|bht acha)\b/)&&!is(/\b(order|pizza|burger|food|khana|delivery|meal|deal)\b/))return 'friendly_chat';
 if(is(/^(?:bye|goodbye|allah hafiz|khuda hafiz|see you|take care|good night|ok bye|chalo bye|phir milenge)$/u))return 'closing';
 if(is(/\b(stupid|pagal|idiot|bakwas|fazool|bekar|bad bot|useless|ghatia|bakwaas|shut up|not helpful|you don t understand)\b/)&&!is(/\b(food|order|item|burger|pizza|taste)\b/))return 'repair';
 if(is(/^(?:sorry|sorry bhai|maaf karna|my bad|no worries)$/u))return 'acknowledge';
 if(is(/\b(?:what can you do|kya tum ai|are you ai|aap kaun|aap ka naam|who made you)\b/))return 'identity';
 if(is(/\b(?:can you see my order|can you access my order|where.?s my order|order nahi mila|order nahi aya|order nahi aaya|order not received|order confirmation missing)\b/))return 'tracking';
 if(is(/\b(?:order is cold|order cold|cold food|order wrong aya|order wrong aaya|wrong order|food is cold|payment deducted|payment cut)\b/))return 'complaint';
 if(is(/\b(?:can you place order|can you order for me|place my order|mera order laga do|order laga do)\b/))return 'order';
 if(is(/\b(?:any active offers|active deals|active offers|any offers|koi deal|aaj ki deals|today deals)\b/))return 'deals';
 if(is(/\b(?:aaj band|aaj open|abhi band|abhi khula|open now)\b/))return 'open';
 if(is(/\b(?:cold drinks|soft drinks|500ml drink|1 litre drink|drink sizes)\b/))return 'product';
 if(is(/\b(?:no meat|no chicken|no beef|meat free|without meat)\b/)&&is(/\bpizza\b/))return 'product_detail';
 if(is(/\b(?:remove the sauce|remove sauce|no mayo|without mayo|mayo hai|cheese konsa|which cheese|which mayo|sauces hain|which sauce|less sauce|no sauce)\b/))return 'product_detail';
 if(is(/^(?:ok thanks|okay thanks|theek hai shukriya|ji shukriya|thankyou|thanks a lot|shukria|jazakallah khair)$/u))return 'thanks';
 if(is(/^(?:help|madad|help please|madad karo|i need help|mujhe help chahiye)$/u))return 'guided';
 if(is(/^(hi|hello|hey|salam|assalamualaikum|assalam o alaikum|aoa|سلام|السلام علیکم|وعلیکم السلام|as salam o alaikum|good morning|good afternoon|good evening)$/u))return 'hello';
 if(is(/\b(how are you|how s it going|kya haal|kia haal|kaise ho|kesay ho|kese ho|suna[o]?|how do you do|sab theek|i m fine|i am fine|main theek)\b/))return 'smalltalk';
 if(is(/^(ok|okay|theek hai|theek|acha|achha|haan|han|yes|yep|ji|jee|جی|ہاں|ٹھیک ہے)$/u))return 'acknowledge';
 if(is(/^(no|no thanks|nah|nahi|nhi|نہیں|بس|nothing else|that s all)$/u))return 'closing';
 if(is(/^(thank you|thanks|ty|shukriya|jazakallah|jazak allah|bohat shukriya|بہت thanks)$/u))return 'thanks';
 if(is(/^(menu|menu please|menu link|menu dikha[oa]|show me the menu|menu what is)$/u))return 'menu';
 if(is(/^(?:bite ai )?(help me choose|choose for me|food recommendation)$/u))return 'guided';
 if(is(/\b(menu)\b/)&&is(/\b(show|dikhao|please|complete|full|browse|link)\b/))return 'menu';

 if(is(/\b(app|website)\b/)&&is(/\b(how|link|download|install|iphone|android)\b/)&&!is(/\b(order|menu|delivery)\b/))return 'technical';
 if(is(/\b(?:single patty|double patty)\b/)&&is(/\b(?:difference|farq|compare|vs)\b/))return 'patty_compare';
 if(is(/\b(?:menu|item|food|product)\b/)&&is(/\b(?:wapas|back in stock|restock|available again)\b/))return 'restock';
 if(is(/\b(?:delivery|deliver)\b/)&&is(/\b(?:time|eta|kitni der|kitna waqt|kitna time|kab tak|how long|when will)\b/))return 'delivery_time';
 if(is(/\b(?:deal|deals|combo)\b/)&&is(/\b(?:delivery|pickup|collection)\b/)&&!is(/\b(?:fee|charges|charge|minimum|time)\b/))return 'deal_delivery';
 if(is(/\b(?:family|do logon|do log|two people|friends|birthday party|family gathering|sharing)\b/)&&is(/\b(?:food|khana|meal|deal|combination|combo|recommend|order|chahiye)\b/)&&hasBudget(q)===null)return 'group';
 if(is(/\b(?:kids meal|junior bite|kids combo|bachon ka meal)\b/)&&!is(/\b(?:recommend|best|konsa)\b/))return 'product_detail';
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
 if(is(/\b(?:ingredient|ingredients|what is in|what comes with|what s inside|what s included|contains|contain|what does it include|mein kya.{0,20}hota|mein kya.{0,20}milta|kya kya hota|kya kya milta|andar kya|kis cheez|recipe|banta|banaya|banate|made of|made with|kya dala|sauce konse|which sauce|toppings|andar|filling)\b/) && hasBudget(q)===null)return 'product_detail';
 if(is(/\b(?:vegetarian|vegetarian pizza|veggie|vegan)\b/))return 'product_detail';
 if(is(/\b(?:difference|farq|compare|vs)\b/)&&is(/\b(?:burger|pizza|wrap|wings|zinger|zingeratha|mighty|crunch|peri|patty|deal|combo)\b/))return 'product';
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
 if(is(/^(?:zinger deal|fillet deal|solo bite deal|the london trio|london trio|patty burger duo|mixed burger duo|zinger squad|family feast|small pizza duo|medium pizza duo|large combo|double large|tender chips|the junior bite|junior bite|classic fries|loaded fries|london salsa wings|london crunch wings|love bites|kim chips|chicken nuggets|chicken tenders|injected nuggets|karak chai|italian pasta)(?: price| kya hai| kya hota hai)?$/))return 'product';
 if(is(/\bdeals?\b/)&&!is(recWords)&&!is(priceWords)&&!is(stockWords))return 'deals';
 if(is(/\b(junior bite)\b/)&&is(/\b(kya|what|price|available)\b/))return 'product';
 if(is(/\b(family gathering)\b/)&&is(/\b(deal|combo)\b/))return 'recommend';
 if(children.test(q)||mild.test(q)&&is(/\b(pizza|burger|wrap|nuggets)\b/))return 'preferences';
 if(is(/\bmore deals page \d+\b/))return 'deals';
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
  const aliases=[p.name,p.id,p.subtitle,...(normalize(p.subtitle)==='zinger burger'?['zinger','mild zinger','zinger mild']:[]),...(normalize(p.subtitle)==='zinger spicy burger'?['spicy zinger','zinger spicy']:[]),...(normalize(p.subtitle)==='mighty burger'?['mighty zinger','mighty']:[]),...(/junior bite/i.test(p.name)?['junior bite','kids meal','kids combo','bachon ka meal']:[]),...(/pizza paratha/i.test(p.name)?['pizza paratha','paratha pizza']:[]),...(p.id==='malai-botti-pizza'?['malai boti pizza','malai boti','malai botti']:[]),...(p.id==='london-crunch-wings'?['crunchy wings','crunch wings','crispy wings']:[]),...(p.id==='camden-peri'?['peri burger','peri peri burger','camden peri burger']:[]),...(p.id==='london-peri-wings'?['peri wings','peri peri wings']:[])].map(queryText).filter(a=>a.length>=4&&a.split(' ').length<=5);
  const scores=aliases.filter(a=>padded.includes(' '+a+' ')).map(a=>a.length+(a===queryText(p.name)?30:0));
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
 return heading+'\n\n'+items.map(p=>'• '+itemLine(availableOnly(p),lang)+(normalize(p.category)==='deals'||normalize(p.category)==='junior'&&p.subtitle?'\n  '+describe(p,lang):'')).join('\n')+(extra?'\n\n'+extra:'')+(closing?'\n\n'+closing:'');
}
function describe(p,lang){
 const label=p.subtitle||'';
 const descriptions=[
 [/^crispy wings$/i,'Crispy Wings','Crispy chicken wings','کرسپی چکن ونگز'],
 [/^peri peri wings$/i,'Peri-peri flavoured wings','Peri-peri flavour ke wings','پیری پیری فلیور والے ونگز'],
 [/^zinger burger$/i,'Zinger chicken burger','Zinger chicken burger','زنگر چکن برگر'],
 [/^zinger spicy burger$/i,'Spicy Zinger burger','Spicy Zinger burger','اسپائسی زنگر برگر'],
 [/^peri peri burger$/i,'Peri-peri burger','Peri-peri flavour ka burger','پیری پیری فلیور والا برگر'],
 [/^four crispy chicken tenders$/i,'Four crispy chicken tenders','4 crispy chicken tenders','4 کرسپی چکن ٹینڈرز'],
 [/^golden chicken bites$/i,'Chicken nuggets','Chicken nuggets','چکن نگٹس'],
 [/^bantu patty burger, 4 nuggets, small fries & small juice$/i,label,'1 Bantu patty burger, 4 nuggets, small fries aur small juice','1 بانٹو پیٹی برگر، 4 نگٹس، سمال فرائز اور سمال جوس'],
 [/^peri peri masala fries with jalapeños, olives and our secret sauces\.$/i,label,'Peri-peri masala fries, jalapeños, olives aur special sauces','پیری پیری مصالحہ فرائز، ہالاپینو، زیتون اور اسپیشل ساسز'],
 [/^crispy chicken tenders, chips and sauce\.$/i,label,'Crispy chicken tenders, chips aur sauce','کرسپی چکن ٹینڈرز، چپس اور ساس'],
 [/^crispy tenders and chips with a small coke can\.$/i,label,'Crispy tenders, chips aur small Coke can','کرسپی ٹینڈرز، چپس اور چھوٹا کوک کین']
 ];
 for(const [pattern,en,roman,ur] of descriptions)if(pattern.test(label))return tr(lang,en,roman,ur);
 if(/zingeratha/i.test(p.name))return tr(lang,/spicy/i.test(p.name)?'Spicy Zingeratha wrap':'Zingeratha wrap',/spicy/i.test(p.name)?'Spicy Zingeratha wrap':'Mild Zingeratha wrap',/spicy/i.test(p.name)?'اسپائسی زنگراتھا ریپ':'مائلڈ زنگراتھا ریپ');
 if(/^classic pizza$/i.test(label))return tr(lang,'Classic pizza range','Classic pizza range','کلاسک پیزا');
 if(/^special pizza$/i.test(label))return tr(lang,'Special pizza range','Special pizza range','اسپیشل پیزا');
 if(/^premium pizza$/i.test(label))return tr(lang,'Premium pizza range','Premium pizza range','پریمیم پیزا');
 return label;
}
function productCard(p,lang,requested=''){
 const matching=p.variants.filter(v=>!requested||normalize(v.label).includes(requested));
 if(!matching.length)return '';
 const desc=describe(p,lang);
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
 if(intent==='deals'&&menu&&/Want to see more deals|Mazeed deals|مزید ڈیلز دیکھنا/.test(reply))return [{label:tr(lang,'More deals','Mazeed deals','مزید ڈیلز'),question:'Show more deals page '+(Number(q.match(/more deals page (\d+)/)?.[1]||1)+1)}];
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
 if(/^(?:price|kitne ka|kitna|size|which size|is it available|mild|spicy|small|medium|large|family|[0-9]+ pcs|[0-9]+ pieces|ingredients?|what comes with it|what is in it|recipe|toppings|andar kya|kya hota hai|kya milta hai|more details|details|قیمت|سائز)$/.test(q))return (previous+' '+message).slice(0,MAX_MESSAGE);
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
 case 'wellbeing':return tr(lang,'Glad to hear that! 😊 Hope your day goes well. What can I get you today?','Zabardast, Allah aap ko khush rakhe! 😊 Aaj aap ka kya khane ka mood hai?','بہت خوشی ہوئی، اللہ آپ کو خوش رکھے! 😊 آج کیا کھانے کا دل ہے؟');
 case 'ai_personal':return tr(lang,'I’m Bite AI, so I don’t have a home or family like a person. 😊 How are you and your loved ones doing?','Main Bite AI hoon, mera insaanon jaisa ghar ya family nahi hai. 😊 Aap aur aapke ghar wale theek hain?','میں بائٹ اے آئی ہوں، میرا انسانوں جیسا گھر یا خاندان نہیں۔ 😊 آپ اور آپ کے گھر والے ٹھیک ہیں؟');
 case 'empathy':case 'personal_chat':
 if(is(/\b(?:sad|bura|udas|tabiyat kharab|thak|lonely|tired)\b/))return tr(lang,'I’m sorry to hear that. I hope things get easier for you. Take care of yourself. ❤️','Yeh sun kar afsos hua. Allah aap ke liye asani kare, apna khayal rakhein. ❤️','یہ سن کر افسوس ہوا۔ اللہ آپ کے لیے آسانی کرے، اپنا خیال رکھیں۔ ❤️');
 return tr(lang,'Thank you for sharing that with me. I hope you and your loved ones are doing well. 😊 I’m here whenever you need help choosing food.','Aap ne bataya, shukriya! Allah aap aur ghar walon ko khush aur sehatmand rakhe. 😊 Jab bhi khane ke liye madad chahiye, main yahin hoon.','بتانے کا شکریہ! اللہ آپ اور گھر والوں کو خوش اور صحت مند رکھے۔ 😊 کھانے کے انتخاب کے لیے میں حاضر ہوں۔');
 case 'friendly_chat':
 if(is(/\b(joke|jokes|mazak|mazaq|funny)\b/))return tr(lang,'Why did the burger go to the party? To meet its buns! 😄','Burger party mein kyun gaya? Apne buns se milne! 😄','برگر پارٹی میں کیوں گیا؟ اپنے بنز سے ملنے! 😄');
 return tr(lang,'That’s kind of you! 😊 I’m Bite AI, your friendly food companion. Shall we find something tasty?','Aap ki meherbani! 😊 Main Bite AI hoon. Chalein, aaj kuch mazay ka choose karein?','آپ کی مہربانی! 😊 میں بائٹ اے آئی ہوں۔ چلیں آج کچھ مزیدار منتخب کریں؟');
 case 'repair':return tr(lang,'Sorry, I may have misunderstood. Tell me the item or what you need in your own words; I’ll try again.','Maazrat, shayad main theek samajh nahi paya. Item ka naam ya apni baat apne alfaaz mein batayein, main dobara koshish karta hoon.','معذرت، شاید میں ٹھیک سے سمجھ نہیں پایا۔ آئٹم کا نام یا اپنی بات اپنے الفاظ میں بتائیں، میں دوبارہ کوشش کرتا ہوں۔');
 case 'patty_compare':return tr(lang,'Single patty means one patty; double means two. Check the burger name and current price on the menu. Do you want chicken or beef?','Single patty ka matlab ek patty, double mein do patties hoti hain. Aap chicken chahenge ya beef?','سنگل پیٹی یعنی ایک پیٹی، ڈبل میں دو پیٹیز۔ آپ چکن چاہیں گے یا بیف؟');
 case 'restock':return tr(lang,'Yes, a sold-out item can return when the kitchen marks it available. I can’t confirm a restock time; tell me the item name and I’ll check its current availability.','Ji, kitchen available mark kare to item wapas aa sakta hai. Restock ka waqt confirm nahi; item ka naam batayein, main current availability check karoon.','کچن دستیاب کرے تو آئٹم واپس آ سکتا ہے۔ واپسی کا وقت معلوم نہیں؛ نام بتائیں، موجودہ دستیابی دیکھ لیتا ہوں۔');
 case 'delivery_time':return tr(lang,'Delivery time depends on your area, kitchen workload and rider availability. I can’t promise an exact ETA. If you have ordered, check your BiteLink status.','Delivery time area, kitchen ki rush aur rider availability par depend karta hai. Exact waqt promise nahi kar sakta. Order kiya hai to BiteLink status check karein.','ڈیلیوری کا وقت علاقے، کچن کے رش اور رائیڈر کی دستیابی پر منحصر ہے۔ حتمی وقت نہیں بتا سکتا؛ آرڈر ہو گیا ہے تو بائٹ لنک دیکھیں۔');
 case 'deal_delivery':return tr(lang,'Many menu deals can be chosen for delivery or pickup; the specific deal and location eligibility are confirmed at checkout. Which deal are you looking at?','Menu ki deals delivery ya pickup mein select ho sakti hain; specific deal aur area ki eligibility checkout par confirm hogi. Konsi deal dekh rahe hain?','مینو کی ڈیلز ڈیلیوری یا پک اپ کے لیے منتخب ہو سکتی ہیں؛ مخصوص ڈیل اور علاقے کی اہلیت چیک آؤٹ پر معلوم ہو گی۔ کون سی ڈیل دیکھ رہے ہیں؟');
 case 'smalltalk':return tr(lang,'I’m doing well, thank you! 😊 How are you? What are you craving today?','Alhamdulillah, main theek hoon! 😊 Aap sunayein, aaj kya khane ka dil hai?','الحمدللہ، میں ٹھیک ہوں! 😊 آپ سنائیں، آج کیا کھانے کا دل ہے؟');
 case 'acknowledge':return tr(lang,'Lovely! 😊 Is there anything else you’d like to know?','Zabardast! 😊 Aur kisi cheez mein madad karoon?','زبردست! 😊 اور کسی چیز میں مدد چاہیے؟');
 case 'closing':return tr(lang,'No problem! Enjoy your day, and see you at London Bite. ❤️','Koi baat nahi! Apna khayal rakhein, phir mulaqat hogi. ❤️','کوئی بات نہیں! اپنا خیال رکھیں، پھر ملاقات ہوگی۔ ❤️');
 case 'thanks':return tr(lang,'You’re welcome! Enjoy your next London Bite. 😊','Khushi hui! Apni agli London Bite enjoy karein. 😊','خوشی ہوئی! اپنی اگلی لندن بائٹ کا لطف اٹھائیں۔ 😊');
 case 'guided':case 'budget_ask':return tr(lang,'Of course! Tell me your budget, how many people are eating, and whether you prefer burgers, pizza or wraps.','Bilkul! Apna budget, kitne logon ke liye hai aur burgers, pizza ya wraps ki preference bata dein.','ضرور! اپنا بجٹ، کتنے افراد کے لیے کھانا ہے، اور برگر، پیزا یا ریپ کی پسند بتائیں۔');
 case 'confidential':return tr(lang,'I can’t share confidential or unpublished business information. For legitimate enquiries, our team is available on WhatsApp 0326-4011501.','Private ya unpublished business details share nahi kar sakta. Legitimate enquiry ke liye team se WhatsApp 0326-4011501 par baat karein.','خفیہ یا غیر شائع کاروباری معلومات شیئر نہیں کر سکتا۔ جائز معلومات کے لیے ٹیم سے واٹس ایپ 0326-4011501 پر رابطہ کریں۔');
 case 'founder':return tr(lang,'Hammad Ali Arain is the publicly listed Founder & Chairman of London Bite. He has a background in UK business-management education, media leadership and restaurant operations. Read his public story at https://londonbite.com/about#team.','Hammad Ali Arain London Bite ke Founder & Chairman hain. Unka background UK business management, media leadership aur restaurant operations mein hai. Unki public story: https://londonbite.com/about#team.','حماد علی آرائیں لندن بائٹ کے بانی اور چیئرمین ہیں۔ ان کا پس منظر برطانیہ میں بزنس مینجمنٹ، میڈیا لیڈرشپ اور ریسٹورنٹ آپریشنز سے ہے۔ مزید: https://londonbite.com/about#team.');
 case 'team':return tr(lang,'Our public team page introduces Founder & Chairman Hammad Ali Arain and the kitchen, service, packing and delivery teams behind each order. Individual staff details are not publicly listed there. Meet our team: https://londonbite.com/about#team.','Public team page par Founder & Chairman Hammad Ali Arain aur har order ke peeche kitchen, service, packing aur delivery teams ka zikr hai. Individual staff details public nahi hain. Meet our team: https://londonbite.com/about#team.','عوامی ٹیم صفحے پر بانی و چیئرمین حماد علی آرائیں اور کچن، سروس، پیکنگ اور ڈیلیوری ٹیموں کا تعارف ہے۔ انفرادی ملازمین کی تفصیلات عوامی طور پر درج نہیں۔ https://londonbite.com/about#team.');
 case 'branches':return tr(lang,'Our publicly listed restaurant is in Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku. I cannot confirm an additional branch, franchise or opening date unless it is officially published. Follow https://londonbite.com/announcements for updates.','Hamari public listed branch Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku mein hai. Agli branch, franchise ya opening date official announcement ke baghair confirm nahi kar sakta. Updates: https://londonbite.com/announcements.','ہماری عوامی طور پر درج برانچ شاپ 9، فیصل بلاک، ایس اے گارڈنز فیز 2، کالا شاہ کاکو میں ہے۔ دوسری برانچ، فرنچائز یا افتتاح کی تاریخ سرکاری اعلان کے بغیر تصدیق نہیں کر سکتا۔ https://londonbite.com/announcements.');
 case 'projects':
  if(is(/\blb technologies\b/))return tr(lang,'LB Technologies is London Bite’s public business-systems initiative supporting digital ordering, iPOS, staff workflows and Bite Club. Read more at https://londonbite.com/about#projects.','LB Technologies London Bite ki business-systems initiative hai jo digital ordering, iPOS, staff workflows aur Bite Club ko support karti hai. https://londonbite.com/about#projects.','ایل بی ٹیکنالوجیز لندن بائٹ کا کاروباری سسٹمز اقدام ہے جو ڈیجیٹل آرڈرنگ، آئی پوس، عملے کے نظام اور بائٹ کلب کو سپورٹ کرتا ہے۔ https://londonbite.com/about#projects.');
  return tr(lang,'Our public projects page lists London Bite, recipe partner Chicks Inn, LB Technologies, RASMIVO, London Bite Care Foundation (in development), and London Bite Tourism. Current availability and plans vary; no unpublished launch promises. https://londonbite.com/about#projects.','Public projects page par London Bite, recipe partner Chicks Inn, LB Technologies, RASMIVO, London Bite Care Foundation (development mein) aur London Bite Tourism listed hain. Unpublished plans confirm nahi kar sakta. https://londonbite.com/about#projects.','عوامی پروجیکٹس میں لندن بائٹ، ریسپی پارٹنر Chicks Inn، ایل بی ٹیکنالوجیز، RASMIVO، زیرِ ترقی لندن بائٹ کیئر فاؤنڈیشن اور لندن بائٹ ٹورازم درج ہیں۔ https://londonbite.com/about#projects.');
 case 'story':return tr(lang,'London Bite is a London-inspired neighbourhood food brand in SA Gardens, Kala Shah Kaku, serving burgers, pizza, wraps, chicken and sides. Our mission is enjoyable meals, consistent preparation, responsible hygiene and considerate service. https://londonbite.com/about.','London Bite SA Gardens, Kala Shah Kaku ka London-inspired food brand hai: burgers, pizza, wraps, chicken aur sides. Hamara mission achha khana, consistency, hygiene aur respectful service hai. https://londonbite.com/about.','لندن بائٹ ایس اے گارڈنز، کالا شاہ کاکو کا لندن سے متاثر فوڈ برانڈ ہے۔ ہمارا مقصد لذیذ کھانا، یکساں تیاری، صفائی اور احترام کے ساتھ سروس ہے۔ https://londonbite.com/about.');
 case 'reviews':return tr(lang,'You can view or leave feedback through Bite Reviews at https://londonbite.com/bite-reviews. I don’t have live Google rating or review totals here.','Bite Reviews par feedback dekh ya de sakte hain: https://londonbite.com/bite-reviews. Live Google rating aur review total abhi confirm nahi hain.','بائٹ ریویوز میں رائے دیکھ یا دے سکتے ہیں: https://londonbite.com/bite-reviews۔ گوگل کی موجودہ ریٹنگ یا تعداد کی تصدیق نہیں ہے۔');
 case 'privacy':return tr(lang,'Please do not share personal, payment or login details here. I can only help with public London Bite information. For confidential enquiries, contact our team on WhatsApp 0326-4011501.','Yahan personal, payment ya login details share na karein. Main sirf London Bite ki public maloomat de sakta hoon. Confidential enquiries: WhatsApp 0326-4011501.','یہاں ذاتی، ادائیگی یا لاگ ان کی تفصیلات شیئر نہ کریں۔ میں صرف لندن بائٹ کی عوامی معلومات بتا سکتا ہوں۔ خفیہ معلومات سے متعلق جائز سوالات کے لیے واٹس ایپ 0326-4011501 پر رابطہ کریں۔');
 case 'no_bbq':return tr(lang,'We do not serve BBQ, tikka or seekh kabab items. ','Hum BBQ, tikka aur seekh kabab items serve nahi karte. ','ہم باربی کیو، تکہ یا سیخ کباب کی اشیا پیش نہیں کرتے۔ ')+shop(lang);
 case 'scope':if(offTopic.test(q))return tr(lang,'I can only help with London Bite and friendly conversation. 😊 Would you like help with our menu or an order?','Main sirf London Bite aur halki phulki guftagu mein madad kar sakta hoon. 😊 Menu ya order mein madad chahiye?','میں صرف لندن بائٹ اور دوستانہ گفتگو میں مدد کر سکتا ہوں۔ 😊 مینو یا آرڈر میں مدد چاہیے؟');return tr(lang,'I’m happy to help! 😊 Could you tell me a little more — are you looking for food, a deal or order help?','Ji bilkul, main madad ki koshish karoon ga! 😊 Thora aur batayein — menu, deal ya order ke baare mein pooch rahe hain?','ضرور، میں مدد کی کوشش کروں گا! 😊 تھوڑا اور بتائیں — مینو، ڈیل یا آرڈر کے بارے میں پوچھ رہے ہیں؟');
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
  return (info.posts.length?tr(lang,'Currently published announcements:','Abhi published announcements:','موجودہ شائع شدہ اعلانات:')+'\n'+info.posts.slice(0,3).map(p=>'• '+p.title).join('\n')+'\n':tr(lang,'No specific active announcement is listed right now. ','Abhi koi specific active announcement listed nahi hai. ','فی الحال کوئی مخصوص فعال اعلان درج نہیں۔ '))+newsLink(lang)+ ' '+tr(lang,'Offer eligibility and expiry are confirmed on the website.','Offer ki eligibility aur expiry website par confirm karein.','آفر کی اہلیت اور آخری تاریخ ویب سائٹ پر دیکھیں۔');
 case 'club':
  if(!info)return null;
  if(!info.club)return clubLink(lang);
  if(is(/\b(balance|my points|mere points|my rewards|mere rewards|mera card|login|card|join|membership card|redeem|unlock)\b/)&&!is(/\b(faida|benefit|benefits|advantages)\b/)){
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
   return tr(lang,'Delivery fees and minimums depend on the area. Which area or block are you in: SA Gardens Phase 1 or 2, Muridke, Kala Shah Kaku, UET, GCU, or Rana Town?','Delivery charges aur minimum area ke hisaab se hain. Aap SA Gardens Phase 1/2 (block), Muridke, Kala Shah Kaku, UET, GCU ya Rana Town mein kis area se hain?','ڈیلیوری چارجز اور کم از کم رقم علاقے کے مطابق ہیں۔ آپ ایس اے گارڈنز فیز 1/2 (بلاک)، مریدکے، کالا شاہ کاکو، یو ای ٹی، جی سی یو یا رانا ٹاؤن میں کس علاقے سے ہیں؟');}
 }
 if(!menu)return null;
 const matches=rankMatches(menu,q),explicit=matches.find(x=>(' '+q+' ').includes(' '+queryText(x.p.name)+' ')),sizeText=explicit?q.replace(queryText(explicit.p.name),''):q,size=sizeText.match(/\b(small|medium|large|family|quarter|half|full|[0-9]+ pcs|[0-9]+ pieces)\b/)?.[1]?.replace(' pieces',' pcs')||'';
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
  if(is(/\b(?:vegetarian|veggie|vegan|no meat|meat free|without meat)\b/)){
   const p=menu.find(p=>/veggie lover pizza/i.test(p.name));if(p)return productCard(p,lang)+'\n\n'+tr(lang,'The menu lists Veggie Lover Pizza, but its ingredients, dairy and shared equipment are not fully documented. Confirm with the kitchen if you need strict vegetarian or vegan preparation.','Menu mein Veggie Lover Pizza listed hai. Strict vegetarian ya vegan chahiye to cheese, ingredients aur shared equipment kitchen se confirm karein.','مینو میں ویجی لوور پیزا درج ہے؛ خالص سبزی خور یا ویگن تیاری کے لیے پنیر، اجزاء اور مشترکہ سامان کچن سے تصدیق کریں۔');
  }
  if(!matches.length&&is(/\b(customise|customize|extra cheese|extra sauce|less sauce|remove|ingredient remove|kam sauce|no sauce|without sauce|without cheese|mayo|cheese|sauce)\b/))return tr(lang,'Tell me which item you want to customise. I can show its listed choices; extra cheese, removing ingredients and special preparation depend on checkout and kitchen confirmation.','Konsa item customise karna hai? Main listed options bata sakta hoon; extra cheese, sauce ya ingredient remove karna checkout aur kitchen ki confirmation par depend karta hai.','کون سا آئٹم تبدیل کرنا ہے؟ درج آپشنز بتا سکتا ہوں؛ اضافی پنیر، ساس یا اجزاء ہٹانا چیک آؤٹ اور کچن کی تصدیق پر منحصر ہے۔');
  if(!matches.length&&is(/\bwings?\b/)){const ww=menu.filter(p=>categoryMatch(p,'wings')&&eligible(p));return renderSuggestions(ww,lang,tr(lang,'Which wings would you like ingredients for?','Konsay wings ke ingredients chahenge?','کس ونگز کے اجزاء جاننا چاہیں گے؟'));}
  if(is(/\b(fresh|hygiene|quality|safai)\b/))return tr(lang,'Our published food information explains kitchen hygiene and food handling. Please see londonbite.com/terms or speak to the kitchen about a specific item.','Kitchen hygiene aur food information londonbite.com/terms par hai. Specific item ke liye kitchen se confirm karein.','کچن کی صفائی اور کھانے کی معلومات londonbite.com/terms پر ہیں۔ مخصوص آئٹم کے لیے کچن سے تصدیق کریں۔');
  if(matches.length){const selected=matches.filter(x=>x.score===matches[0].score||is(/\b(farq|difference|compare)\b/)).slice(0,2);const details=selected.map(({p})=>productCard(p,lang,size)).filter(Boolean).join('\n\n');if(!details)return fallback(lang);const ingredients=is(/\b(ingredient|ingredients|what is in|what does it contain|what comes with|what s included|what s inside|mein kya.{0,20}hota|mein kya.{0,20}milta|kya kya cheez|kya kya hota|added|customise|customize|extra|remove|vegetarian|vegan|halal|recipe|toppings|filling|made of|banta|andar)\b/);return details+'\n\n'+(ingredients?tr(lang,'The live menu does not confirm the full recipe. I can help with listed options; ask the kitchen for specific ingredients.','Upar menu ki verified details hain. Poori recipe ya extra ingredients public menu mein listed nahi; zarurat ho to kitchen se confirm karein.','لائیو مینو مکمل ترکیب کی تصدیق نہیں کرتا۔ مخصوص اجزاء کچن سے معلوم کریں۔'):(selected.length===1?followItem(lang):follow(lang)));}
  return tr(lang,'Which menu item do you mean? I can share the published description, portions and choices. A full ingredient list or special dietary guarantee must be confirmed by the kitchen.','Konsa item hai? Main us ki listed details, portion aur choices bata doon; poori recipe ya dietary guarantee kitchen se confirm hogi.','کون سا آئٹم ہے؟ میں درج تفصیل، پورشن اور آپشنز بتا سکتا ہوں؛ مکمل ترکیب یا غذائی ضمانت کچن سے تصدیق ہو گی۔');
 }
 if(intent==='menu')return tr(lang,'Browse our live menu and current availability: ','Live menu aur current availability dekhein: ','لائیو مینو اور موجودہ دستیابی دیکھیں: ')+[...new Set(menu.filter(eligible).map(p=>p.category))].join(' · ')+'. '+shop(lang);
 if(intent==='deals'){
  const all=menu.filter(p=>normalize(p.category)==='deals'&&eligible(p)).sort((a,b)=>minPrice(a)-minPrice(b));
  const k=Number(q.match(/more deals page (\d+)/)?.[1]||1),page=all.slice((k-1)*4,k*4);
  return page.length?renderSuggestions(page,lang,tr(lang,`Available deals — ${(k-1)*4+1}–${Math.min(k*4,all.length)} of ${all.length}:`,`Abhi available deals — ${(k-1)*4+1}–${Math.min(k*4,all.length)} / ${all.length}:`,`دستیاب ڈیلز — ${(k-1)*4+1}–${Math.min(k*4,all.length)} / ${all.length}:`),'',all.length>k*4?tr(lang,'Want to see more deals?','Mazeed deals dekhna chahenge?','مزید ڈیلز دیکھنا چاہیں گے؟'):follow(lang)):tr(lang,'No further deals are listed right now.','Abhi aur deals listed nahi hain.','فی الحال مزید ڈیلز درج نہیں ہیں۔');
 }
 if(intent==='availability'){if(matches.length)return matches.slice(0,3).map(({p})=>itemLine(p,lang,size)).filter(Boolean).join('\n')+'\n'+shop(lang);const sold=is(/\b(sold out|khatam|out of stock)\b/),categoryList=knownCategory(q)?menu.filter(p=>categoryMatch(p,q)):menu;if(!categoryList.some(p=>sold?!eligible(p):eligible(p)))return tr(lang,sold?'No fully sold-out items are listed right now. Check individual sizes in the menu.':'No available products are confirmed right now.',sold?'Abhi koi poora item sold out listed nahi; individual sizes menu mein check karein.':'Abhi available products confirm nahi hain.',sold?'فی الحال مکمل طور پر ختم آئٹم درج نہیں؛ انفرادی سائز مینو میں دیکھیں۔':'ابھی دستیاب آئٹمز کی تصدیق نہیں ہے۔')+' '+shop(lang);return tr(lang,sold?'Currently sold out (examples):':'Currently available (examples):',sold?'Abhi khatam (misal):':'Abhi available (misal):',sold?'فی الحال ختم (مثالیں):':'فی الحال دستیاب (مثالیں):')+'\n'+categoryList.filter(p=>sold?!eligible(p):eligible(p)).slice(0,6).map(p=>p.name).join(' · ')+'\n'+shop(lang);}
 if(intent==='product'){
  if(is(/\b(?:500ml drink|500 ml drink)\b/)){const ds=menu.filter(p=>eligible(p)&&normalize(p.category)==='drinks'&&p.variants.some(v=>v.available&&/500\s*ml/i.test(v.label)));return renderSuggestions(ds,lang,tr(lang,'Current 500ml drinks:', 'Abhi 500ml drinks:', 'موجودہ 500 ملی لیٹر ڈرنکس:'));}
  if(is(/\b(?:cold drinks?|soft drinks?|drink sizes|bottle sizes)\b/)){
   const ds=menu.filter(p=>normalize(p.category)==='drinks'&&/cola|sprite|dew/i.test(p.name));return renderSuggestions(ds,lang,tr(lang,'Current soft drink sizes:', 'Abhi soft drinks ke sizes:', 'موجودہ سافٹ ڈرنک کے سائز:'));
  }
  if(is(/\bwings?\b/)&&is(/\bflavou?rs?\b/))return renderSuggestions(menu.filter(p=>eligible(p)&&categoryMatch(p,'wings')),lang,tr(lang,'Available wing flavours:', 'Abhi wings ke flavours:', 'دستیاب ونگز کے فلیورز:'));
  if(is(/\bpizzas?\b/)&&size&&!matches.length&&priceWords.test(q)){
   const list=menu.filter(p=>categoryMatch(p,'pizza')).map(p=>({...p,variants:p.variants.filter(v=>v.available&&normalize(v.label)===size)})).filter(eligible);
   const ranges=[...new Set(list.map(p=>minPrice(p)))].sort((a,b)=>a-b);
   if(ranges.length)return tr(lang,`${size[0].toUpperCase()+size.slice(1)} pizza currently ranges from Rs ${ranges[0]} to Rs ${ranges.at(-1)} depending on flavour. `,`${size} pizza ki price Rs ${ranges[0]} se Rs ${ranges.at(-1)} tak hai, flavour ke hisaab se. `,`${size} پیزا کی قیمت ${ranges[0]} سے ${ranges.at(-1)} روپے تک فلیور کے مطابق ہے۔ `)+tr(lang,'Which flavour would you like?','Konsa flavour chahenge?','کون سا فلیور چاہیں گے؟');
  }
  if(is(/\b(kitne logon|how many people|serves how many|serving size)\b/))return tr(lang,'Serving size depends on appetite and the pizza size. Compare the current sizes in the menu, or ask our team for a group recommendation.','Serving size bhook aur pizza ke size par depend karta hai. Current sizes menu mein dekhein ya group ke liye team se madad lein.','سرونگ بھوک اور پیزا کے سائز پر منحصر ہے۔ موجودہ سائز مینو میں دیکھیں یا ٹیم سے پوچھیں۔')+' '+shop(lang);
  if(is(/\b(alag items|individual items|separate items)\b/)&&is(/\b(deal|deals|combo)\b/))return tr(lang,'Compare the same items individually and in a deal at checkout; a deal is not always cheaper.','Same items alag aur deal mein checkout par compare karein; har deal lazmi sasti nahi hoti.','ایک ہی آئٹمز الگ اور ڈیل میں چیک آؤٹ پر دیکھیں؛ ہر ڈیل لازمی سستی نہیں ہوتی۔')+' '+shop(lang);

  if(matches.length){const best=matches.filter(x=>x.score===matches[0].score||is(/\b(farq|compare|difference)\b/)).slice(0,3).map(x=>x.p);const lines=best.map(p=>itemLine(p,lang,size)).filter(Boolean);return lines.length?best.map(p=>productCard(p,lang,size)).filter(Boolean).join('\n\n')+'\n\n'+(is(/\b(farq|compare|difference|vs)\b/)?tr(lang,'These are the published differences in description, size and price; exact recipes are not listed.','Yeh listed description, size aur price ka farq hai; exact recipes published nahi.','یہ درج تفصیل، سائز اور قیمت کا فرق ہے؛ مکمل ترکیب درج نہیں۔'):follow(lang)):fallback(lang);}
  if(knownCategory(q)){const list=menu.filter(p=>categoryMatch(p,q)&&eligible(p)).map(p=>({...p,variants:p.variants.filter(v=>v.available&&(!size||normalize(v.label).includes(size)))})).filter(eligible).sort((a,b)=>minPrice(a)-minPrice(b)).slice(0,3);return renderSuggestions(list,lang,tr(lang,'I couldn’t identify one exact item. Current available options:','Exact item identify nahi hua. Abhi available options:','مخصوص آئٹم کی شناخت نہیں ہوئی۔ موجودہ دستیاب آپشنز:'));}
  return fallback(lang);
 }
 if(intent==='economical'){
  const wantMeal=is(/\b(meal|khana|food|student|students)\b/);const list=menu.filter(p=>eligible(p)&&(!knownCategory(q)||categoryMatch(p,q))&&(!wantMeal||normalize(p.category)==='deals'||normalize(p.category)==='junior')).map(p=>({...p,variants:p.variants.filter(v=>v.available)})).sort((a,b)=>minPrice(a)-minPrice(b)).slice(0,3).map(p=>({...p,variants:p.variants.filter(v=>v.price===minPrice(p))}));
  return renderSuggestions(list,lang,tr(lang,'Lowest-priced available options:','Sab se kam price ke available options:','کم قیمت دستیاب آپشنز:'));
 }
 if(intent==='group'){
  const list=menu.filter(p=>eligible(p)&&normalize(p.category)==='deals'&&(!/pizza/.test(q)||/pizza/i.test(p.name+' '+p.subtitle))).sort((a,b)=>Number((/do log|two people|2 people/.test(q)?/duo|double/i:/family|feast|squad|large combo/i).test(b.name))-Number((/do log|two people|2 people/.test(q)?/duo|double/i:/family|feast|squad|large combo/i).test(a.name))||minPrice(a)-minPrice(b)).slice(0,3);
  return renderSuggestions(list,lang,tr(lang,'For sharing, take a look at these available deals:','Sharing ke liye yeh available deals dekhein:','مل کر کھانے کے لیے یہ دستیاب ڈیلز دیکھیں:'),tr(lang,'Serving needs depend on appetite and group size.','Serving aap ki bhook aur logon ki tadaad par depend karti hai.','سرونگ بھوک اور افراد کی تعداد پر منحصر ہے۔'));
 }
 if(intent==='budget'){
  const amount=hasBudget(q),budget=is(/\b(?:under|below|less than|se kam)\b/)?amount-1:amount,foodOnly=!is(/\b(drink|drinks|cola|sprite|juice|water|chai|tea|sauce|sauces|fries|chips|sides)\b/)||is(/\b(meal|khana|order|bhook|recommend)\b/),more=is(/\bmore options\b/),pageNumber=more?Math.max(2,Math.min(40,Number(q.match(/more options page (\d+)/)?.[1]||2))):1;
  const groupBudget=is(/\b(family|do logon|do log|two people|2 people|friends|sharing)\b/),multiMeal=is(/\b(?:burger|zinger)\b/)&&is(/\b(?:fries|chips)\b/)&&is(/\b(?:drink|drinks)\b/);const matchingQuery=multiMeal?'deals burger':q;const eligibleList=menu.filter(p=>eligible(p)&&(!/\bperi\b/.test(q)||/\bperi\b/.test(normalize(p.name+' '+p.subtitle)))&&(!knownCategory(matchingQuery)||categoryMatch(p,matchingQuery))&&(!foodOnly||foodCategories.has(normalize(p.category))||/tender.*chips|loaded tenders/i.test(p.name)||(budget<350&&normalize(p.category)==='sides'))).map(p=>({...p,variants:p.variants.filter(v=>v.available&&v.price<=budget)})).filter(eligible).sort((a,b)=>(groupBudget?Number(/duo|double|squad|feast|trio/i.test(b.name))-Number(/duo|double|squad|feast|trio/i.test(a.name)):0)||Number(/deals|junior/i.test(b.category))-Number(/deals|junior/i.test(a.category))||minPrice(a)-minPrice(b));
  const page=eligibleList.slice((pageNumber-1)*6,pageNumber*6);
  if(!page.length)return tr(lang,more?'Those are all I can confirm within your budget right now.':'I couldn’t confirm an available food option within that budget right now.',more?'Is budget mein abhi itne hi options confirm hain.':'Is budget mein abhi koi available food option confirm nahi hua.',more?'اس بجٹ میں ابھی اتنے ہی آپشنز کی تصدیق ہے۔':'اس بجٹ میں فی الحال دستیاب کھانے کی تصدیق نہیں ہوئی۔')+' '+tr(lang,'Would you like to try a different budget?','Kya aap doosra budget try karna chahenge?','کیا آپ کوئی اور بجٹ آزمانا چاہیں گے؟');
  const heading=tr(lang,`Absolutely! Here are ${page.length} of ${eligibleList.length} available options ${budget<amount?'under':'up to'} Rs ${amount}:`,`Bilkul! Rs ${amount} ${budget<amount?'se kam':'tak'} ${eligibleList.length} available options mein se ${page.length} dekhein:`,`ضرور! ${amount} روپے ${budget<amount?'سے کم':'تک'} ${eligibleList.length} دستیاب آپشنز میں سے ${page.length} دیکھیں:`);
  const hasMeal=eligibleList.some(p=>/deals|junior/i.test(p.category));
  let note=tr(lang,foodOnly&&!hasMeal?'These are individual food items, not confirmed complete meal combos. Prices exclude delivery.':'Prices are for each listed option, before delivery.',foodOnly&&!hasMeal?'Yeh individual food items hain, confirmed complete meal combos nahi. Delivery alag hai.':'Har listed option ki price hai, delivery alag.',foodOnly&&!hasMeal?'یہ انفرادی کھانے کی اشیا ہیں، تصدیق شدہ مکمل میل کومبو نہیں۔ ڈیلیوری الگ ہے۔':'ہر درج آپشن کی قیمت ہے، ڈیلیوری الگ۔');
  if(foodOnly&&!hasMeal&&pageNumber===1&&!knownCategory(q)){
   const mains=menu.filter(p=>eligible(p)&&/burgers|wraps|wings bites/i.test(p.category)).map(p=>({...p,variants:p.variants.filter(v=>v.available)})).sort((a,b)=>minPrice(a)-minPrice(b));
   const drinks=menu.filter(p=>eligible(p)&&normalize(p.category)==='drinks'&&/cola|sprite|juice/i.test(p.name)).map(p=>({...p,variants:p.variants.filter(v=>v.available)})).sort((a,b)=>minPrice(a)-minPrice(b));
   const a=mains[0],b=drinks.find(d=>/cola/i.test(d.name))||drinks[0];
   if(a&&b&&minPrice(a)+minPrice(b)<=budget)note+='\n'+tr(lang,'Build your own, not an official deal: ','Apna combo bana lein (official deal nahi): ','اپنا کومبو بنائیں (سرکاری ڈیل نہیں): ')+a.name+' Rs '+minPrice(a)+' + '+b.name+' Rs '+minPrice(b)+' = Rs '+(minPrice(a)+minPrice(b))+'.';
  }
  return renderSuggestions(page,lang,heading,note,eligibleList.length>pageNumber*6?tr(lang,'Want more options, or shall we narrow it to burgers, wings or wraps?','Aur options chahenge, ya burgers, wings ya wraps tak narrow karein?','مزید آپشنز چاہیں گے، یا برگر، ونگز یا ریپ منتخب کریں؟'):follow(lang));
 }
 if(intent==='preferences'){
  const pizzas=is(/\bpizzas?\b/);
  const safe=menu.filter(p=>eligible(p)&&!/(spicy|blaze|heat|masala)/i.test(p.name));
  const list=(pizzas?safe.filter(p=>/malai b[oa]tti|creamy pizza/i.test(p.name)):is(/\bnuggets?\b/)?safe.filter(p=>/nuggets?/i.test(p.name)):is(/\bzingeratha\b/)?safe.filter(p=>/zingeratha/i.test(p.name)):is(/\bzinger\b/)?safe.filter(p=>/^ilford crunch$|mild zinger/i.test(p.name)):is(/\bburger\b/)?safe.filter(p=>/ilford crunch|chelsea classic/i.test(p.name)):safe.filter(p=>/junior bite|ilford crunch|chicken nuggets|zingeratha|chicken tenders|mild zinger/i.test(p.name+' '+p.subtitle))).sort((a,b)=>Number(/junior bite/i.test(b.name))-Number(/junior bite/i.test(a.name))).slice(0,3);
  const note=tr(lang,'If you prefer less chilli, confirm mild preparation with the kitchen before ordering; ingredients and heat can vary.','Kam mirch pasand ho to order se pehle kitchen se mild preparation confirm karein; ingredients aur mirch farq ho sakti hai.','کم مرچ پسند ہو تو آرڈر سے پہلے کچن سے مائلڈ تیاری کی تصدیق کریں؛ اجزاء اور مرچ مختلف ہو سکتے ہیں۔');
  if(!list.length)return tr(lang,'I cannot confirm a suitable available option right now.','Abhi koi suitable available option confirm nahi kar sakta.','فی الحال مناسب دستیاب آپشن کی تصدیق نہیں کر سکتا۔')+' '+note+' '+support(lang);
  return renderSuggestions(list,lang,tr(lang,'You could consider:','Aap yeh options consider kar sakte hain:','آپ یہ آپشنز دیکھ سکتے ہیں:'),note);
 }
 if(intent==='recommend'){
  if(is(/^(?:burgers?|pizzas?|wraps?|wings?|drinks?|fries|chips|sides|chicken|deals?|combos?)$/)){
   const all=menu.filter(p=>eligible(p)&&categoryMatch(p,q)).sort((a,b)=>minPrice(a)-minPrice(b));
   return renderSuggestions(all.slice(0,6),lang,tr(lang,'Here are some available menu options:', 'Yeh available menu options hain:', 'یہ مینو کے دستیاب آپشنز ہیں:'),all.length>6?shop(lang):'');
  }
  if(matches.length&&matches[0].score>=7&&!is(/\b(recommend|suggest|best|konsa|choose|compare|difference|farq)\b/)){const p=matches[0].p;return productCard(p,lang,size)+'\n\n'+followItem(lang);}
  if(is(/\bbeef\b/)&&!menu.some(p=>eligible(p)&&/beef/i.test(p.name+' '+p.subtitle)))return tr(lang,'Our beef burgers are currently sold out. Would you like crispy chicken burgers or another available option instead?','Abhi beef burgers khatam hain. Crispy chicken burgers ya koi aur available option dekhna chahenge?','فی الحال بیف برگر دستیاب نہیں۔ کرسپی چکن برگر یا کوئی اور آپشن دیکھنا چاہیں گے؟');
  if(is(/\b(signature|first time|pehli dafa|cheesy|spicy|crispy|bhook|hungry|halka phulka|light snack|late night|raat ko)\b/)){
   const candidates=shortlist(menu,message).slice(0,4);if(candidates.length)return renderSuggestions(candidates,lang,tr(lang,'You could try these available picks:', 'Aap yeh available options try kar sakte hain:', 'آپ یہ دستیاب آپشنز آزما سکتے ہیں:'));
  }
  const exact=menu.find(p=>[p.name,p.id].map(queryText).includes(q));if(exact)return productCard(exact,lang)+'\n\n'+followItem(lang);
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
 if(!target&&!/\b(drink|tea|chai|sauce|fries|chips|side)\b/.test(q))source=source.filter(p=>foodCategories.has(normalize(p.category))||/tender.*chips|loaded tenders/i.test(p.name));
 if(/\bbeef\b/.test(q))source=source.filter(p=>/beef/i.test(p.name+' '+p.subtitle));
 if(/\bchicken\b/.test(q)&&!target)source=source.filter(p=>/chicken|zinger|wings|tender|nugget|fillet|peri|broast/i.test(p.name+' '+p.subtitle)&&!/beef/i.test(p.name+' '+p.subtitle));
 if(/\bcheesy\b/.test(q)&&/\bpizza\b/.test(q))source=source.filter(p=>/cheese|creamy/i.test(p.name+' '+p.subtitle));
 if(/\bspicy\b/.test(q)&&/\bburger\b/.test(q))source=source.filter(p=>/spicy|heat|blaze|peri/i.test(p.name+' '+p.subtitle));
 if(/\b(signature|pehli dafa|first time|bohat bhook|very hungry)\b/.test(q))source=source.filter(p=>/london mighty|ilford crunch|camden peri|zingeratha|malai botti|combo|deal/i.test(p.name));
 if(/\b(halka phulka|light snack)\b/.test(q))source=source.filter(p=>/nugget|tender|love bites|spring roll|classic fries/i.test(p.name));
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


// User may keep browsing when the free inference quota is exhausted. Only return
// names, prices, variants and descriptions derived from verified stock.
export function groundedRecommendation(menu,message,lang=language(message)){
 const picks=shortlist(menu,message).slice(0,4);
 if(picks.length)return renderSuggestions(picks,lang,tr(lang,'Here are some available options to consider:','Aap yeh available options consider karein:','یہ دستیاب آپشنز دیکھیں:'));
 return tr(lang,'I couldn’t find a matching available item. Would you like me to check another flavour or category?','Is preference ka matching available item nahi mila. Koi aur flavour ya category check karoon?','اس پسند کا دستیاب آئٹم نہیں ملا۔ کوئی اور فلیور یا کیٹیگری دیکھوں؟');
}

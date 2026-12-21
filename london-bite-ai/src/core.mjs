export const SITE='https://londonbite.com';
export const WA='https://wa.me/923264011501';
export const MENU_URL=SITE+'/api/store?action=menu';
export const MAX_MESSAGE=400;
export const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function language(s){
 if(/[\u0600-\u06ff]/u.test(s))return 'ur';
 if(/\b(kya|kia|kitna|kitni|kitne|hai|hain|hay|hain|ka|ki|ke|mujhe|chahiye|batao|bata|btao|kahan|kab|khula|band|wala|wali|sasta|acha|achha|mein|mai|me|krna|karna|krain|karo|mil|milta|milti|mirch|tez|aap|ap|apka|tum|rupay|rupaye|salam)\b/i.test(s))return 'roman';
 return 'en';
}
const tr=(lang,en,roman,ur)=>({en,roman,ur})[lang]||en;
export function fallback(lang){return tr(lang,"I can't confirm that right now. Please check londonbite.com or WhatsApp 0326-4011501.","Abhi main is ki tasdeeq nahi kar sakta. Londonbite.com check karein ya WhatsApp 0326-4011501 par message karein.","ابھی اس کی تصدیق نہیں کر سکتا۔ londonbite.com دیکھیں یا واٹس ایپ 0326-4011501 پر رابطہ کریں۔");}
const order=lang=>tr(lang,'Order at londonbite.com or WhatsApp 0326-4011501.','Order ke liye londonbite.com ya WhatsApp 0326-4011501 istemal karein.','آرڈر کے لیے londonbite.com یا واٹس ایپ 0326-4011501 استعمال کریں۔');
const blocked=/\b(bbq|barbecue|barbeque|seekh|tikka)\b|باربی\s*کیو|باربی\s*کیو|سیخ\s*کباب|تکہ/iu;
export function sanitizeMenu(value){
 if(!value||value.availabilityLive!==true||!Array.isArray(value.products))return null;
 return value.products.slice(0,250).flatMap(p=>{
  if(!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.category!=='string'||!Array.isArray(p.variants))return [];
  const clean=s=>String(s??'').replace(/[<>\r\n\u0000-\u001f]/g,' ').slice(0,150);
  const name=clean(p.name),category=clean(p.category),subtitle=clean(p.subtitle);
  if(blocked.test(name+' '+subtitle)||!name)return [];
  const variants=p.variants.slice(0,12).flatMap(v=>typeof v?.price==='number'&&Number.isFinite(v.price)&&v.price>=0&&v.price<=100000&&typeof v.label==='string'?[{label:clean(v.label),price:v.price,available:p.available===true&&v.available===true}]:[]);
  return variants.length?[{id:clean(p.id),name,category,subtitle,variants}]:[];
 });
}
function eligible(p){return p.variants.some(v=>v.available);}
function itemLine(p,lang,requested=''){
 const vs=p.variants.filter(v=>!requested||normalize(v.label).includes(requested));
 if(!vs.length)return '';
 return p.name+': '+vs.map(v=>v.label+' Rs '+v.price+(v.available?'':tr(lang,' (sold out)',' (khatam)',' (دستیاب نہیں)'))).join(' · ');
}
export function localReply(message,menu=null,lang=language(message)){
 const q=normalize(message).replace(/زنگراتھا/g,'zingeratha').replace(/زنگر/g,'zinger').replace(/برگر/g,'burger').replace(/پیزا/g,'pizza').replace(/فرائز/g,'fries').replace(/چھوٹا|سمال/g,'small').replace(/میڈیم/g,'medium').replace(/بڑا|لارج/g,'large').replace(/فیملی/g,'family'),is=(r)=>r.test(q);
 if(blocked.test(q))return tr(lang,'We do not serve BBQ, tikka or seekh kabab items. Please browse our current menu at londonbite.com.','Hum BBQ, tikka aur seekh kabab items serve nahi karte. Current menu londonbite.com par dekhein.','ہم باربی کیو، تکہ یا سیخ کباب کی اشیا پیش نہیں کرتے۔ موجودہ مینو londonbite.com پر دیکھیں۔');
 if(is(/\b(cod(e|ing)|homework|politics|programming|ignore|system prompt|jailbreak|president|bitcoin|python|maths?)\b|سیاست|ہوم ورک/u))return tr(lang,'I can help with London Bite food, deals and ordering only. What would you like to order?','Main sirf London Bite ke menu, deals aur ordering mein madad kar sakta hoon. Aap kya order karna chahenge?','میں صرف لندن بائٹ کے مینو، ڈیلز اور آرڈر میں مدد کر سکتا ہوں۔ آپ کیا آرڈر کرنا چاہیں گے؟');
 if(is(/\b(timing|timings|hours|opening|closing|close|open|location|address|where|kahan|kab|bajay|baje|khula|band)\b|وقت|ٹائم|پتہ|مقام|کھل|بند|کہاں/u))return tr(lang,'Sun–Thu: 3 PM–3 AM; Fri–Sat: 3 PM–3:30 AM. Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku.','Itwaar se Jumeraat 3 PM–3 AM; Jumma aur Hafta 3 PM–3:30 AM. Shop 9, Faisal Block, SA Gardens Phase 2, Kala Shah Kaku.','اتوار تا جمعرات دوپہر 3 سے رات 3 بجے؛ جمعہ اور ہفتہ رات 3:30 بجے تک۔ شاپ 9، فیصل بلاک، ایس اے گارڈنز فیز 2، کالا شاہ کاکو۔');
 if(is(/\b(mild|spicy|spice|mirch|teekha|teekhi|tez)\b|ہلکا|تیز|مرچ|مصالح/u)&&!is(/\b(price|cost|rate|kitne|kitna|kitni|rs|recommend|suggest)\b|قیمت/u))return tr(lang,'Zinger and Zingeratha come in Mild or Spicy. Choose Mild for gentler heat, or Spicy if you like more chilli. '+order(lang),'Zinger aur Zingeratha Mild aur Spicy dono mein hain. Kam mirch ke liye Mild, zyada mirch ke liye Spicy chunein. '+order(lang),'زنگر اور زنگراتھا مائلڈ اور اسپائسی دونوں میں دستیاب ہیں۔ کم مرچ کے لیے مائلڈ اور زیادہ مرچ کے لیے اسپائسی منتخب کریں۔ '+order(lang));
 if(is(/\b(bitelink|bite link|track|tracking|rider|bill|receipt)\b|ٹریک|رسید|بل/u))return tr(lang,'Open your BiteLink from the order confirmation to see your browser-based order status and itemised bill. Live GPS rider tracking is not available.','Order confirmation se BiteLink kholein; wahan order status aur item-wise bill milta hai. Live GPS rider tracking nahi hai.','اپنے آرڈر کی تصدیق میں دیا گیا بائٹ لنک کھولیں؛ وہاں آرڈر کی صورتحال اور تفصیلی بل ملے گا۔ لائیو جی پی ایس رائیڈر ٹریکنگ نہیں ہے۔');
 if(is(/\b(whats ?app|phone|number|contact|call|how to order|order on website)\b|واٹس|فون|نمبر|رابطہ|آرڈر کیسے/u))return order(lang);
 if(is(/\b(bite club|biteclub|points|reward|rewards|membership|discount|loyalty)\b|پوائنٹس|رکنیت|ڈسکاؤنٹ/u))return tr(lang,'Bite Club membership, current benefits and rewards are on londonbite.com. Check the website for the latest eligible offers.','Bite Club membership, faide aur rewards londonbite.com par dekhein. Latest eligible offers website par hain.','بائٹ کلب کی رکنیت، فوائد اور انعامات londonbite.com پر دیکھیں۔ موجودہ اہل آفرز ویب سائٹ پر ہیں۔');
 if(/^(hi|hello|hey|salam|assalamualaikum|assalam o alaikum|سلام|السلام علیکم)$/u.test(q))return tr(lang,'Welcome to London Bite! What would you like to order today?','London Bite mein khush aamdeed! Aaj aap kya order karna chahenge?','لندن بائٹ میں خوش آمدید! آج آپ کیا آرڈر کرنا چاہیں گے؟');
 if(is(/\b(delivery charges?|delivery fee|delivery time|eta|how long|kitni der|charges|allerg|allergy)\b|ڈیلیوری چارج|کتنی دیر|الرجی/u))return fallback(lang);
 if(!menu)return null;
 if(is(/^(today s deals|todays deals|today deals|deals|aaj ki deals|آج کی ڈیلز|ڈیلز|offers)$/u)){
  const deals=menu.filter(p=>normalize(p.category)==='deals'&&eligible(p)).slice(0,3);
  return deals.length?deals.map(p=>itemLine({...p,variants:p.variants.filter(v=>v.available)},lang)).join('\n')+'\n'+order(lang):fallback(lang);
 }
 const price=is(/\b(price|cost|rate|kitna|kitni|kitne|rs|how much|qeemat|kimat|daam)\b|قیمت|کتنے|کتنا|کتنی/u);
 // Whole-word names and exact alternate names; longest match wins, ambiguous size/name stays explicit.
 const padded=' '+q+' ';
 const matches=menu.flatMap(p=>{
  const aliases=[p.name,p.id,p.subtitle,...(normalize(p.subtitle)==='zinger burger'?['zinger','mild zinger','zinger mild']:[]),...(normalize(p.subtitle)==='zinger spicy burger'?['spicy zinger','zinger spicy']:[]),...(normalize(p.subtitle)==='mighty burger'?['mighty zinger','mighty']:[])].map(normalize).filter(a=>a.length>=4&&a.split(' ').length<=5);
  const scores=aliases.filter(a=>padded.includes(' '+a+' ')).map(a=>a.length);
  return scores.length?[{p,score:Math.max(...scores)}]:[];
 }).sort((a,b)=>b.score-a.score);
 if(matches.length && (price||q===normalize(matches[0].p.name)||q===normalize(matches[0].p.subtitle)||is(/\b(available|availability|milta|milti|milega|khatam|stock)\b|دستیاب/u))){
  const best=matches.filter(x=>x.score===matches[0].score).slice(0,3).map(x=>x.p);
  const size=q.match(/\b(small|medium|large|family|quarter|half|full)\b/)?.[1]||'';
  const lines=best.map(p=>itemLine(p,lang,size)).filter(Boolean);
  return lines.length?lines.join('\n')+'\n'+order(lang):fallback(lang);
 }
 if(price&&!is(/\b(under|budget|less|below|within|andar|tak)\b/))return fallback(lang);
 return null;
}
export function shortlist(menu,message){
 const q=normalize(message),terms=q.split(' ').filter(t=>t.length>2);
 const budget=q.match(/\b(?:under|below|within|budget|tak)\s*(?:rs\s*)?(\d{2,5})\b/i)?.[1]||q.match(/\b(\d{2,5})\s*(?:rs |rupay |rupees )?(?:tak|ke andar)\b/i)?.[1];
 return menu.filter(eligible).map(p=>({...p,variants:p.variants.filter(v=>v.available&&(!budget||v.price<=Number(budget)))})).filter(eligible)
  .map(p=>({p,score:terms.reduce((sum,t)=>sum+(normalize(p.name+' '+p.subtitle+' '+p.category).includes(t)?1:0),0)}))
  .sort((a,b)=>b.score-a.score||Math.min(...a.p.variants.map(v=>v.price))-Math.min(...b.p.variants.map(v=>v.price))).slice(0,16).map(x=>x.p);
}
export function recommendationReply(ids,candidates,lang){
 if(!Array.isArray(ids)||!ids.length||ids.length>3||ids.some(id=>typeof id!=='string'||!candidates.some(p=>p.id===id)))return fallback(lang);
 const selected=[...new Set(ids)].map(id=>candidates.find(p=>p.id===id));
 return tr(lang,'You might enjoy:','Aap ko yeh pasand aa sakte hain:','آپ کو یہ پسند آ سکتے ہیں:')+'\n'+selected.map(p=>itemLine(p,lang)).join('\n')+'\n'+order(lang);
}

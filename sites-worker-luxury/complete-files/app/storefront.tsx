'use client';
import {decemberRewardsPath} from '@/lib/december-rewards';
import {localPages} from '@/lib/local-pages';
import './drinks.css';
import './custom-deal.css';
import {ALLERGENS, ALLERGY_NOTICE, CLUB_SAVING} from '@/lib/club-terms';
import {customDealError} from '@/lib/deal-policy';
import {fridayDealId,fridayDealEnd} from '@/lib/friday-deal';
import {useEffect,useRef,useState,useId,lazy,Suspense,createContext,useContext} from 'react';
import {ShoppingBag,UserRound,ArrowUpRight,ArrowRight,Menu as MenuIcon,X,Plus,Minus,Search,MapPin,Clock,Phone,ChevronDown,Check,Ticket,Download,LogOut,Settings2,Heart,Truck,Store,ShieldCheck,ExternalLink,CreditCard} from 'lucide-react';
import seed from '@/lib/catalog.json';
import {decemberAdditions,withPizzaParathaPhoto} from '@/lib/december-menu';
import {drinks} from '@/lib/drinks';
import {defaultSettings,type Settings} from '@/lib/defaults';
import {calculate,hasPrebuiltDeal,isActive,Product,CartItem} from '@/lib/pricing';
const Admin=lazy(()=>import('./management'));
const money=(v:number)=>'Rs '+new Intl.NumberFormat('en-PK',{maximumFractionDigits:2}).format(v/100);
import {api} from '@/lib/client';
import OrderContact from './order-contact';
import DeliveryAddressFields from './delivery-address-fields';
import {deliveryAddress,pakistanMobile} from '@/lib/delivery-address';
import {readSaved,saveLocal,removeLocal} from '@/lib/browser-storage';
import './storefront-improvements.css';
import {acceptingWebsiteTime,extendedDeliveryEta,isExtendedDeliveryArea} from '@/lib/delivery-areas';
import StorefrontHero from './storefront-hero';
import FestiveBanner from './FestiveBanner';
import {businessHours,businessLocality,businessName,businessPhone,footerAddress} from '@/lib/business';
import InstallApp from './install-app';
import StorefrontReviewsLink from './storefront-reviews-link';
import { CartMotion, MenuQuantity, sendToBag } from './cart-motion';
import LuxuryMotion from './luxury-motion';
import LuxuryClub from './luxury-club';
import {RewardProgress, LocationOptions, SlidingCategoryIndicator} from './luxury-ordering';
import './luxury-experience.css';
import './luxury-refinement.css';
import MenuImage,{preloadMenuImages} from './menu-image';
import RevealOnScroll from './reveal-on-scroll';
import {menuSections} from '@/lib/menu-sections';
import {availableMealOffers,hasMealMain,mealOfferPrice,regularCartSuggestions} from '@/lib/meal-addons';
import OrderTiming from './order-timing';
import MemberPortal from './member-portal';
import {copyText,orderMessage,phoneLink,whatsappLink} from '@/lib/contact';
const FeedbackContext=createContext('');
type OrderingSummary=Pick<Settings,'open'|'orderingEnabled'|'busy'|'eta'|'hours'>&{bookingEnabled:boolean};
const categories=['All','Burgers','Pizza','Wraps','Chicken','Wings & Bites','Sides','Pasta & Sauces','Junior','Deals','Drinks'];
const excludedShowcaseItems=new Set(['tikka-botti','malai-botti','seekh-kabab']);
function publicMenuProduct(product:Product){return !excludedShowcaseItems.has(product.id)&&! /\b(?:bbq|barbecue|barbeque)\b/i.test(product.name+' '+product.subtitle);}

function Modal({children,title,close,wide=false,drawer=false,className=''}:{children:React.ReactNode;title:string;close:()=>void;wide?:boolean;drawer?:boolean;className?:string}){
 const message=useContext(FeedbackContext);const titleId=useId();const ref=useRef<HTMLDialogElement>(null);const start=useRef<number|null>(null);
 const sheet=drawer||className.includes('product-sheet')||className.includes('luxury-sheet');
 useEffect(()=>{const d=ref.current;d?.showModal();return()=>d?.close();},[]);
 return <dialog ref={ref} aria-labelledby={titleId} data-native-scroll className={'modal '+(wide?'wide':'')+(drawer?' bag-drawer':'')+' '+className} onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close();}}>
  {sheet&&<div className="luxury-drag-handle" aria-hidden="true" onPointerDown={e=>{if(e.pointerType==='touch'){start.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId);}}} onPointerUp={e=>{if(start.current!==null&&e.clientY-start.current>60)close();start.current=null;}} onPointerCancel={()=>{start.current=null;}}/>}
  <div className="modal-head"><h2 id={titleId}>{title}</h2><button className="icon-btn" aria-label="Close" onClick={close}><X/></button></div>{message&&<div className="modal-feedback" role="alert">{message}</div>}{children}
 </dialog>;
}
export default function Storefront({menuOnly=false,initialCategory='All',categoryDescription,children}:{menuOnly?:boolean;initialCategory?:string;categoryDescription?:string;children?:React.ReactNode}={}){
 const [availabilityLive,setAvailabilityLive]=useState(false);
 const [ordering,setOrdering]=useState<OrderingSummary|null>(null);
 const [managementProducts,setManagementProducts]=useState<Product[]>([]);
 const [catalog,setCatalog]=useState<Product[]>([...(seed as Product[]),...decemberAdditions,...drinks]),[settings,setSettings]=useState<any>(defaultSettings),[member,setMember]=useState<any>(null),[balance,setBalance]=useState(0),[owner,setOwner]=useState(false),[setup,setSetup]=useState(false),[posts,setPosts]=useState<any[]>([]),[loaded,setLoaded]=useState(false),[refreshing,setRefreshing]=useState(false),[error,setError]=useState('');
 const [cart,setCart]=useState<CartItem[]>([]),[ready,setReady]=useState(false),[category,setCategory]=useState(initialCategory),[query,setQuery]=useState(''),[mode,setMode]=useState('delivery'),[zone,setZone]=useState(''),[selected,setSelected]=useState<Product|null>(null),[variant,setVariant]=useState(0),[choices,setChoices]=useState<Record<string,string>>({}),[quantity,setQuantity]=useState(1),[note,setNote]=useState('');
 useEffect(()=>{
  if(!catalog.some(p=>p.id===fridayDealId))return;
  const expire=()=>{setCatalog(current=>current.filter(p=>p.id!==fridayDealId));setQuote(null);};
  const remaining=fridayDealEnd-Date.now();
  if(remaining<=0){expire();return;}
  const timer=window.setTimeout(expire,remaining);return()=>window.clearTimeout(timer);
 },[catalog]);
 const selectedLive=selected&&catalog.find(p=>p.id===selected.id);
 const selectedAvailable=!!selectedLive&&selectedLive.available!==false&&selectedLive.variants[variant]?.available!==false&&!!selectedLive.variants[variant];
 const [panel,setPanel]=useState(''),[authTab,setAuthTab]=useState('login'),[busy,setBusy]=useState(false),[flash,setFlash]=useState(''),[orders,setOrders]=useState<any[]>([]),[lastOrder,setLastOrder]=useState<any>(null),[tracking,setTracking]=useState<any>(null),[trackingChecked,setTrackingChecked]=useState(0),[recentOrders,setRecentOrders]=useState<any[]>([]),[guest,setGuest]=useState(false);
 const [quote,setQuote]=useState<any>(null),[checkout,setCheckout]=useState<any>({name:'',phone:'',address:'',addressDetails:{block:'',street:'',house:'',landmark:''},location:'',note:'',payment:'Cash on Delivery / Collection',paymentProvider:'Bank Alfalah',paymentReference:'',scheduleMode:'asap',scheduledFor:''}),[requestKey,setRequestKey]=useState(''),[agreed,setAgreed]=useState(false);
 const checkoutScroll=useRef<HTMLDivElement>(null),refreshVersion=useRef(0);
 useEffect(()=>{if(panel==='checkout'&&checkoutScroll.current)checkoutScroll.current.scrollTop=0;},[panel,Boolean(quote)]);
 const [locating,setLocating]=useState(false);
 const [receipt,setReceipt]=useState(''),[receiptFile,setReceiptFile]=useState<File|null>(null),[uploading,setUploading]=useState(false);
 const [joinAfterOrder,setJoinAfterOrder]=useState(false);
 const [joinPassword,setJoinPassword]=useState('');
 const [joinError,setJoinError]=useState('');
 const [extrasOffset,setExtrasOffset]=useState(0);
 const [rewardId,setRewardId]=useState('');
 const [customDealSelected,setCustomDeal]=useState(false);
 const bagHasDeal=hasPrebuiltDeal(cart,catalog);
 const customDeal=customDealSelected&&!bagHasDeal;
 const customSubtotal=cart.reduce((n,c)=>n+Math.round((catalog.find(p=>p.id===c.productId)?.variants[c.variant]?.price||0)*100)*c.quantity,0);
 const dealError=customDeal?customDealError(customSubtotal):'';
 function selectDeal(enabled:boolean){if(enabled&&bagHasDeal)return;setCustomDeal(enabled);setQuote(null);if(enabled)setRewardId('');}
 useEffect(()=>{if(bagHasDeal&&customDealSelected){setCustomDeal(false);setQuote(null);}},[bagHasDeal,customDealSelected]);
 useEffect(()=>{if(ready)saveLocal('lb-custom-deal',JSON.stringify(customDeal));},[customDeal,ready]);
 const [favorites,setFavorites]=useState<string[]>([]),[onlyFavorites,setOnlyFavorites]=useState(false),[mobileNav,setMobileNav]=useState(false);
 useEffect(()=>{if(!ready)return;let live=true;const refs=recentOrders.length?recentOrders:lastOrder?[{id:lastOrder.id,token:lastOrder.token}]:[];if(!refs.length)return;api('checkOrderRefs',{refs:refs.slice(0,20)}).then(d=>{if(!live)return;setRecentOrders(d.refs);saveLocal('lb-order-refs',JSON.stringify(d.refs));if(lastOrder&&!d.refs.some((r:any)=>r.id===lastOrder.id)){setLastOrder(null);removeLocal('lb-last-order');}}).catch(()=>{});return()=>{live=false;};},[ready]);
 useEffect(()=>{const u=new URL(location.href);if(u.searchParams.has('management'))setPanel('admin');if(u.searchParams.has('announcements'))location.replace('/announcements');},[]);
 useEffect(()=>{if(!loaded)return;const u=new URL(location.href);if(u.searchParams.has('portal'))setPanel(member?'account':'auth');},[loaded,member?.id]);
 useEffect(()=>{if(!member)return;const t=setInterval(()=>{if(!document.hidden&&(panel==='account'||panel==='checkout'))void refresh();},15000);return()=>clearInterval(t);},[member?.id,panel]);
 async function refresh(){const version=++refreshVersion.current;setRefreshing(true);try{const d=await api('store');if(version!==refreshVersion.current)return;setCatalog(withPizzaParathaPhoto(d.products));setAvailabilityLive(d.availabilityLive);setOrdering(d.ordering);if(d.managementProducts)setManagementProducts(d.managementProducts);setSettings(d.settings);setMember(d.member);setBalance(d.points);setOwner(d.admin);setSetup(d.setupAvailable);setPosts(d.posts);setError('');setLoaded(true);return d;}catch(e:any){if(version===refreshVersion.current){setError(e.message);setLoaded(false);setOrdering(null);}}finally{if(version===refreshVersion.current)setRefreshing(false);}}
 useEffect(()=>{refresh();try{setCustomDeal(new URLSearchParams(location.search).get('deal')==='1'||readSaved<boolean>('lb-custom-deal',false)===true);const savedCart=readSaved<any>('lb-cart',[]);setCart(Array.isArray(savedCart)?savedCart.filter((x:any)=>x&&typeof x.productId==='string'&&Number.isInteger(x.quantity)&&x.quantity>0&&x.quantity<=30&&Number.isInteger(x.variant)&&x.variant>=0):[]);const savedFavorites=readSaved<any>('lb-favorites',[]);setFavorites(Array.isArray(savedFavorites)?savedFavorites.filter((x:any)=>typeof x==='string'):[]);setZone(localStorage.getItem('lb-zone')||'');const l=readSaved<any>('lb-last-order',null);if(l?.id&&l?.token)setLastOrder(l);const refs=readSaved<any>('lb-order-refs',[]);setRecentOrders(Array.isArray(refs)?refs.filter((x:any)=>x?.id&&x?.token):[]); }catch{}setReady(true);const u=new URL(location.href);if(menuOnly&&u.searchParams.has('q'))setQuery(u.searchParams.get('q')!.slice(0,120));if(location.hash==='#deals'){if(!menuOnly){location.replace('/menu#deals');return;}setCategory('Deals');document.getElementById('menu')?.scrollIntoView();}if(u.searchParams.get('order')&&u.searchParams.get('key')){loadTrack(u.searchParams.get('order')!,u.searchParams.get('key')!);}},[]);
 useEffect(()=>{
  if(!loaded||panel==='admin')return;
  let active=true,checking=false;
  async function update(){
   if(document.hidden||checking)return;
   checking=true;
   try{const data=await api('menu');if(active){setCatalog(withPizzaParathaPhoto(data.products));setAvailabilityLive(data.availabilityLive);const live=data.ordering as OrderingSummary;
    setOrdering(live);
    const {orderingEnabled,busy,eta,hours}=live;
    setSettings((previous:Settings)=>({...previous,orderingEnabled,busy,eta,hours}));}}
   catch{if(active){setAvailabilityLive(false);setOrdering(null);}}
   finally{checking=false;}
  }
  const timer=window.setInterval(update,15000);
  document.addEventListener('visibilitychange',update);
  return()=>{active=false;window.clearInterval(timer);document.removeEventListener('visibilitychange',update);};
 },[loaded,panel==='admin']);
 useEffect(()=>{if(ready){saveLocal('lb-cart',JSON.stringify(cart));saveLocal('lb-zone',zone);saveLocal('lb-favorites',JSON.stringify(favorites));}},[cart,ready,zone,favorites]);
 useEffect(()=>{if(!flash)return;const t=setTimeout(()=>setFlash(''),3500);return()=>clearTimeout(t);},[flash]);
 const active=isActive(member),selectedZone=settings.zones.find((z:any)=>z.name===zone),count=cart.reduce((s,c)=>s+c.quantity,0);let estimate:any=null,foodEstimate:any=null,cartError='';try{foodEstimate=calculate(cart,catalog,active,null,'pickup',settings,null,customDeal);estimate=calculate(cart,catalog,active,selectedZone,mode,settings,null,customDeal);}catch(e:any){if(cart.length)cartError=e.message;}
 const filtered=catalog.filter(p=>publicMenuProduct(p)&&(category==='All'||p.category===category)&&(!onlyFavorites||favorites.includes(p.id))&&`${p.name} ${p.subtitle} ${p.category} ${(p.choices||[]).flatMap(c=>c.options).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
 const freeDeliveryGoal=mode==='delivery'&&selectedZone?.freeAt>0?Math.round(selectedZone.freeAt*100):0;
 const freeDeliveryRemaining=freeDeliveryGoal&&foodEstimate?Math.max(0,freeDeliveryGoal-foodEstimate.food):0;
 const recentDelivery=lastOrder?.data?.mode==='delivery'&&lastOrder.data.addressDetails&&settings.zones.some((area:any)=>area.name===lastOrder.data.zone)?lastOrder.data:null;
 const [withinHours,setWithinHours]=useState(true);
 useEffect(()=>{
  const update=()=>setWithinHours(acceptingWebsiteTime(Date.now()));
  update();
  const timer=window.setInterval(update,1000);
  document.addEventListener('visibilitychange',update);
  return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',update);};
 },[]);
 const acceptingOrders=!!(ordering?.open&&ordering.orderingEnabled&&withinHours);
 const canBook=mode==='delivery'&&!!ordering?.bookingEnabled;
 const scheduleMode=acceptingOrders?checkout.scheduleMode:'later';
 const serviceStatus=!withinHours?'Kitchen Closed':ordering
  ? !ordering.open||!ordering.orderingEnabled
   ? 'Online orders paused'
   : ordering.busy?'Kitchen is busy':'Accepting orders'
  : loaded||error?'Online status unavailable':'Checking ordering status';
 // Curate real, photographed and available dishes for the home page only.
 const featured=['kebab-crust','zingeratha','loaded-fries','london-peri-wings','cheese-crust','crown-crust-pizza','mayfair-beef','soho-melt']
  .map(id=>catalog.find(p=>p.id===id))
  .filter((p):p is Product=>!!p&&publicMenuProduct(p)&&p.available!==false&&p.variants.some(v=>v.available!==false)&&!!p.image&&p.image!='/assets/london-bite-logo.webp')
  .slice(0,4);
 const [pendingMeal, setPendingMeal] = useState<CartItem[]>([]);
 const pendingMealTotal = pendingMeal.reduce((total, item) => {
  const option = catalog.find(product => product.id === item.productId)?.variants[item.variant];
  return total + (option ? (mealOfferPrice(item.productId, option) ?? option.price) * item.quantity : 0);
 }, 0);

 function sameBagLine(line: CartItem, item: CartItem) {
  return line.productId === item.productId && line.variant === item.variant &&
    !!line.mealOffer === !!item.mealOffer &&
    JSON.stringify(line.choices || {}) === JSON.stringify(item.choices || {}) &&
    (line.note || '') === (item.note || '');
 }
 function adjustBagLine(lines: CartItem[], item: CartItem, delta: number) {
  const index = lines.findIndex(line => sameBagLine(line, item));
  if (index < 0) return delta > 0 ? [...lines, {...item, quantity: Math.min(30, delta)}] : lines;
  return lines.map((line, i) => i === index ? {...line, quantity: Math.min(30, line.quantity + delta)} : line)
    .filter(line => line.quantity > 0);
 }
 function adjustExtra(item: CartItem, delta: number, pending: boolean) {
  if (pending) {
   setPendingMeal(lines => adjustBagLine(lines, item, delta));
   return;
  }
  setQuote(null);
  setCart(lines => adjustBagLine(lines, item, delta));
 }
 function extraStepper(item: CartItem, label: string, pending: boolean) {
  const qty = (pending ? pendingMeal : cart).find(line => sameBagLine(line, item))?.quantity ?? 0;
  return <div className="extra-stepper" role="group" aria-label={label}>
   <button type="button" aria-label={`Remove one ${label}`} disabled={!qty || busy}
    onClick={() => adjustExtra(item, -1, pending)}><Minus size={14} aria-hidden="true"/></button>
   <output aria-label={`${label} quantity`}>{qty}</output>
   <button type="button" aria-label={`Add one ${label}`} disabled={qty >= 30 || busy}
    onClick={() => adjustExtra(item, 1, pending)}><Plus size={14} aria-hidden="true"/></button>
  </div>;
 }
 function openProduct(p:Product){setPendingMeal([]);setSelected(p);setVariant(Math.max(0,p.variants.findIndex(v=>v.available!==false)));setChoices(Object.fromEntries((p.choices||[]).map(c=>[c.label,c.options[0]])));setQuantity(1);setNote('');}
 const linkedItemOpened = useRef(false);
 useEffect(()=>{
  if (!loaded || !menuOnly || linkedItemOpened.current) return;
  const id = new URLSearchParams(location.search).get('item');
  if (!id) return;
  const product = catalog.find(entry => entry.id === id);
  if (!product || !product.variants.length) return;
  linkedItemOpened.current = true;
  openProduct(product);
 },[catalog, loaded, menuOnly]);

 function addToBag(item:CartItem){
  setQuote(null);
  setCart(current => adjustBagLine(current, item, item.quantity));
  setFlash('Added to your bag');
 }
 function renderMealOffer(pending = false) {
  const context = pending && selectedLive && selectedAvailable
    ? [{productId: selectedLive.id, variant, quantity, choices}] : pending ? [] : cart;
  const suggestions = customDeal ? [] : availableMealOffers(catalog, context);
  if (!suggestions.length) return null;
  return <section className="meal-addons luxury-pairings" aria-label="Make it a meal offer">
   <h3>Make it a meal</h3>
   <p className="meal-offer-note">Special prices with a main.</p>
   <ul className="pairing-rail" data-native-scroll tabIndex={0} aria-label="Scroll through meal offers">{suggestions.map(({product, variant, price}) => {
    const option = product.variants[variant];
    const choice = product.choices?.[0];
    const choices = choice ? choice.options : ['Add'];
    return <li className="pairing-card" key={product.id}>
     <MenuImage key={product.image} className="pairing-image" src={product.image} alt="" width={96} height={96} sizes="96px"/>
     <div className="pairing-copy"><strong>{product.name}</strong><span className="pairing-variant">{option.label}</span><span className="pairing-price"><del>{money(option.price * 100)}</del><b>{money(price * 100)}</b></span></div>
     <div className="meal-offer-buttons">{choices.map(label => {
      const item = {productId: product.id, variant, quantity: 1, mealOffer: true, choices: choice ? {[choice.label]: label} : {}};
      return <div key={label}>{choice && <span>{label}</span>}{extraStepper(item, choice ? label : product.name, pending)}</div>;
     })}</div>
    </li>;
   })}</ul>
   {!pending && foodEstimate && <p className="meal-addons-total" aria-live="polite">Estimated food total <strong>{money(foodEstimate.food)}</strong></p>}
  </section>;
 }
 function renderCartSuggestions() {
  const options = regularCartSuggestions(catalog, cart);
  if (!options.length) return null;
  const offset = extrasOffset % options.length;
  const suggestions = [...options.slice(offset), ...options.slice(0, offset)].slice(0, 5);
  return <section className="meal-addons cart-suggestions luxury-pairings" aria-label="Recommended extras">
   <div className="pairing-heading"><h3>Goes well with your order</h3>{options.length>5&&<button type="button" className="text-link" onClick={()=>setExtrasOffset(value=>value+5)}>More extras</button>}</div>
   <p className="meal-offer-note">Swipe to browse, tap + to add.</p>
   <ul className="pairing-rail" data-native-scroll tabIndex={0} aria-label="Scroll through recommended extras">{suggestions.map(({product, variant}) => {
    const option = product.variants[variant];
    return <li className="pairing-card" key={product.id}>
     <MenuImage key={product.image} className="pairing-image" src={product.image} alt="" width={96} height={96} sizes="96px"/>
     <div className="pairing-copy"><strong>{product.name}</strong><span className="pairing-variant">{option.label}</span><span className="pairing-price">{money(option.price * 100)}</span></div>
     <div className="pairing-stepper">{extraStepper({productId:product.id,variant,quantity:1,choices:{}}, product.name, false)}</div>
    </li>;
   })}</ul>
  </section>;
 }
 function add(event:React.MouseEvent<HTMLButtonElement>){
  if(!selected||!selectedAvailable)return;
  sendToBag(event.currentTarget,selected.image);
  setQuote(null);
  const main = {productId:selected.id,variant,quantity,choices,note};
  setCart(current => pendingMeal.reduce((lines, item) => adjustBagLine(lines, item, item.quantity),
   adjustBagLine(current, main, quantity)));
  setPendingMeal([]);
  setFlash('Added to your bag');
  setSelected(null);
 }
 function changeQty(index:number,n:number){setQuote(null);setCart(c=>c.map((x,i)=>i===index?{...x,quantity:Math.min(30,x.quantity+n)}:x).filter(x=>x.quantity>0));}
 function useDeliveryLocation(){
  if(!navigator.geolocation){setFlash('Location is unavailable. You can paste a Google Maps link.');return;}
  setLocating(true);
  navigator.geolocation.getCurrentPosition(({coords})=>{
   const location='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(`${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}`);
   setCheckout((details:any)=>({...details,location}));
   setLocating(false);
   setFlash('Delivery pin added. Check your street and house details below.');
  },()=>{setLocating(false);setFlash('Could not get your location. You can paste a Google Maps link.');},{timeout:9000,maximumAge:60000});
 }
 function applyRecentDelivery(){
  if(!recentDelivery)return;
  setZone(recentDelivery.zone);
  setQuote(null);
  setCheckout((details:any)=>({...details,address:recentDelivery.address,addressDetails:recentDelivery.addressDetails,location:recentDelivery.location||''}));
  setFlash('Last delivery address added');
 }
 function openAccount(){setGuest(false);setPanel(member?'account':'auth');}
 function openClub(){setAuthTab('join');openAccount();}
 const actionLock=useRef(false);
 async function act(fn:()=>Promise<void>){if(actionLock.current)return;actionLock.current=true;setFlash('');setBusy(true);try{await fn();}catch(e:any){setFlash(e.message);}finally{actionLock.current=false;setBusy(false);}}
 async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));act(async()=>{await api(authTab==='join'?'register':'login',d);const s=await api('session');if(!s.member)throw Error('Sign-in was not saved in this browser. Enable cookies or open London Bite in your main browser, then try again. You can still order as a guest.');++refreshVersion.current;setMember(s.member);setCheckout((c:any)=>({...c,name:s.member.name,phone:s.member.phone,address:s.member.address||c.address}));setQuote(null);setPanel(guest?'checkout':'account');void refresh();});}
 async function beginCheckout(selectedReward:any=''){if(busy)return;if(!cart.length&&!rewardId&&!selectedReward)return;if(!loaded){setFlash('Please reconnect before placing an order.');return;}if(!acceptingOrders&&!canBook){setFlash('Kitchen closed for immediate orders.');return;}setQuote(null);setAgreed(false);setJoinAfterOrder(false);setJoinPassword('');setJoinError('');setExtrasOffset(Math.floor(Math.random()*20));setReceipt('');setReceiptFile(null);setRequestKey(crypto.randomUUID()+crypto.randomUUID());setCheckout((c:any)=>({...c,name:member?.name||c.name,phone:member?.phone||c.phone,address:member?.address||c.address,payment:settings.paymentMethods[0],paymentProvider:settings.onlineAccounts.find((a:any)=>a.enabled)?.provider||''}));setGuest(!member);setPanel('checkout');}
 async function review(e:React.FormEvent){e.preventDefault();act(async()=>{if(checkout.name.trim().length<2)throw Error('Enter your full name.');const number=pakistanMobile(checkout.phone);const destination=mode==='delivery'?deliveryAddress(checkout.addressDetails,checkout.address,zone):{address:'',addressDetails:null};setCheckout((c:any)=>({...c,phone:number,address:destination.address}));const r=await api('quote',{cart,customDeal,mode,zone,rewardId,address:destination.address,...(mode==='delivery'?{addressDetails:destination.addressDetails}:{}),scheduleMode,scheduledFor:checkout.scheduledFor});setQuote(r.quote);setAgreed(false);});}
 async function uploadReceipt(file:File|undefined){if(!file)return;setUploading(true);setReceipt('');try{if(file.size>5*1024*1024)throw Error('Screenshot must be smaller than 5 MB.');const data=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(file);});const r=await api('uploadReceipt',{data});setReceipt(r.key);setReceiptFile(file);setFlash('Screenshot uploaded. Payment still needs staff verification.');}catch(e:any){setFlash(e.message);}finally{setUploading(false);}}
 async function place(){
  await act(async()=>{
   if(!agreed||!quote)throw Error('Review the bill and accept the order conditions.');
   let r;
   try {
    r=await api('order',{cart,customDeal,mode,zone,...checkout,scheduleMode,requestKey,receipt,rewardId,expectedTotal:quote.total});
   } catch(error){
    if(error instanceof Error&&error.message.startsWith('Your bill changed.')){
     setQuote(null);setAgreed(false);
    }
    throw error;
   }
   const o=r.order;
   const refs=[{id:o.id,token:o.token},...recentOrders.filter(x=>x.id!==o.id)].slice(0,20);
   setLastOrder(o);setRecentOrders(refs);
   // Keep the saved reference across reloads and app switches.
   saveLocal('lb-last-order',JSON.stringify(o));
   saveLocal('lb-order-refs',JSON.stringify(refs));
   saveLocal('lb-cart','[]');
   saveLocal('lb-custom-deal','false');
   setCart([]);setCustomDeal(false);setRewardId('');setQuote(null);setPanel('success');

   if(joinAfterOrder&&!member){
    try{await api('register',{name:checkout.name,phone:checkout.phone,password:joinPassword,acceptTerms:true});setJoinAfterOrder(false);setFlash('Bite Club is ready. Your next eligible order gets 10% off.');}
    catch(error){setJoinError(error instanceof Error?error.message:'Please try joining again.');}
    finally{setJoinPassword('');}
   }

  });
 }
 async function loadOrders(){if(!member){setOrders([]);setPanel('orders');return;}act(async()=>{const d=await api('orders');setOrders(d.orders);setPanel('orders');});}
 async function loadTrack(id:string,token:string){try{const d=await fetch(`/api/store?action=track&id=${encodeURIComponent(id)}&token=${encodeURIComponent(token)}`,{cache:'no-store'}).then(r=>r.json()) as any;if(d.error)throw Error(d.error);setTracking({...d.order,id:d.order.id||id,token,serverNow:d.serverNow});setTrackingChecked(Date.now());setPanel('track');}catch(e:any){setFlash(e.message);}}
 useEffect(()=>{if(panel!=='track'||!tracking?.token)return;let live=true,checking=false;const update=async()=>{if(document.hidden||checking)return;checking=true;try{const r=await fetch(`/api/store?action=track&id=${encodeURIComponent(tracking.id)}&token=${encodeURIComponent(tracking.token)}`,{cache:'no-store'});if(!r.ok)throw Error();const d:any=await r.json();if(live){setTracking((old:any)=>({...d.order,token:old.token,serverNow:d.serverNow}));setTrackingChecked(Date.now());}}catch{if(live)setTracking((old:any)=>({...old,syncAvailable:false}));}finally{checking=false;}};const timer=setInterval(update,5000);window.addEventListener('focus',update);document.addEventListener('visibilitychange',update);return()=>{live=false;clearInterval(timer);window.removeEventListener('focus',update);document.removeEventListener('visibilitychange',update);};},[panel,tracking?.id,tracking?.token]);
async function downloadCard(){if(!member)return;act(async()=>{
 const QRCode=(await import('qrcode')).default,canvas=document.createElement('canvas');canvas.width=1440;canvas.height=880;const c=canvas.getContext('2d')!;
 const bg=c.createLinearGradient(0,0,1440,880);bg.addColorStop(0,'#082b26');bg.addColorStop(1,'#1c5042');c.fillStyle=bg;c.fillRect(0,0,1440,880);c.strokeStyle='#c5a46a';c.lineWidth=2;c.strokeRect(32,32,1376,816);c.strokeRect(46,46,1348,788);
 c.save();c.globalAlpha=.12;c.strokeStyle='#e8cd91';for(let i=0;i<17;i++){const x=i*96,h=90+(i%4)*30;c.strokeRect(x,880-h,75,h);}c.beginPath();c.arc(1140,330,200,0,Math.PI*2);c.stroke();for(let i=0;i<24;i++){const a=i*Math.PI/12;c.moveTo(1140,330);c.lineTo(1140+Math.cos(a)*200,330+Math.sin(a)*200);}c.stroke();c.restore();
 const logo=new Image();logo.src='/assets/london-bite-logo.webp';await new Promise((resolve,reject)=>{logo.onload=resolve;logo.onerror=reject;});c.drawImage(logo,85,75,205,171);
 c.fillStyle='#d4b97c';c.font='19px sans-serif';c.fillText('THE LONDON COLLECTION',960,115);c.fillText('MEMBERS’ EDITION • EST. 2026',960,145);
 c.font='110px Georgia';c.fillText('BITE CLUB',85,390);c.font='italic 27px Georgia';c.fillText('Every Bite, a London Story.',90,440);
 c.fillStyle='#fff7e7';c.font='43px Georgia';c.fillText(member.name.slice(0,32),90,560);c.font='24px monospace';c.fillText(member.id,90,610);
 c.fillStyle='#d4b97c';c.font='23px sans-serif';c.fillText(active?'ACTIVE UNTIL '+new Date(member.expires).toLocaleDateString('en-GB'):'BENEFITS PENDING / INACTIVE',90,670);c.fillText('10% off eligible food orders · Rs 1,000+',90,727);c.font='18px sans-serif';c.fillText('Delivery excluded. Terms apply. Scan QR for live validity.',90,770);
 const qr=await QRCode.toDataURL(location.origin+'/verify?id='+encodeURIComponent(member.id),{width:235,margin:4,errorCorrectionLevel:'M',color:{dark:'#123f35',light:'#fff8ea'}});const image=new Image();image.src=qr;await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(Error('Could not prepare your card QR. Please retry.'));});c.drawImage(image,1110,520,235,235);
 const a=document.createElement('a');a.download=member.id+'-Bite-Club.png';a.href=canvas.toDataURL('image/png');a.click();
 });}
 function productCard(product:Product,index=0){
  const variants=product.variants.filter(variant=>variant.available!==false);
  const canOrder=product.available!==false&&variants.length>0;
  const options=product.variants.length>1||!!product.choices?.length;
  const fromPrice=Math.min(...(variants.length?variants:product.variants).map(variant=>variant.price));
  const saved=favorites.includes(product.id);
  const simpleIndex=cart.findIndex(line=>line.productId===product.id&&line.variant===0&&!line.mealOffer&&!Object.keys(line.choices||{}).length&&!line.note);
  return <article data-reveal-item className={'food-card '+(product.category==='Drinks'?'drink-card ':'')+(product.image==='/assets/london-bite-logo.webp'?'brand-placeholder ':'')+(!canOrder?'sold':'')} key={product.id}>
   <div className="food-image">
    <MenuImage key={product.image} src={product.image} alt={product.image==='/assets/london-bite-logo.webp'?'':`${product.name} at ${businessName} in ${businessLocality}`} priority={menuOnly&&index<4}/>
    <button className={'fav '+(saved?'saved':'')} aria-label={'Save '+product.name} aria-pressed={saved} onClick={()=>setFavorites(current=>saved?current.filter(id=>id!==product.id):[...current,product.id])}><Heart size={18} fill={saved?'currentColor':'none'}/></button>
   </div>
   <div className="food-info">
    <h3>{canOrder&&!options?<button className="item-details" aria-label={'Customize '+product.name} onClick={()=>openProduct(product)}>{product.name}</button>:product.name}</h3>
    <p>{product.subtitle}</p>
    <div className="food-bottom">
     {Number.isFinite(fromPrice)&&(product.regularPrice?<div className="friday-price"><del>Was {money(product.regularPrice*100)}</del><strong>Now {money(fromPrice*100)}</strong></div>:<strong>{variants.length>1&&<small>FROM </small>}{money(fromPrice*100)}</strong>)}
     {canOrder&&!options
       ? <MenuQuantity id={product.id+'-quantity'} name={product.name} quantity={cart[simpleIndex]?.quantity||0}
          onRemove={()=>changeQty(simpleIndex,-1)}
          onAdd={button=>{addToBag({productId:product.id,variant:0,quantity:1,choices:{},note:''});sendToBag(button,product.image);}}/>
       : <button className="add-btn" disabled={!canOrder} aria-label={(canOrder?'Choose ':'Sold out: ')+product.name} onClick={()=>openProduct(product)}>
          {canOrder?'Choose':'Sold out'}{canOrder&&<Plus size={16}/>}
         </button>}
    </div>
   </div>
  </article>;
 }
 function warmCategory(value:string){preloadMenuImages(catalog.filter(p=>publicMenuProduct(p)&&(value==='All'||p.category===value)).map(p=>p.image));}
 function browseCategory(value:string){
  warmCategory(value);
  setCategory(value);
  setQuery('');
  setOnlyFavorites(false);
  setMobileNav(false);
 }
 const [condensed,setCondensed]=useState(false);
 useEffect(()=>{let last=false;const update=()=>{const next=window.scrollY>30;if(next!==last){last=next;setCondensed(next);}};update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update);},[]);
 return <FeedbackContext.Provider value={flash}><LuxuryMotion><CartMotion>
 <a className="skip-menu" href="#menu">Skip to menu</a>
 <header className={'site-header bite-header luxury-header'+(condensed?' is-condensed':'')} onKeyDown={e=>{if(e.key==='Escape'&&mobileNav){setMobileNav(false);e.currentTarget.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus();}}}>
  <a className="brand editorial-brand" href="/" aria-label="London Bite home"><img src="/assets/london-bite-logo.webp" alt="" width={1047} height={873}/><span>LONDON BITE</span></a>
  <nav id="store-navigation" aria-label="Main navigation" className={mobileNav?'show':''}>
   <a href="/menu">Menu</a>
   <a href="/menu#deals" onClick={menuOnly?()=>browseCategory('Deals'):undefined}>Deals</a>
   <a href="/about#team">Meet My Team</a>
   <a href={menuOnly?'/#club':'#club'} onClick={()=>setMobileNav(false)}>Bite Club</a>
   <a href="/bite-link" onClick={()=>setMobileNav(false)}>Bite Link</a>
   <a href="/announcements" onClick={()=>setMobileNav(false)}>Announcements</a>
   <a href="/track">Track order</a>
  </nav>
  <div className="header-actions">
   <button className="account-btn" aria-label={member?'Open Bite Club account':'Log in to Bite Club'} onClick={openAccount}><UserRound size={19}/><span>{member?member.name.split(' ')[0]:'Log in'}</span></button>
   <button className="cart-btn" aria-label={'Open bag, '+count+' items'} onClick={()=>setPanel('cart')}><ShoppingBag size={19}/><span>Bag</span><b key={count} className={count?'bag-count':undefined}>{count}</b></button>
   <button className="mobile-toggle icon-btn" aria-label={mobileNav?'Close navigation':'Open navigation'} aria-controls="store-navigation" aria-expanded={mobileNav} onClick={()=>setMobileNav(!mobileNav)}>{mobileNav?<X/>:<MenuIcon/>}</button>
  </div>
  <div className="luxury-header-meta">
   <span className={'luxury-status-pill'+(acceptingOrders?' is-open':'')} role="status"><i aria-hidden="true"/>{acceptingOrders?(ordering?.busy?'Kitchen busy':'Kitchen open'):canBook?'Pre-order':serviceStatus}<small>3 PM–3 AM PKT</small></span>
   <button type="button" className="luxury-location-pill" onClick={()=>setPanel('location')}><MapPin size={16}/><span>{mode==='pickup'?'Pickup · Faisal Block':zone||'Delivery location'}</span><ChevronDown size={15}/></button>
  </div>
 </header>
 {error&&<div className="error-banner" role="alert"><span>{error} Your bag stays available.</span><button disabled={refreshing} onClick={()=>void refresh()}>{refreshing?'Reconnecting…':'Reconnect'}</button><a href={phoneLink(settings.phone)}>Call the store</a></div>}
 <main className={menuOnly?'bite-store menu-only':'bite-store bite-home'}>
 <FestiveBanner prominent={!menuOnly}/>
 {!menuOnly&&<StorefrontHero/>}
 {!menuOnly&&<form className="lb-quick-search" action="/menu" method="get"><label className="lb-home-search"><Search size={20}/><input name="q" type="search" placeholder="Find your favourite bite" aria-label="Search the menu"/></label><button className="button red" type="submit">Search menu</button></form>}
 {lastOrder&&<div className="editorial-order-update"><button className="text-link" onClick={()=>loadTrack(lastOrder.id,lastOrder.token)}>Track order {lastOrder.id}<ArrowUpRight size={15}/></button></div>}
 {!settings.orderingEnabled&&loaded&&<div className="launch-note"><ShieldCheck size={17}/>Full menu preview. Checkout opens after the store confirms delivery and membership settings.</div>}
 {!menuOnly&&<>
  {!!featured.length&&<section className="featured section" id="home-favourites">
   <div className="section-heading"><h2>From our kitchen</h2><a className="text-link" href="/menu#deals">View deals</a></div>
   <div className="featured-grid">{featured.map((product,index)=><RevealOnScroll key={product.id} delay={(index%4)*70} className="lb-card-reveal">{productCard(product,index)}</RevealOnScroll>)}</div>
  </section>}
  <section className="bite-categories section" id="menu" aria-labelledby="bite-category-title">
   <div className="section-heading">
    <h2 id="bite-category-title">The menu</h2>
    <a className="text-link" href="/menu">Full menu <ArrowRight size={15} aria-hidden="true"/></a>
   </div>
   <p>Smash Beef Burgers, Crispy Zingers, Zingeratha Wraps, Hot Cheesy Pizzas, Spicy Broast, Peri-Peri Wings and Loaded Fries.</p>
   <div className="home-menu-collection">{menuSections.map(({slug,category,image})=>{
    const total=catalog.filter(product=>publicMenuProduct(product)&&product.category===category).length;
    return <a href={'/menu/'+slug} key={slug} onPointerEnter={()=>warmCategory(category)} onFocus={()=>warmCategory(category)} onTouchStart={()=>warmCategory(category)}>
     <div className="collection-photo"><MenuImage src={image} alt="" sizes="(max-width:760px) 46vw, 23vw"/></div>
     <div className="collection-caption"><h3>{category}</h3><small>{total} {total===1?'item':'items'}</small></div>
    </a>;
   })}</div>
  </section>

 </>}
 {menuOnly&&<section className="menu-section section" id="menu"><nav className="menu-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a>{initialCategory!=='All'&&<><span aria-hidden="true">/</span><a href="/menu">Menu</a></>}<span aria-hidden="true">/</span><span aria-current="page">{initialCategory==='All'?'Menu':initialCategory}</span></nav>{customDeal&&category!=='Deals'&&<div className="deal-progress" role="status"><strong>APNI DEAL BANAO · 7% OFF</strong><span>Selected: {money(customSubtotal)} / Rs 5,000</span><progress value={Math.min(customSubtotal,500000)} max={500000}/><p>{dealError||`Your deal is ready · Save ${money(Math.round(customSubtotal*.07))}`}</p><button className="text-link" onClick={()=>setPanel('cart')}>Review my deal</button><button className="text-link" onClick={()=>selectDeal(false)}>Use regular basket</button></div>}<div className="section-heading"><div><h1>{category==='All'?'London Bite menu':category+' menu'}<span className="storefront-heading-location"> in {businessLocality}</span></h1>{categoryDescription&&category===initialCategory&&<p className="menu-section-description">{categoryDescription}</p>}<p className="menu-availability" role="status">{availabilityLive?'Live availability':loaded?'Live availability is temporarily unavailable.':'Checking live availability…'}</p></div><div className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search burgers, pizza, drinks…" aria-label="Search menu"/>{query&&<button className="icon-btn clear-search" aria-label="Clear search" onClick={()=>setQuery('')}><X size={17}/></button>}</div></div>{!bagHasDeal&&category!=='Deals'&&<div className="menu-deal-action"><a href={customDeal?'#menu':'/menu?deal=1#menu'} onClick={event=>{event.preventDefault();selectDeal(!customDeal);browseCategory('All');document.getElementById('menu')?.scrollIntoView();}}>{customDeal?'Use regular basket':'Build your own deal'}</a></div>}<div className="bite-menu-body"><aside className="category-bar luxury-category-bar" data-native-scroll aria-label="Menu categories"><SlidingCategoryIndicator activeKey={onlyFavorites?'Saved':category}/>{categories.map(c=>{
 const current=category===c&&!onlyFavorites;
 const section=menuSections.find(item=>item.category===c);
 if(section||c==='All'){
  const href=section?'/menu/'+section.slug:'/menu';
  return <a key={c} href={href} onPointerEnter={()=>warmCategory(c)} onFocus={()=>warmCategory(c)} onTouchStart={()=>warmCategory(c)} className={current?'active':''} aria-current={current?'true':undefined}
    onClick={event=>{if(event.currentTarget.pathname===location.pathname&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();browseCategory(c);}}}>{c}</a>;
 }
 return <button key={c} className={current?'active':''} aria-pressed={current} onPointerEnter={()=>warmCategory(c)} onFocus={()=>warmCategory(c)} onClick={()=>{warmCategory(c);setCategory(c);setOnlyFavorites(false);}}>{c}</button>;
})}<button className={onlyFavorites?'active':''} aria-pressed={onlyFavorites} onClick={()=>setOnlyFavorites(!onlyFavorites)}><Heart size={14}/>Saved</button></aside><div className="bite-menu-results"><div className="menu-caption"><span role="status">{filtered.length} {filtered.length===1?'bite':'bites'}{query.trim()?` matching “${query.trim()}”`:' to choose from'}{onlyFavorites?' · Saved':category!=='All'?` · ${category}`:''}</span><span>All prices in PKR · Images are illustrative</span></div>{category==="Drinks"&&<div className="drinks-intro"><div><span className="eyebrow">THE REFRESHMENT COLLECTION</span><h3>A cooler kind<br/>of <em>London.</em></h3></div><p>Cold fizz, mango refreshment and bottled water.<br/>Choose your drink and size before adding to your bag.<br/>Pack images are illustrative; listed prices are per single selected drink.</p></div>}{!filtered.length?<div className="menu-empty"><Search size={28}/><h3>{onlyFavorites?'No saved bites here yet.':'No bites found.'}</h3><p>{onlyFavorites?'Tap the heart on any menu item to save it.':'Try another name or explore the full menu.'}</p><button className="button outline" onClick={()=>{setQuery('');setCategory('All');setOnlyFavorites(false);}}>Show all bites <ArrowRight size={17}/></button></div>:<div className="menu-grid">{filtered.map((product,index)=><RevealOnScroll key={product.id} delay={(index%4)*70} className="lb-card-reveal">{productCard(product,index)}</RevealOnScroll>)}</div>}<div className="menu-source">Prefer the full collection? <a href="/menu.pdf" target="_blank" rel="noreferrer">View our menu PDF <ExternalLink size={13}/></a><a href="/deals" target="_blank" rel="noreferrer">View deals brochure <ExternalLink size={13}/></a></div></div></div></section>}
 <section className="front-club" id="club" aria-labelledby="front-club-title">
  <LuxuryClub member={Boolean(member)} onJoin={openClub}/>
  <div className="front-club-copy">
   <h2 id="front-club-title">Bite Club</h2>
   <p>{member?'View your membership card and rewards.':<>Join our free rewards club. Get <strong>{CLUB_SAVING}</strong> when you order direct on londonbite.com. Earn Bite Club points, too.</>}</p>
  </div>
  <div className="front-club-actions">
   <a className="text-link lb-seasonal-only" href={decemberRewardsPath}>December Rewards</a><a className="text-link lb-evergreen-only" href={decemberRewardsPath}>Bite Club rewards</a>
   <button type="button" className="button" onClick={openClub}>{member?'My Bite Club':'Join free'} <ArrowUpRight size={17} aria-hidden="true"/></button>
  </div>
 </section>
 {!menuOnly&&<RevealOnScroll className="lb-social-proof"><StorefrontReviewsLink/><section className="lb-home-story"><div><h2>Made for the neighbourhood.</h2><p>From our Kala Shah Kaku kitchen, we serve SA Gardens and Muridke every day, 3 PM–3 AM. Order directly with BiteLink by LB Technology.</p><a className="button outline" href="/about">About London Bite</a></div><MenuImage src="/assets/hero-burger.webp" alt="Camden Peri burger" sizes="(max-width:760px) 90vw, 42vw"/></section></RevealOnScroll>}
 {children}
 </main>
 <footer className="bite-footer" aria-label="London Bite contact information">
  <address className="bite-footer-contact">
   <strong>{businessName}</strong>
   <span>{footerAddress}</span>
   <a href={phoneLink(businessPhone)}>{businessPhone}</a>
   <span>{businessHours}</span>
   <a href="mailto:info@londonbite.com">General enquiries: info@londonbite.com</a>
   <a href="mailto:booking@londonbite.com">Booking enquiries: booking@londonbite.com</a>
   <a href="/menu">Menu</a>
   <a href="/terms">Order terms & allergens</a>
   <a href="/cake-bouquet-chocolate-delivery">Cakes, bouquets & chocolate gifts</a>
   <a href="/deals">Deals & offers</a>
   <a href="https://maps.app.goo.gl/3siRfXwDEJ7xTChx6" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true"/></a>
  </address>
  <nav aria-label="Delivery Areas" className="bite-footer-areas">
   <strong>Delivery Areas</strong>
   {localPages.map(area=><a key={area.slug} href={'/'+area.slug}>{area.label}</a>)}
  </nav>
  <div className="bite-footer-signoff">
   <small>© 2026 London Bite · LB Technologies</small>
   <InstallApp/>
  </div>
 </footer>
 {count>0&&<button className="sticky-cart" onClick={()=>setPanel('cart')}><span><ShoppingBag size={19}/><b>{count}</b> View your bag</span><strong>{foodEstimate?money(foodEstimate.food):'Review order'} <ArrowRight size={17}/></strong></button>}

 {flash&&<div className="toast" role="status">{flash}</div>}
 {selected&&<Modal className="product-sheet" title="Choose your item" close={()=>setSelected(null)}><div className="product-modal"><MenuImage key={selected.image} className="product-photo" src={selected.image} alt={selected.name} priority full sizes="(max-width:760px) 95vw, 520px"/><span className="eyebrow">{selected.category}</span><h3>{selected.name}</h3><p>{selected.subtitle}</p>{selectedLive?.regularPrice&&<div className="friday-price"><del>Was {money(selectedLive.regularPrice*100)}</del><strong>Now {money(selectedLive.variants[variant].price*100)}</strong><small>Save {money((selectedLive.regularPrice-selectedLive.variants[variant].price)*100)}</small></div>}<small><a href="/terms#allergens" target="_blank" rel="noreferrer">Food allergy? Check before ordering</a></small>{selected.variants.length>1&&<fieldset><legend>Choose your size / portion</legend>{selected.variants.map((v,i)=><label className={'option '+(variant===i?'selected':'')} key={v.label}><input type="radio" name="variant" checked={variant===i} disabled={selectedLive?.available===false||selectedLive?.variants[i]?.available===false} onChange={()=>setVariant(i)}/>{v.label}{(selectedLive?.available===false||selectedLive?.variants[i]?.available===false)&&' · Sold Out'}<strong>{money(v.price*100)}</strong></label>)}</fieldset>}{selected.choices?.map(c=><label className="field" key={c.label}>{c.label}<select aria-label={c.label} value={choices[c.label]} onChange={e=>setChoices({...choices,[c.label]:e.target.value})}>{c.options.map(o=><option key={o}>{o}</option>)}</select></label>)}{renderMealOffer(true)}<label className="field">Special instructions <small>Optional; requests are subject to kitchen confirmation.</small><textarea maxLength={200} value={note} onChange={e=>setNote(e.target.value)} placeholder="Anything we should know?"/></label><div className="product-actions"><div className="quantity"><button aria-label="Reduce quantity" onClick={()=>setQuantity(Math.max(1,quantity-1))}><Minus size={16}/></button><strong>{quantity}</strong><button aria-label="Increase quantity" onClick={()=>setQuantity(Math.min(30,quantity+1))}><Plus size={16}/></button></div><button className="button red" disabled={!selectedAvailable} onClick={add}>{selectedAvailable?'Add to bag · '+money((selectedLive!.variants[variant].price*quantity + pendingMealTotal)*100):'Sold Out'}<Plus size={16}/></button></div></div></Modal>}
 {panel==='location'&&<Modal className="luxury-sheet location-sheet" title="Delivery location" close={()=>setPanel('')}><div className="modal-body"><div className="fulfilment"><button className={mode==='delivery'?'active':''} onClick={()=>{setMode('delivery');setQuote(null);}}>Delivery</button><button className={mode==='pickup'?'active':''} onClick={()=>{setMode('pickup');setQuote(null);setPanel('');}}>Pickup</button></div>{mode==='delivery'&&<LocationOptions zones={settings.zones} zone={zone} onSelect={name=>{setZone(name);setQuote(null);setPanel('');}}/>}</div></Modal>}
 {panel==='cart'&&<Modal title="Your bag" close={()=>setPanel('')} drawer><div className="modal-body"><RewardProgress estimate={foodEstimate} active={active} customDeal={customDeal} onJoin={openClub}/>{!bagHasDeal&&<div className="deal-progress"><label className="check"><input type="checkbox" checked={customDeal} onChange={e=>selectDeal(e.target.checked)}/><strong>Apni Deal Banao · 7% OFF</strong></label><p>Choose items worth Rs 1,000–5,000 before discount. Replaces Bite Club and other promotions.</p>{customDeal&&<><progress value={Math.min(customSubtotal,500000)} max={500000}/><p role="status">{money(customSubtotal)} selected · {dealError||'Your custom deal is ready.'}</p></>}</div>}{cart.length?<>{mode==='delivery'&&<div className="bag-delivery">
  <label className="field">Delivery area<select value={zone} onChange={event=>{setZone(event.target.value);setQuote(null);}}>
   <option value="">Choose your delivery area</option>{settings.zones.map((area:any)=><option key={area.name}>{area.name}</option>)}
  </select></label>
  {freeDeliveryGoal>0&&foodEstimate&&<div className="delivery-progress">
   <p role="status">{freeDeliveryRemaining===0?'Free delivery unlocked':`${money(freeDeliveryRemaining)} to free delivery`}</p>
   <progress aria-label="Free delivery progress" max={freeDeliveryGoal} value={Math.min(freeDeliveryGoal,foodEstimate.food)}/>
  </div>}
 </div>}<div className="cart-lines">{cart.map((item,i)=>{const p=catalog.find(p=>p.id===item.productId);if(!p)return <div key={i}>Item unavailable <button onClick={()=>setCart(c=>c.filter((_,j)=>i!==j))}>Remove</button></div>;const option=p.variants[item.variant];const offer=item.mealOffer===true&&option&&!customDeal&&hasMealMain(catalog,cart)?mealOfferPrice(p.id,option):undefined;return <div className="cart-line" key={i}><MenuImage key={p.image} className="cart-thumb" src={p.image} alt="" sizes="88px"/><div><h3>{p.name}</h3><p>{p.variants[item.variant]?.label} {Object.values(item.choices||{}).join(' · ')}</p>{item.note&&<small>{item.note}</small>}{item.mealOffer&&<small>{offer!==undefined?'Meal offer':'Regular price · meal offer unavailable'}</small>}{(p.available===false||p.variants[item.variant]?.available===false)&&<small className="cart-warning">Sold out — please remove this item.</small>}<button className="text-link cart-remove" aria-label={'Remove '+p.name+' from bag'} onClick={()=>{setCart(c=>c.filter((_,j)=>i!==j));setQuote(null);}}>Remove item</button><div className="quantity"><button onClick={()=>changeQty(i,-1)} aria-label={'Remove one '+p.name}><Minus size={13}/></button><b>{item.quantity}</b><button disabled={item.quantity>=30} onClick={()=>changeQty(i,1)} aria-label={'Add one '+p.name}><Plus size={13}/></button></div></div><strong>{money((offer??option?.price??0)*100*item.quantity)}</strong></div>})}</div>{foodEstimate?.discount>0?<p className="saving"><Check size={16}/>{foodEstimate.discountSource} saving: {money(foodEstimate.discount)}</p>:customDeal||(!active&&member)?<p className="notice">{customDeal?'Your custom deal uses 7% off. No membership required.':'Your membership is pending activation or expired.'}</p>:null}{renderCartSuggestions()}<div className="bag-summary">{foodEstimate&&<><div><span>Food subtotal</span><strong>{money(foodEstimate.subtotal)}</strong></div>{foodEstimate.discount>0&&<div className="saving"><span>{foodEstimate.discountSource} ({foodEstimate.discountRate}%)</span><strong>−{money(foodEstimate.discount)}</strong></div>}</>}<div><span>{mode==='delivery'?'Delivery':'Pickup'}</span><strong>{mode==='pickup'?'No delivery charge':estimate?estimate.delivery===0?'Free':money(estimate.delivery):'Choose area at checkout'}</strong></div>{foodEstimate&&<div className="bag-total"><span>{estimate?'Estimated total':'Food total'}</span><strong>{money(estimate?.total??foodEstimate.food)}</strong></div>}</div>{cartError&&(zone||!foodEstimate)&&<p className="notice" role="alert">{cartError}</p>}<p className="fine">Final prices and availability are checked before you submit.</p><p className="fine">Payment and billing enquiries: <a className="text-link" href="mailto:accounts@londonbite.com">accounts@londonbite.com</a>.</p>{(!loaded||(!acceptingOrders&&!canBook))&&<p className="notice">{!loaded?'Reconnect to check live prices before checkout.':'Online orders are paused. Please call the store.'}</p>}<div className="bag-checkout-cta"><button className="button red full" disabled={busy||!loaded||!foodEstimate||(!acceptingOrders&&!canBook)} onClick={()=>void beginCheckout()}>{acceptingOrders?'Continue to checkout':'Book a later delivery'} <ArrowRight size={18}/></button></div></>:<div className="empty"><ShoppingBag/><h3>Your next bite is waiting.</h3><p>Add something delicious from the menu.</p><button className="button red" onClick={()=>setPanel('')}>Explore menu</button></div>}</div></Modal>}
 {panel==='auth'&&<Modal className="luxury-sheet" title={authTab==='join'?'Join Bite Club':'Sign in to Bite Club'} close={()=>setPanel(guest?'checkout':'')}><div className="modal-body"><div className="tabs"><button className={authTab==='login'?'active':''} onClick={()=>{setAuthTab('login');setFlash('');}}>Sign in</button><button className={authTab==='join'?'active':''} onClick={()=>{setAuthTab('join');setFlash('');}}>Join free</button></div><form onSubmit={login} className="form">{authTab==='join'?<><label className="field">Your full name<input name="name" defaultValue={checkout.name} autoComplete="name" required minLength={2} maxLength={80}/></label><label className="field">Mobile number<input name="phone" defaultValue={checkout.phone} type="tel" autoComplete="tel" placeholder="03XX XXXXXXX" required/></label></>:<label className="field">Member ID or mobile number<input name="login" autoComplete="username" defaultValue={typeof window!=='undefined'?new URLSearchParams(window.location.search).get('member')||(guest?checkout.phone:''):''} required/></label>}<label className="field">Password<input name="password" type="password" autoComplete={authTab==='join'?'new-password':'current-password'} minLength={authTab==='join'?10:1} maxLength={128} required/></label>{authTab==='join'&&<><label className="check"><input name="marketing" type="checkbox"/>I’d like to receive offers and event updates.</label><p className="notice">Your free digital card is created instantly. Sign in to get 10% off your next eligible food order of Rs 1,000 or more.</p><label className="check"><input type="checkbox" name="acceptTerms" required/>I accept the <a href="/terms#bite-club" target="_blank" rel="noreferrer">Bite Club terms</a> and privacy notice.</label></>}<button className="button red full" disabled={busy}>{busy?'Please wait…':authTab==='join'?'Create account & digital card':'Sign in'}<ArrowRight size={17}/></button></form>{guest&&<button type="button" className="button outline full" onClick={()=>{setFlash('');setPanel('checkout');}}>Continue as guest</button>}<p className="fine">Forgot your password or activating an existing printed card? <a href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent('Please help me verify my identity and recover or activate my Bite Club membership.')}`} target="_top" rel="noreferrer">Contact the store</a>. We never ask you to send your password.</p><button className="text-link" onClick={()=>setPanel('terms')}>Read membership terms</button><button className="text-link" onClick={()=>setPanel('privacy')}>Read privacy notice</button></div></Modal>}
 {panel==='account'&&member&&<Modal title="My Bite Club." close={()=>setPanel('')} wide><MemberPortal member={member} balance={balance} settings={settings} catalog={managementProducts} posts={posts} onDownload={downloadCard} onOrders={loadOrders} onRedeem={(id:string)=>{selectDeal(false);setRewardId(id);setMode('pickup');void beginCheckout(id);}} onSaved={async()=>{await refresh();setFlash('Preferences saved');}} onError={setFlash} onLogout={()=>act(async()=>{let endpoint='';try{const reg=await navigator.serviceWorker?.getRegistration('/');endpoint=(await reg?.pushManager?.getSubscription())?.endpoint||'';}catch{}await api('logout',{endpoint});++refreshVersion.current;setMember(null);setBalance(0);setRewardId('');setPanel('');void refresh();})}/></Modal>}
 {panel==='checkout'&&<Modal title={quote?'Review your order':'Checkout details'} close={()=>{setFlash('');setPanel('cart');}} className="checkout-dialog"><form className="modal-body form bite-checkout" onSubmit={e=>{if(quote){e.preventDefault();return;}void review(e);}} onInvalid={()=>setFlash('Please complete the highlighted required field to continue.')}><div className="checkout-scroll" ref={checkoutScroll}><div className="checkout-account"><p className="eyebrow">{member?member.id:'GUEST CHECKOUT'} · {mode==='delivery'?'DELIVERY':'PICKUP'}</p>{!member&&!quote&&<button type="button" className="text-link" onClick={()=>{setFlash('');setAuthTab('login');setPanel('auth');}}>Already a member? Sign in</button>}</div><p className="notice">{ALLERGY_NOTICE} <a href="/terms#allergens" target="_blank" rel="noreferrer">Allergen information</a></p><details><summary>Common allergens</summary><p>Common allergens: {ALLERGENS}</p><a href="/terms#allergens" target="_blank" rel="noreferrer">Food & allergen information</a></details><ol className="checkout-progress" aria-label="Checkout progress"><li className={!quote?'current':'complete'} aria-current={!quote?'step':undefined}><b>1</b> Your details</li><li className={quote?'current':''} aria-current={quote?'step':undefined}><b>2</b> Review & send</li></ol>{rewardId&&<div className="notice">Selected reward: <strong>{settings.rewards.find((r:any)=>r.id===rewardId)?.title}</strong> · {settings.rewards.find((r:any)=>r.id===rewardId)?.points} points. <button type="button" className="text-link" onClick={()=>{setRewardId('');setQuote(null);}}>Remove reward</button></div>}{!quote?<><label className="field">Full name<input required minLength={2} maxLength={80} autoComplete="name" value={checkout.name} onChange={e=>setCheckout({...checkout,name:e.target.value})}/></label><label className="field">Mobile number<input required type="tel" autoComplete="tel" inputMode="tel" placeholder="03XX XXXXXXX or +92…" maxLength={20} value={checkout.phone} onChange={e=>setCheckout({...checkout,phone:e.target.value})}/></label><label className="field">Order type<select value={mode} onChange={e=>setMode(e.target.value)}><option value="delivery">Delivery</option><option value="pickup">Pickup</option></select></label>{mode==='delivery'&&<>{recentDelivery&&<button type="button" className="button outline" onClick={applyRecentDelivery}>Use last delivery address</button>}<label className="field">Delivery area<select required value={zone} onChange={e=>setZone(e.target.value)}><option value="">Choose your area</option>{settings.zones.map((z:any)=><option key={z.name}>{z.name}</option>)}</select></label><DeliveryAddressFields zone={zone} value={checkout.addressDetails} savedAddress={member?.address} onChange={addressDetails=>setCheckout({...checkout,addressDetails})}/><p className="delivery-quote-note">{selectedZone?`Delivery: ${money(selectedZone.fee*100)}${selectedZone.freeAt>0?` · Free when food total after discounts reaches ${money(selectedZone.freeAt*100)}`:''}${selectedZone.minimum>0?` · Minimum food order ${money(selectedZone.minimum*100)} after discounts`:''}`:'Choose a delivery area to see its charges.'}</p><label className="field">Delivery time<select value={scheduleMode||'asap'} onChange={e=>setCheckout({...checkout,scheduleMode:e.target.value})}>{acceptingOrders&&<option value="asap">As soon as possible</option>}<option value="later">Choose a delivery time</option></select></label>{scheduleMode==='later'&&<label className="field">Requested delivery (Pakistan time)<input type="datetime-local" required min={new Date(Date.now()+5*3600000+35*60000).toISOString().slice(0,16)} max={new Date(Date.now()+5*3600000+7*86400000).toISOString().slice(0,16)} value={checkout.scheduledFor||''} onChange={e=>setCheckout({...checkout,scheduledFor:e.target.value})}/><small>At least 35 minutes ahead. Our team will call to confirm your requested time.</small></label>}<div className="checkout-location"><label className="field">Google Maps link <small>Optional</small><input type="url" placeholder="https://maps.app.goo.gl/…" value={checkout.location} onChange={e=>setCheckout({...checkout,location:e.target.value})}/></label><button type="button" className="button outline" disabled={locating} onClick={useDeliveryLocation}><MapPin size={17} aria-hidden="true"/>{locating?'Locating…':'Use my current location'}</button></div></>}<label className="field">Payment method<select value={checkout.payment} onChange={e=>setCheckout({...checkout,payment:e.target.value})}>{settings.paymentMethods.map((p:string)=><option key={p}>{p}</option>)}</select></label><p className="fine">Payment and billing enquiries: <a className="text-link" href="mailto:accounts@londonbite.com">accounts@londonbite.com</a>.</p><label className="field">Order instructions <small>Optional</small><textarea maxLength={500} value={checkout.note} onChange={e=>setCheckout({...checkout,note:e.target.value})}/></label>{!member&&<fieldset className="notice">
  <legend>Bite Club · Free membership</legend>
  <label className="check"><input type="checkbox" checked={joinAfterOrder} onChange={e=>{setJoinAfterOrder(e.target.checked);if(!e.target.checked)setJoinPassword('');}}/>Join free with these details</label>
  <p>Get 10% off your next eligible food order of Rs 1,000 or more.</p>
  {joinAfterOrder&&<><label className="field">Create a password<input type="password" autoComplete="new-password" minLength={10} maxLength={128} required value={joinPassword} onChange={e=>setJoinPassword(e.target.value)}/></label><small>By joining, you accept the <a href="/terms#bite-club" target="_blank" rel="noreferrer">Bite Club terms</a> and privacy notice. Your account is created when you save this order.</small></>}
 </fieldset>}<details className="checkout-extras"><summary>Optional add-ons</summary>{renderMealOffer()}{renderCartSuggestions()}</details></>:<><div className="review-contact"><strong>{checkout.name} · {checkout.phone}</strong><p>{mode==='delivery'?checkout.address:'Collect from '+settings.address}</p>{mode==='delivery'&&<p>{zone}</p>}{quote.scheduledFor&&<p><strong>Requested delivery: {new Date(quote.scheduledFor).toLocaleString('en-GB',{timeZone:'Asia/Karachi'})} PKT</strong></p>}<button type="button" className="text-link" onClick={()=>setQuote(null)}>Edit details</button></div>{quote.lines.map((l:any,i:number)=><div className="bill-row" key={i}><span>{l.quantity} × {l.name}<small>{l.variant} · {Object.values(l.choices).join(' / ')}</small></span><strong>{money(l.total)}</strong></div>)}{quote.reward&&<p className="saving">{quote.reward.points} points reserved on submission for {quote.reward.title}.</p>}<p className="fine">Estimated points after payment and completion: {Number(quote.pendingPoints||0).toFixed(2)}</p><div className="bill"><div><span>Food subtotal</span><strong>{money(quote.subtotal)}</strong></div><div className="saving"><span>{quote.discountSource||'Discount'} ({quote.discountRate||0}%)</span><strong>−{money(quote.discount)}</strong></div><div><span>Delivery</span><strong>{money(quote.delivery)}</strong></div><div className="bill-total"><span>Total payable</span><strong>{money(quote.total)}</strong></div></div><p className="fine">Payment: {checkout.payment}. Payment remains unverified until checked by staff.</p><p className="fine">Payment and billing enquiries: <a className="text-link" href="mailto:accounts@londonbite.com">accounts@londonbite.com</a>.</p>{checkout.payment==='Online Payment'&&<div className="online-payment"><h3>Pay online</h3><p>Transfer exactly <strong>{money(quote.total)}</strong> using one of the accounts below, then upload your screenshot. Our team will call to confirm and verify payment.</p><label className="field">Choose receiving account<select value={checkout.paymentProvider} onChange={e=>{setCheckout({...checkout,paymentProvider:e.target.value});setReceipt('');setReceiptFile(null);}}>{settings.onlineAccounts.filter((a:any)=>a.enabled).map((a:any)=><option key={a.provider}>{a.provider}</option>)}</select></label>{(()=>{const account=settings.onlineAccounts.find((a:any)=>a.provider===checkout.paymentProvider&&a.enabled);return account?<div className="bank-details"><strong>{account.provider}</strong><span>Account title: <b>{account.title}</b></span><span>Account number: <b>{account.number}</b></span><button type="button" className="text-link" onClick={()=>copyText(account.number).then(()=>setFlash('Account number copied')).catch(e=>setFlash(e.message))}>Copy account number</button>{account.iban&&<><span>IBAN: <b>{account.iban}</b></span><button type="button" className="text-link" onClick={()=>copyText(account.iban).then(()=>setFlash('IBAN copied')).catch(e=>setFlash(e.message))}>Copy IBAN</button></>}<small>Check that the recipient title matches before confirming the transfer in your payment app.</small></div>:<p className="notice">This payment account is unavailable. Choose another method.</p>})()}<label className="field">Attach payment screenshot<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>uploadReceipt(e.target.files?.[0])}/><small>{uploading?'Uploading…':receipt?'Screenshot attached: '+(receiptFile?.name||'Payment proof'):'PNG, JPEG or WebP · Maximum 5 MB'}</small></label>{receipt&&<a className="text-link" href={'/api/receipt?key='+encodeURIComponent(receipt)} target="_top">View uploaded screenshot</a>}<label className="field">Transaction / reference ID <small>Optional</small><input maxLength={100} value={checkout.paymentReference||''} onChange={e=>setCheckout({...checkout,paymentReference:e.target.value})}/></label><p className="fine">The screenshot is saved with your order. The store verifies your payment before marking the order paid.</p></div>}<p className="notice">Place your order to send it to our counter. Keep the reference so you can track confirmation.</p><label className="check"><input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} required/>I accept the <a href="/terms" target="_blank" rel="noreferrer">order terms, refund policy and allergen information</a>, and agree to be contacted about this order.</label>{!settings.orderingEnabled&&<p className="notice">Checkout is currently awaiting store approval. Your cart is saved.</p>}</>}</div><div className="checkout-actions">{!quote?<button type="submit" className="button navy full" disabled={busy}>{busy?'Checking…':'Review & Send'}<ArrowRight size={17}/></button>:<><button type="button" className="button red full" disabled={busy||uploading||!agreed||!settings.orderingEnabled||checkout.payment==='Online Payment'&&!receipt} onClick={place}>{busy?'Saving order…':'Place website order'}<ArrowUpRight size={18}/></button>{!agreed&&<small>Accept the order terms above to place your order.</small>}</>}</div></form></Modal>}
 {panel==='success'&&lastOrder&&<Modal title="Order saved" close={()=>setPanel('')}><div className="modal-body"><div className="success-icon luxury-success-check"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27 L22 34 L37 19"/></svg></div><h3>{lastOrder.id}</h3><p>Your order is saved and <strong>awaiting confirmation</strong>.</p><div className="luxury-confirmed-summary" aria-label="Order summary">{lastOrder.data?.lines?.map((line:ReturnType<typeof calculate>['lines'][number],i:number)=><div key={i}><span>{line.quantity} × {line.name}</span><strong>{money(line.total)}</strong></div>)}{Number.isFinite(lastOrder.data?.total)&&<div><span>Total payable</span><strong>{money(lastOrder.data.total)}</strong></div>}</div><p>The counter can see your saved order. Use your reference to track it, or open WhatsApp to share the summary.</p><p className="fine">Payment and billing enquiries: <a className="text-link" href="mailto:accounts@londonbite.com">accounts@londonbite.com</a>.</p>{joinError&&<p role="status">Your order is saved. Bite Club signup needs attention. {joinError} <button type="button" className="text-link" onClick={openClub}>Open Bite Club</button></p>}<OrderContact order={lastOrder} whatsapp={settings.whatsapp} phone={settings.phone} onMessage={setFlash}/><button className="button outline full" onClick={()=>loadTrack(lastOrder.id,lastOrder.token)}>Track My Order</button><p className="fine">Opening WhatsApp does not confirm message delivery or acceptance.</p></div></Modal>}
 {panel==='orders'&&<Modal title="Your order stories." close={()=>setPanel(member?'account':'')}><div className="modal-body">{!member&&<><p>Orders saved on this device. Keep your private tracking link to open an order on another device.</p>{[...recentOrders,...(lastOrder&&!recentOrders.some(x=>x.id===lastOrder.id)?[lastOrder]:[])].map(o=><article className="order-history" key={o.id}><strong>{o.id}</strong><button className="button outline full" onClick={()=>loadTrack(o.id,o.token)}>Track My Order</button></article>)}</>}{!orders.length?<div className="empty"><ShoppingBag/><h3>{member?'Your first story starts with a bite.':'Members can also sign in to view their account order history.'}</h3></div>:orders.map(o=><article className="order-history" key={o.id}><div><strong>{o.id}</strong><span className="status">{o.status}</span></div><p>{new Date(o.created).toLocaleString('en-GB')} · {money(o.data.total)}</p><p>{o.data.lines.map((l:any)=>l.quantity+' × '+l.name).join(', ')}</p><div><button className="text-link" onClick={()=>loadTrack(o.id,o.token)}>View order</button><button className="text-link" onClick={()=>{const valid=o.data.lines.filter((l:any)=>catalog.some(p=>p.id===l.productId&&p.available!==false));setCart(valid.map((l:any)=>({productId:l.productId,variant:Math.max(0,catalog.find(p=>p.id===l.productId)!.variants.findIndex(v=>v.label===l.variant)),quantity:l.quantity,choices:l.choices,note:l.note})));setPanel('cart');setFlash('Added available items. Current prices and choices apply.');}}>Order again <ArrowRight size={15}/></button></div></article>)}</div></Modal>}
 {panel==='track'&&tracking&&<Modal title="Your order." close={()=>setPanel('')}><div className="modal-body">
  <span className="status" aria-live="polite">{tracking.status==='Ready'&&tracking.data.mode==='pickup'?'Ready for pickup':tracking.status}</span><h3>{tracking.id}</h3>
  {tracking.status==='Cancelled'&&tracking.data.cancellationReason&&<p role="status">{tracking.data.cancellationReason}{tracking.paid||tracking.data.payment==='Online Payment'?' If you paid online, contact the store for a payment review.':''}</p>}
  {tracking.data.iposBillNo&&<p>Store order: <strong>{tracking.data.iposBillNo}</strong></p>}
  <OrderTiming order={tracking} serverNow={tracking.serverNow}/>
  <ol className="tracking-steps">{(tracking.data.mode==='delivery'?['Awaiting confirmation','Preparing','Ready','Dispatched','Delivered']:['Awaiting confirmation','Preparing','Ready','Collected']).map((s,i,steps)=><li key={s} className={i<=steps.indexOf(tracking.status==='Confirmed'?'Preparing':tracking.status)?'done':''} aria-current={s===tracking.status?'step':undefined}>{s==='Ready'&&tracking.data.mode==='pickup'?'Ready for pickup':s}</li>)}</ol>
  {tracking.syncAvailable===false?<p className="notice">Live status connection is temporarily unavailable. Showing the last saved status; call the store for confirmation.</p>:<p className="fine">Status checks every 5 seconds. Last checked {trackingChecked?new Date(trackingChecked).toLocaleTimeString('en-GB',{timeZone:'Asia/Karachi'}):'just now'} PKT.</p>}
  <p>{tracking.data.mode==='delivery'?'Delivery':'Pickup'} · {tracking.paid?'Payment verified':'Payment not verified'}</p>
  {tracking.data.lines.map((l:any,i:number)=><div className="bill-row" key={i}><span>{l.quantity} × {l.name}<small>{l.variant}</small></span><strong>{money(l.total)}</strong></div>)}
  <div className="bill"><div><span>{tracking.data.discountSource||'Discount'}</span><strong>{money(tracking.data.discount)}</strong></div><div><span>Delivery</span><strong>{money(tracking.data.delivery)}</strong></div><div className="bill-total"><span>Total</span><strong>{money(tracking.data.total)}</strong></div></div><p>{tracking.data.address}</p>
  <OrderContact order={tracking} whatsapp={settings.whatsapp} phone={settings.phone} onMessage={setFlash}/>
  <button className="button outline full" onClick={()=>{const token=tracking.token|| (lastOrder?.id===tracking.id?lastOrder.token:orders.find(o=>o.id===tracking.id)?.token)||new URLSearchParams(location.search).get('key');if(token)loadTrack(tracking.id,token);}}>Refresh order status</button><p className="fine">Order status is updated by store staff. This is not live rider GPS tracking.</p>
 </div></Modal>}
 {(panel==='terms'||panel==='privacy')&&<Modal title={panel==='terms'?'The little details.':'Your privacy matters.'} close={()=>setPanel('')}><div className="modal-body policy">{panel==='terms'?<><h3>Bite Club</h3><p>{settings.terms}</p><h3>London Bite orders & food information</h3><p>Read our <a href="/terms" target="_blank" rel="noreferrer">order, replacement and refund policy</a>.</p><p>{ALLERGY_NOTICE}</p><p><a href="/terms#allergens" target="_blank" rel="noreferrer">Allergens and kitchen hygiene</a></p></>:<><p>We store the contact details, delivery address, membership details and orders you provide to fulfil orders and manage Bite Club. Passwords are securely hashed.</p><p>When you tap Send in WhatsApp, your order and contact details are shared through WhatsApp. Marketing permission is optional and can be changed in your account.</p><p>Your bag, favourites and latest order reference are stored on this device. Membership and order records are stored on our server. On a shared device, log out after use.</p><p>Contact {settings.phone} to request help with access, corrections or deletion. Order records may need to be retained for legitimate operational purposes.</p></>}<a className="text-link" href={phoneLink(settings.phone)} target="_top">Questions? Call 0326-4011501</a></div></Modal>}
 {panel==='admin'&&<Modal title="London Bite management." close={()=>setPanel('')} wide><Suspense fallback={<div className="modal-body">Opening management…</div>}><Admin owner={owner} setup={setup} settings={settings} catalog={managementProducts} posts={posts} refresh={refresh} onError={setFlash}/></Suspense></Modal>}
 </CartMotion></LuxuryMotion></FeedbackContext.Provider>;
}

import seed from '../lib/catalog.json';
import {decemberAdditions,withPizzaParathaPhoto} from '../lib/december-menu';
import {drinks} from '../lib/drinks';
import {defaultSettings} from '../lib/defaults';
import {extendedDeliveryAreas,extendedDeliveryMinimum,acceptingWebsiteTime} from '../lib/delivery-areas';
import {calculate,type Product} from '../lib/pricing';
const products=withPizzaParathaPhoto([...(seed as Product[]),...decemberAdditions,...drinks]);
const settings={...defaultSettings,paymentMethods:['Cash on Delivery / Collection'],onlineAccounts:[],zones:[...defaultSettings.zones,...extendedDeliveryAreas.map(name=>({name,fee:0,freeAt:extendedDeliveryMinimum,minimum:extendedDeliveryMinimum}))]};
const ordering=()=>({open:acceptingWebsiteTime(Date.now()),orderingEnabled:true,busy:false,eta:settings.eta,hours:settings.hours,bookingEnabled:true});
export async function api(action:string,data?:any):Promise<any>{
 if(action==='store'||action==='menu')return {products,settings,availabilityLive:false,ordering:ordering(),member:null,points:0,admin:false,setupAvailable:false,posts:[]};
 if(action==='checkOrderRefs')return {refs:[]};
 if(action==='order'){const zone=settings.zones.find(item=>item.name===data.zone);const quote=calculate(data.cart,products,false,zone,data.mode,settings,null,data.customDeal);return {order:{id:'PREVIEW-ONLY',token:'local-demo',data:{...quote,mode:data.mode,zone:data.zone,receipt:''}}};}
 if(action==='quote'){
  const zone=settings.zones.find(item=>item.name===data.zone);
  return {quote:{...calculate(data.cart,products,false,zone,data.mode,settings,null,data.customDeal),scheduledFor:data.scheduledFor||null}};
 }
 throw Error('Design preview only. No orders, payments or membership changes are sent.');
}

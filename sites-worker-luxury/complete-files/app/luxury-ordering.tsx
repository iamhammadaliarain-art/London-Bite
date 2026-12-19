'use client';

import {useEffect,useRef} from 'react';
import {Check,MapPin} from 'lucide-react';
import type {calculate} from '@/lib/pricing';
import {memberDiscountRate} from '@/lib/deal-policy';

export function RewardProgress({estimate,active,customDeal,onJoin}:{estimate:ReturnType<typeof calculate>|null;active:boolean;customDeal:boolean;onJoin:()=>void}){
 const total=estimate?.subtotal??0;
 const eligible=(estimate?.lines??[]).some((line:{eligible?:boolean;total:number})=>line.eligible&&line.total>0);
 const progress=Math.min(1,Math.max(0,total/100000));
 const unlocked=memberDiscountRate(total)===10&&eligible&&!customDeal;
 const saving=estimate?.discountSource==='Bite Club'&&estimate.discount>0;
 if(customDeal)return null;
 return <section className={'luxury-reward'+(unlocked?' unlocked':'')} aria-label="Bite Club reward progress">
   <div><strong>{saving?'10% Bite Club reward unlocked':unlocked?active?'Eligible Bite Club reward':'Eligible basket · Join Bite Club':total>=100000?'No eligible food items':`Add Rs ${((100000-total)/100).toLocaleString('en-PK',{maximumFractionDigits:2})} for Bite Club`}</strong><span>{Math.round(progress*100)}%</span></div>
   <div className="luxury-progress-track" role="progressbar" aria-label="Progress to Rs 1,000" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress*100)}><span style={{transform:`scaleX(${progress})`}}/></div>
   <p>{saving?'Your eligible saving is included in the estimate.':'10% on eligible food for active members. Delivery and excluded offers are not discounted.'}</p>
   {!active&&<button type="button" className="text-link" onClick={onJoin}>Join Bite Club</button>}
 </section>;
}

export function LocationOptions({zones,zone,onSelect}:{zones:{name:string}[];zone:string;onSelect:(name:string)=>void}){
 const sections=[
  {title:'SA Gardens · Phase 2',match:(name:string)=>/phase\s*2/i.test(name)},
  {title:'SA Gardens · Phase 1',match:(name:string)=>/phase\s*1/i.test(name)},
  {title:'Universities',match:(name:string)=>/\b(?:UET|GCU|hostels?)\b/i.test(name)},
  {title:'Muridke & nearby areas',match:()=>true},
 ];
 const remaining=[...zones];
 return <div className="luxury-location-options">{sections.map(section=>{
  const group=remaining.filter(area=>section.match(area.name));
  group.forEach(area=>remaining.splice(remaining.indexOf(area),1));
  return group.length?<section className="luxury-location-group" key={section.title}><h3>{section.title}</h3>{group.map(area=><button type="button" className={zone===area.name?'is-selected':''} key={area.name} onClick={()=>onSelect(area.name)} aria-pressed={zone===area.name}><MapPin size={17}/><span>{area.name}</span>{zone===area.name&&<Check size={17}/>}</button>)}</section>:null;
 })}</div>;
}

export function SlidingCategoryIndicator({activeKey}:{activeKey:string}){
 const ref=useRef<HTMLSpanElement>(null);
 useEffect(()=>{
  const indicator=ref.current,bar=indicator?.parentElement;
  if(!indicator||!bar)return;
  let frame=0;
  const position=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   const active=bar.querySelector<HTMLElement>('.active');
   if(!active){indicator.style.opacity='0';return;}
   indicator.style.opacity='1';
   indicator.style.transform=`translateX(${active.offsetLeft}px) scaleX(${active.offsetWidth})`;
   if(active.offsetLeft<bar.scrollLeft||active.offsetLeft+active.offsetWidth>bar.scrollLeft+bar.clientWidth)bar.scrollTo({left:active.offsetLeft-12,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });};
  const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(position);observer?.observe(bar);position();
  return()=>{observer?.disconnect();cancelAnimationFrame(frame);};
 },[activeKey]);
 return <span ref={ref} className="luxury-category-indicator" aria-hidden="true"/>;
}

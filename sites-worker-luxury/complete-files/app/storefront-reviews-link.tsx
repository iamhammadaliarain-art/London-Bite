'use client';

import {useEffect,useState} from 'react';
import {ArrowUpRight,Star} from 'lucide-react';

type ReviewStats={total:number;average:number};
const key='lb-review-summary-v1';
function valid(value:unknown):value is ReviewStats {
 const data=value as ReviewStats;
 return !!data&&Number.isSafeInteger(data.total)&&data.total>0&&Number.isFinite(data.average)&&data.average>=1&&data.average<=5;
}
export default function StorefrontReviewsLink(){
 const [stats,setStats]=useState<ReviewStats|null>(null);
 const [milestone,setMilestone]=useState(101);
 useEffect(()=>{
  const controller=new AbortController();
  const timeout=window.setTimeout(()=>controller.abort(),6000);
  queueMicrotask(()=>{if(controller.signal.aborted)return;try{const cache=JSON.parse(localStorage.getItem(key)||'null');if(cache&&Date.now()-cache.at<600000&&valid(cache.stats))setStats(cache.stats);}catch{}});
  fetch('/api/reviews?summary=1',{signal:controller.signal})
   .then(async res=>res.ok?await res.json() as {stats?:ReviewStats}:null)
   .then(result=>{if(valid(result?.stats)&&!controller.signal.aborted){setStats(result.stats);try{localStorage.setItem(key,JSON.stringify({stats:result.stats,at:Date.now()}));}catch{}}})
   .catch(()=>{}).finally(()=>clearTimeout(timeout));
  return()=>{controller.abort();clearTimeout(timeout);};
 },[]);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let frame=0,start=0;
  const tick=(time:number)=>{if(!start)start=time;const progress=Math.min(1,(time-start)/650);setMilestone(Math.round(101*(1-Math.pow(1-progress,3))));if(progress<1)frame=requestAnimationFrame(tick);};
  frame=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(frame);
 },[]);
 return <a className="storefront-reviews-link luxury-review-link" href="/bite-reviews">
  <Star size={14} fill="currentColor" aria-hidden="true"/>
  <strong>Google milestone · 4.9/5</strong>
  <span aria-label="101 or more Google reviews milestone"><span aria-hidden="true">{milestone}+</span> Google reviews milestone</span>
  {stats&&<span className="luxury-reviewed-orders">{stats.average.toFixed(1)}/5 · {stats.total.toLocaleString('en-PK')} approved BiteLink order reviews</span>}
  <ArrowUpRight size={14} aria-hidden="true"/>
 </a>;
}

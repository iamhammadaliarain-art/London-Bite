'use client';
import {useEffect,useState} from 'react';
import './customer-reviews.css';
import type { PublicReview, PublicReviews } from '@/lib/public-reviews';

export default function CustomerReviews({
  fullPage = false,
  initialData,
}: { fullPage?: boolean; initialData?: PublicReviews }) {
  const [query,setQuery]=useState(''),[stars,setStars]=useState('all'),[stats,setStats]=useState(initialData?.stats ?? {total:0,average:0}),[googleUrl,setGoogleUrl]=useState(initialData?.googleReviewUrl ?? '');
  const [reviews,setReviews]=useState<PublicReview[]>(initialData?.reviews ?? []),[loaded,setLoaded]=useState(Boolean(initialData)),[unavailable,setUnavailable]=useState(false),[cachedAt,setCachedAt]=useState(0);
  useEffect(()=>{
    let alive=true,active:AbortController|null=null;
    async function load(){
      if(active)return;const controller=new AbortController();active=controller;const timer=window.setTimeout(()=>controller.abort(),10000);
      try{const response=await fetch('/api/reviews',{cache:'no-store',signal:controller.signal});const data=await response.json() as {reviews?:PublicReview[];stats?:{total:number;average:number};googleReviewUrl?:string};if(!response.ok)throw Error();if(alive){setReviews(data.reviews||[]);setStats(data.stats||{total:data.reviews?.length||0,average:0});setGoogleUrl(data.googleReviewUrl||'');setUnavailable(false);setCachedAt(0);try{localStorage.setItem('lb-approved-reviews-v1',JSON.stringify({reviews:data.reviews||[],stats:data.stats||{total:0,average:0},at:Date.now()}));}catch{}}}
      catch{if(alive)setUnavailable(true);}finally{clearTimeout(timer);active=null;if(alive)setLoaded(true);}
    }
    queueMicrotask(()=>{if(!alive)return;try{const cached=JSON.parse(localStorage.getItem('lb-approved-reviews-v1')||'null');if(!initialData&&cached&&cached.stats&&Number.isFinite(cached.stats.total)&&Number.isFinite(cached.stats.average)&&cached.stats.average>=0&&cached.stats.average<=5&&Date.now()-cached.at<86400000&&Array.isArray(cached.reviews)&&cached.reviews.every((r:PublicReview)=>!!r&&typeof r.id==='string'&&typeof r.name==='string'&&typeof r.publishedAt==='string'&&Number.isFinite(Date.parse(r.publishedAt))&&Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5&&typeof r.comment==='string')){setReviews(cached.reviews);setStats(cached.stats);setCachedAt(cached.at);setLoaded(true);}}catch{}});
    void load();const timer=window.setInterval(()=>{if(!document.hidden)void load();},60000);
    const focus=()=>void load();window.addEventListener('focus',focus);
    return()=>{alive=false;active?.abort();clearInterval(timer);window.removeEventListener('focus',focus);};
  },[initialData]);
  const average=stats.average,visible=reviews.filter(row=>(stars==='all'||row.rating===Number(stars))&&`${row.name} ${row.comment}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className={'verified-reviews'+(fullPage?' verified-reviews-full':'')} id="customer-reviews" aria-labelledby="customer-reviews-heading"><div className="verified-reviews-heading"><div><span className="eyebrow">FROM OUR CUSTOMERS</span><h2 id="customer-reviews-heading">Your words.<br/><em>Our pride.</em></h2><p>Verified orders. Customer-authorized 5/5 reviews publish automatically; other reviews are moderated.</p></div>{loaded&&(!unavailable||stats.total>0)&&<div className="verified-reviews-score"><strong>{stats.total?average.toFixed(1):"—"}<small>/5</small></strong><span aria-label="Average customer rating">{'★'.repeat(Math.round(average))}{'☆'.repeat(5-Math.round(average))}</span><p>{stats.total} approved order review{stats.total===1?'':'s'}</p></div>}</div>
    {cachedAt>0&&<p role="status">{unavailable?'Connection unavailable. ':''}Last verified snapshot · {new Date(cachedAt).toLocaleString('en-GB',{timeZone:'Asia/Karachi'})} PKT. Refresh for the latest approval status.</p>}
    {fullPage&&<div className="reviews-filter"><label>Search reviews<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Customer name or review"/></label><label>Rating<select value={stars} onChange={e=>setStars(e.target.value)}><option value="all">All ratings</option>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} stars</option>)}</select></label><span>{visible.length} shown{stats.total>100?' · latest 100 reviews':''}</span></div>}
    {visible.length>0?<div className="verified-reviews-grid">{visible.slice(0,fullPage?100:6).map(review=><article key={review.id}><div className="verified-review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</div><p>“{review.comment}”</p>{review.videoUrl&&<div><video controls playsInline preload="none" src={review.videoUrl} aria-label={"Video review by "+review.name} style={{width:"100%",maxHeight:360,borderRadius:8}}/><a href={review.videoUrl} target="_blank" rel="noopener noreferrer">Open review video ↗</a></div>}<footer><b>{review.name}</b><span>Verified order · {new Date(review.publishedAt).toLocaleDateString('en-GB',{timeZone:'Asia/Karachi',day:'2-digit',month:'short',year:'numeric'})}</span></footer></article>)}</div>:<p className="verified-reviews-empty">{!loaded?'Loading customer reviews…':unavailable?'Customer reviews are temporarily unavailable. Please check again shortly.':reviews.length?'No reviews match this search.':'Approved customer reviews will appear here.'}</p>}
    {!fullPage&&<a className="reviews-all-link" href="/bite-reviews">Explore Bite Reviews ↗</a>}
    {fullPage&&<section className="reviews-next"><div><h3>Your experience matters.</h3><p>Ordered from us? Open your private Bite Link after delivery to submit a verified review.</p><small>Bite Reviews shows approved website feedback. Google Maps reviews are separate.</small></div><div><a className="button navy" href={googleUrl||'https://maps.app.goo.gl/3siRfXwDEJ7xTChx6?g_st=ic'} target="_blank" rel="noopener noreferrer">{googleUrl?'Write a Google Review ↗':'Find us on Google Maps ↗'}</a><p>Google reviews are submitted by customers in their own Google account.</p></div></section>}
  </section>;
}

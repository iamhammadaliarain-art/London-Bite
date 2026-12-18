'use client';

import {useEffect,type ReactNode} from 'react';

// One passive, frame-coalesced native scroll controller. No touch interception.
export default function LuxuryMotion({children}:{children:ReactNode}){
 useEffect(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0;
  const nodes=Array.from(document.querySelectorAll<HTMLElement>('[data-luxury-parallax]'));
  const paint=()=>{
   frame=0;
   for(const node of nodes){
    if(preference.matches){node.style.removeProperty('transform');continue;}
    const rect=node.parentElement?.getBoundingClientRect();
    if(!rect||rect.bottom<0||rect.top>window.innerHeight)continue;
    const travel=Math.min(14,Math.max(-14,-rect.top*.035));
    node.style.transform='translate3d(0,'+travel+'px,0) scale(1.045)';
   }
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint);};
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  preference.addEventListener('change',schedule);
  const header=document.querySelector<HTMLElement>('.luxury-header');
  const measure=()=>{if(header)document.documentElement.style.setProperty('--luxury-header-height',header.offsetHeight+'px');};
  const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(measure);
  if(header)observer?.observe(header);
  measure();schedule();
  return()=>{observer?.disconnect();document.documentElement.style.removeProperty('--luxury-header-height');window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);preference.removeEventListener('change',schedule);cancelAnimationFrame(frame);nodes.forEach(node=>node.style.removeProperty('transform'));};
 },[]);
 return <>{children}</>;
}

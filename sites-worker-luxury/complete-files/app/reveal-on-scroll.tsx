'use client';
import {useEffect,useRef,type ReactNode} from 'react';
export default function RevealOnScroll({children,delay=0,className=''}:{children:ReactNode;delay?:number;className?:string}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const node=ref.current;
  if(!node||!('IntersectionObserver' in window))return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches||node.getBoundingClientRect().top<window.innerHeight)return;
  const show=()=>{node.removeAttribute('data-pending-reveal');observer.disconnect();};
  const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))show();},{rootMargin:'0px 0px -12px 0px',threshold:.03});
  node.style.setProperty('--reveal-delay',Math.min(delay,280)+'ms');
  node.setAttribute('data-pending-reveal','');
  observer.observe(node);
  const reduce=()=>{if(motion.matches)show();};
  motion.addEventListener('change',reduce);
  return()=>{observer.disconnect();motion.removeEventListener('change',reduce);node.removeAttribute('data-pending-reveal');};
 },[delay]);
 return <div ref={ref} className={'lb-scroll-reveal '+className}>{children}</div>;
}

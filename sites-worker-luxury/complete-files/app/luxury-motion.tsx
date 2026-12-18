'use client';

import {useEffect, type ReactNode} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

// One scroll/motion controller for the storefront. Normal touch scrolling is native.
export default function LuxuryMotion({children}:{children:ReactNode}) {
  useEffect(() => {
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let dispose=()=>{};
    let generation=0;
    const setup=async()=>{
      dispose(); const id=++generation;
      if(reduced.matches)return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.ticker.lagSmoothing(0);
      const context=gsap.context(()=>{
        document.querySelectorAll<HTMLElement>('[data-luxury-parallax]').forEach(node=>{
          gsap.to(node,{y: -18,ease:'none',scrollTrigger:{trigger:node.parentElement!,start:'top bottom',end:'bottom top',scrub:true}});
        });
      });
      // Desktop wheel smoothing only; native touch remains unchanged.
      let lenis: import('lenis').default|null=null;
      const desktop=window.matchMedia('(hover:hover) and (pointer:fine)');
      const ticker=(time:number)=>lenis?.raf(time*1000);
      const update=()=>ScrollTrigger.update();
      let frame=0;
      const refresh=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>ScrollTrigger.refresh());};
      const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(refresh);
      const surface=document.querySelector('.bite-store');
      if(surface)resize?.observe(surface);
      window.addEventListener('load',refresh);
      dispose=()=>{resize?.disconnect();window.removeEventListener('load',refresh);cancelAnimationFrame(frame);gsap.ticker.remove(ticker);lenis?.off('scroll',update);lenis?.destroy();context.revert();};
      if(desktop.matches){
        try{
          const {default:Lenis}=await import('lenis');
          if(id!==generation)return;
          lenis=new Lenis({syncTouch:false,smoothWheel:true,autoRaf:false,prevent:node=>!!node.closest('dialog, [data-native-scroll]')});
          lenis.on('scroll',update);
          gsap.ticker.add(ticker);
        }catch{gsap.ticker.remove(ticker);lenis?.destroy();lenis=null;/* Native scrolling is the safe fallback. */}
      }
      if(id===generation)refresh();
    };
    void setup();
    const changed=()=>void setup();
    reduced.addEventListener('change',changed);
    return()=>{generation++;reduced.removeEventListener('change',changed);dispose();};
  },[]);
  return <>{children}</>;
}

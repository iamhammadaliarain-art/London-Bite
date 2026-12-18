'use client';

import {useEffect,useRef,useState, type PointerEvent} from 'react';
import {ArrowRight, RotateCw} from 'lucide-react';

export default function LuxuryClub({member,onJoin}:{member:boolean;onJoin:()=>void}) {
  const [flipped,setFlipped]=useState(false);
  const tilt=useRef<HTMLDivElement>(null);
  const current=useRef({x:0,y:0});
  const target=useRef({x:0,y:0});
  const raf=useRef(0);
  const reduce=useRef(false);
  useEffect(()=>{
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>{reduce.current=mq.matches; if(mq.matches){cancelAnimationFrame(raf.current);current.current={x:0,y:0};tilt.current?.style.removeProperty('transform');}};
    update();mq.addEventListener('change',update);
    return()=>{mq.removeEventListener('change',update);cancelAnimationFrame(raf.current);};
  },[]);
  function tick(){
    const now=current.current,goal=target.current;
    now.x+=(goal.x-now.x)*.16;now.y+=(goal.y-now.y)*.16;
    tilt.current?.style.setProperty('transform',`rotateX(${now.x.toFixed(2)}deg) rotateY(${now.y.toFixed(2)}deg)`);
    if(Math.abs(now.x-goal.x)+Math.abs(now.y-goal.y)>.06)raf.current=requestAnimationFrame(tick);
    else{raf.current=0;if(!goal.x&&!goal.y)tilt.current?.style.removeProperty('transform');}
  }
  function move(e:PointerEvent<HTMLDivElement>){
    if(reduce.current||e.pointerType==='touch')return;
    const bounds=e.currentTarget.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(e.clientX-bounds.left)/bounds.width));
    const y=Math.max(0,Math.min(1,(e.clientY-bounds.top)/bounds.height));
    target.current={x:(.5-y)*16,y:(x-.5)*20};
    tilt.current?.style.setProperty('--glare-x',`${x*100}%`);
    tilt.current?.style.setProperty('--glare-y',`${y*100}%`);
    if(!raf.current)raf.current=requestAnimationFrame(tick);
  }
  function reset(){target.current={x:0,y:0};if(!reduce.current&&!raf.current)raf.current=requestAnimationFrame(tick);}
  return <div className="luxury-club-stage">
    <div className="luxury-card-perspective" onPointerMove={move} onPointerLeave={reset}>
      <div className="luxury-card-tilt" ref={tilt}>
        <div className={'luxury-card-flip'+(flipped?' is-flipped':'')}>
          <div className="luxury-card-face luxury-card-front" aria-hidden={flipped} onClick={()=>setFlipped(true)}>
            <span className="luxury-metal-grain" aria-hidden="true"/><span className="luxury-card-glare" aria-hidden="true"/>
            <div className="luxury-card-top"><img src="/assets/london-bite-logo.webp" alt="London Bite" width={76} height={64}/><span className="luxury-card-chip" aria-hidden="true"/></div>
            <div className="luxury-card-title"><span>LONDON BITE</span><strong>BITE CLUB</strong><small>Direct member · Rewards</small></div>
            <div className="luxury-card-perks"><strong>10% OFF · RS 1,000+</strong><span>Direct eligible food orders</span></div>
          </div>
          <div className="luxury-card-face luxury-card-back" aria-hidden={!flipped} inert={!flipped}>
            <span className="luxury-metal-grain" aria-hidden="true"/>
            <div className="luxury-card-stripe" aria-hidden="true"/>
            <div className="luxury-card-title"><strong>Member benefits</strong><small>Earn Bite Club points · 10% off eligible orders of Rs 1,000+</small><small>Free Muridke delivery on qualifying orders.</small></div>
            <button className="luxury-card-join" type="button" onClick={onJoin}>{member?'My Bite Club':'Join free'} <ArrowRight size={16}/></button>
          </div>
        </div>
      </div>
    </div>
    <button className="luxury-card-flip-btn" type="button" aria-pressed={flipped} onClick={()=>setFlipped(value=>!value)}><RotateCw size={16}/> {flipped?'Card front':'Flip card'}</button>
  </div>;
}

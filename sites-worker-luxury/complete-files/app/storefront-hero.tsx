'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Pause, Play } from 'lucide-react';
import type { Product } from '@/lib/pricing';
import { businessLocality, businessName } from '@/lib/business';

type HeroSlide = {id:string; label:string; title:string; accent:string; description:string; image:string; cutout?:boolean};
const slides:HeroSlide[] = [
  {id:'camden-peri', label:'Camden Peri', title:'Camden', accent:'Peri Peri', description:'Flame-grilled chicken with a peri peri kick.', image:'/assets/hero-burger.webp'},
  {id:'mayfair-beef', label:'Mayfair Beef', title:'Mayfair', accent:'Beef', description:'Smashed beef with house toppings.', image:'/assets/mayfair-beef.webp'},
  {id:'london-mighty', label:'London Mighty', title:'London', accent:'Mighty', description:'Two crispy chicken fillets with melted cheese, lettuce and sauce.', image:'/assets/hero-food/london-mighty.webp', cutout:true},
  {id:'soho-melt', label:'Soho Melt', title:'Soho', accent:'Melt', description:'The Pizza Burger, with crispy chicken and a cheesy pizza bun.', image:'/assets/menu-originals/soho-melt.jpeg'},
  {id:'london-salsa-wings', label:'Salsa Wings', title:'Salsa', accent:'Wings', description:'Crispy chicken wings tossed with salsa seasoning.', image:'/assets/menu-originals/salsa-wings.webp'},
  {id:'the-junior-bite', label:'Junior Bite', title:'Junior', accent:'Bite', description:'Bantu Patty Burger, four nuggets, small fries and a small juice.', image:'/assets/hero-food/junior-bite.webp', cutout:true},
  {id:'cheese-crust', label:'Cheese Crust Pizza', title:'Cheese Crust', accent:'Pizza', description:'A golden crust filled with melted cheese.', image:'/assets/hero-food/cheese-crust.webp', cutout:true},
  {id:'tender-chips', label:'Tender & Chips', title:'Tender', accent:'& Chips', description:'Crispy tenders, golden chips and sauce in one box.', image:'/assets/menu-originals/tenders-and-chips.jpeg'},
];

export default function StorefrontHero({products,onOrder,orderingReady}: {products:Product[];onOrder:(product:Product)=>void;orderingReady:boolean}) {
  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [hovering,setHovering]=useState(false);
  const frame=useRef(0);
  const start=useRef<{x:number;y:number}|null>(null);
  const ignoreTapUntil=useRef(0);
  const fineMotion=useRef<MediaQueryList|null>(null);
  const slide=slides[index];
  const product=products.find(item=>item.id===slide.id);
  const price=product?.available!==false?product?.variants.find(variant=>variant.available!==false)?.price:undefined;

  useEffect(()=>{
    fineMotion.current=window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setPlaying(!preference.matches&&!(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData);
    update();
    preference.addEventListener('change',update);
    return()=>{preference.removeEventListener('change',update);cancelAnimationFrame(frame.current);};
  },[]);

  useEffect(()=>{
    if(!playing||hovering)return;
    const timer=window.setTimeout(()=>{
      if(!document.hidden)setIndex(current=>(current+1)%slides.length);
    },7500);
    const resume=()=>{if(!document.hidden)setIndex(current=>(current+1)%slides.length);};
    document.addEventListener('visibilitychange',resume);
    return()=>{window.clearTimeout(timer);document.removeEventListener('visibilitychange',resume);};
  },[index,playing,hovering]);

  function select(next:number){
    setPlaying(false);
    setIndex((next+slides.length)%slides.length);
  }

  function tilt(event:PointerEvent<HTMLElement>){
    if(!fineMotion.current?.matches||event.pointerType==='touch')return;
    const stage=event.currentTarget;
    const {clientX,clientY}=event;
    cancelAnimationFrame(frame.current);
    frame.current=requestAnimationFrame(()=>{
      const bounds=stage.getBoundingClientRect();
      const x=(clientX-bounds.left)/bounds.width-.5;
      const y=(clientY-bounds.top)/bounds.height-.5;
      stage.style.setProperty('--stage-x',`${x*13}deg`);
      stage.style.setProperty('--stage-y',`${-y*12}deg`);
    });
  }

  function finishSwipe(event:PointerEvent<HTMLElement>){
    const point=start.current;
    start.current=null;
    if(event.pointerType!=='touch'||!point)return;
    const horizontal=point.x-event.clientX,vertical=point.y-event.clientY;
    const distance= Math.abs(horizontal)>Math.abs(vertical)*1.25 ? horizontal : 0;
    if(Math.abs(distance)>=32){
      ignoreTapUntil.current=Date.now()+350;
      select(index+Math.sign(distance));
    }
  }

  return <div className="hero-carousel" aria-label="Featured menu items" aria-roledescription="carousel"
    onFocusCapture={event=>{if(!(event.target as HTMLElement).closest("[data-playback]"))setPlaying(false);}}
    onPointerEnter={event=>{if(event.pointerType==='mouse')setHovering(true);}}
    onPointerLeave={()=>setHovering(false)}>
    <div className="hero-selector" aria-label="Choose featured item"
      onPointerDown={event=>{if(event.pointerType==='touch')start.current={x:event.clientX,y:event.clientY};}}
      onClickCapture={event=>{if(Date.now()<ignoreTapUntil.current){event.preventDefault();event.stopPropagation();}}}
      onPointerUp={finishSwipe} onPointerCancel={()=>{start.current=null;}}>
      <div className="hero-choices">
        {slides.map((item,i)=><button key={item.id} type="button" aria-pressed={i===index} onClick={()=>select(i)}>{item.label}</button>)}
      </div>
      <div className="hero-controls">
        <button type="button" aria-label="Previous featured item" onClick={()=>select(index-1)}><ArrowLeft size={16}/></button>
        <button type="button" data-playback aria-label={playing?'Pause featured items':'Play featured items'} onClick={()=>setPlaying(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>}</button>
        <button type="button" aria-label="Next featured item" onClick={()=>select(index+1)}><ArrowRight size={16}/></button>
      </div>
    </div>
    <section className="bite-hero" data-feature={slide.id} onPointerMove={tilt} onPointerLeave={event=>{
      cancelAnimationFrame(frame.current);
      event.currentTarget.style.removeProperty('--stage-x');
      event.currentTarget.style.removeProperty('--stage-y');
    }}>
      <div className="bite-hero-copy">
        <p className="bite-location"><MapPin size={15} aria-hidden="true"/> SA Gardens, Kala Shah Kaku</p>
        <h1 className="luxury-hero-title"><span><span>Every Bite,</span></span><span><span>A London Story.</span></span><span className="storefront-heading-location"> at {businessName} in {businessLocality}</span></h1><h2 className="luxury-feature-name" aria-live={playing?'off':'polite'}>{slide.title} <em>{slide.accent}</em></h2>
        <p>{slide.description}</p>
      </div>
      <div className="bite-hero-actions">
        {price!==undefined&&<strong className="camden-price">{(product?.variants.length??0)>1?'From ':''}Rs {price.toLocaleString('en-PK')}</strong>}
        {product&&price!==undefined&&orderingReady
          ? <button className="button red" onClick={()=>onOrder(product)}>Order {slide.label} <ArrowRight size={18} aria-hidden="true"/></button>
          : <a className="button red" href="/menu">Explore menu <ArrowRight size={18} aria-hidden="true"/></a>}
        <a className="bite-underlined" href="/announcements">Latest announcements</a>
      </div>
      <div className="bite-hero-visual">
        <div className="luxury-parallax" data-luxury-parallax><div className="hero-motion-layer" key={slide.id}>
          <div className="camden-arrival">
            {index===0
              ? <div className="camden-depth"><img src={slide.image} alt={`${slide.label} at ${businessName} in ${businessLocality}`}
                srcSet="/assets/hero-burger-768.webp 768w, /assets/hero-burger.webp 1536w"
                sizes="(max-width: 650px) 145vw, 1000px" fetchPriority="high" width={1536} height={1024}/></div>
              : slide.cutout
                ? <div className="feature-stage food-cutout">
                   <span className="food-light" aria-hidden="true"/>
                   <span className="food-orbit" aria-hidden="true"/>
                   <span className="food-shadow" aria-hidden="true"/>
                   <div className="food-float"><img src={slide.image} alt={`${slide.label} at ${businessName} in ${businessLocality}`} width={1080} height={780} decoding="async"/></div>
                  </div>
                : <div className="feature-stage"><span className="feature-shadow"/><span className="feature-frame"/>
                   <img src={slide.image} alt={`${slide.label} at ${businessName} in ${businessLocality}`} width={720} height={720}/></div>}
          </div>
        </div></div>
      </div>
      {index===0&&<ul className="camden-ingredients" aria-label="Camden Peri Peri ingredients">
        <li>Flame-grilled chicken</li><li>Crisp lettuce</li><li>Peri peri sauce</li>
      </ul>}
    </section>
  </div>;
}

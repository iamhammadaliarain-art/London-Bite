'use client';

import {ArrowRight} from 'lucide-react';
import {businessLocality,businessName} from '@/lib/business';

export default function StorefrontHero(){
 return <section className="editorial-hero" aria-labelledby="editorial-hero-title">
  <div className="editorial-hero-inner">
   <div className="editorial-hero-copy">
    <p className="editorial-locality">SA Gardens · Kala Shah Kaku · Muridke</p>
    <h1 id="editorial-hero-title" className="luxury-hero-title">
     <span><span>Every Bite,</span></span>
     <span><span><em>A London Story.</em></span></span>
     <span className="storefront-heading-location"> at {businessName} in {businessLocality}</span>
    </h1>
    <p className="editorial-subline">Smash burgers, golden crispy chicken and hot, cheesy pizzas. Your late-night favourites, made to order.</p>
    <a className="editorial-primary" href="/menu">Explore Menu <ArrowRight size={18} aria-hidden="true"/></a>
    <p className="editorial-hours">Open daily · 3 PM–3 AM PKT</p>
   </div>
   <figure className="editorial-hero-figure">
    <div className="editorial-hero-image"><img data-luxury-parallax src="/assets/hero-burger.webp" srcSet="/assets/hero-burger-768.webp 768w, /assets/hero-burger.webp 1536w" sizes="(max-width: 760px) 100vw, 66vw" alt="Camden Peri chicken burger by London Bite" width={1536} height={1024} fetchPriority="high" loading="eager" decoding="async" onError={event=>{const image=event.currentTarget;if(image.dataset.fallback){image.style.visibility='hidden';return;}image.dataset.fallback='1';image.removeAttribute('srcset');image.src='/assets/london-bite-logo.webp';image.style.objectFit='contain';}}/></div>
   </figure>
  </div>
 </section>;
}

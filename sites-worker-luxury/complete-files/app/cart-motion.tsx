'use client';

import type { ReactNode } from 'react';
import { LazyMotion, MotionConfig, m } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

const loadFeatures = () => import('./cart-motion-features').then(module => module.default);

export function CartMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user"><LazyMotion features={loadFeatures}>{children}</LazyMotion></MotionConfig>;
}

export function MenuQuantity({ id, name, quantity, onAdd, onRemove }: {
  id: string;
  name: string;
  quantity: number;
  onAdd: (button: HTMLButtonElement) => void;
  onRemove: () => void;
}) {
  return <span className="luxury-quantity-slot">{quantity > 0
        ? <m.div layoutId={id} transition={{ layout: { type: 'tween', duration: .32, ease: [0.16, 1, 0.3, 1] } }} className="menu-stepper">
            <button type="button" aria-label={`Remove one ${name}`} onClick={onRemove}><Minus size={15}/></button>
            <output aria-label={`${name} quantity`}>{quantity}</output>
            <button type="button" disabled={quantity>=30} aria-label={`Add one ${name}`} onClick={event=>onAdd(event.currentTarget)}><Plus size={15}/></button>
          </m.div>
        : <m.button layoutId={id} transition={{ layout: { type: 'tween', duration: .32, ease: [0.16, 1, 0.3, 1] } }}
            type="button" className="add-btn" onClick={event=>onAdd(event.currentTarget)} aria-label={`Add ${name}`}>
            Add <Plus size={16}/>
          </m.button>}</span>;
}

export function sendToBag(_source: HTMLButtonElement, _image: string) {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelector('.site-header .cart-btn')?.animate(
    [{opacity:.72},{opacity:1}], {duration:420,easing:'cubic-bezier(.16,1,.3,1)'}
  );
}

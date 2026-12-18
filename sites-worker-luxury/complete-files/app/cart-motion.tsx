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
        ? <m.div layoutId={id} transition={{ layout: { type: 'spring', stiffness: 460, damping: 35 } }} className="menu-stepper">
            <button type="button" aria-label={`Remove one ${name}`} onClick={onRemove}><Minus size={15}/></button>
            <output aria-label={`${name} quantity`}>{quantity}</output>
            <button type="button" disabled={quantity>=30} aria-label={`Add one ${name}`} onClick={event=>onAdd(event.currentTarget)}><Plus size={15}/></button>
          </m.div>
        : <m.button layoutId={id} transition={{ layout: { type: 'spring', stiffness: 460, damping: 35 } }}
            type="button" className="add-btn" onClick={event=>onAdd(event.currentTarget)} aria-label={`Add ${name}`}>
            Add <Plus size={16}/>
          </m.button>}</span>;
}

export function sendToBag(source: HTMLButtonElement, image: string) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) navigator.vibrate?.(15);
  const target = document.querySelector('.site-header .cart-btn');
  if (!target || !Element.prototype.animate) return;

  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const x = from.left + from.width / 2;
  const y = from.top + from.height / 2;
  const dx = to.left + to.width / 2 - x;
  const dy = to.top + to.height / 2 - y;
  const thumb = document.createElement('img');
  thumb.className = 'bag-flight';
  thumb.src = image;
  thumb.alt = '';
  thumb.setAttribute('aria-hidden', 'true');
  thumb.style.left = `${x-24}px`;
  thumb.style.top = `${y-24}px`;
  document.body.appendChild(thumb);
  const animation = thumb.animate([
    { transform: 'translate(0,0) scale(1)', opacity: .95 },
    { transform: `translate(${dx*.43}px,${dy*.55-38}px) scale(.8)`, opacity: .93, offset: .58 },
    { transform: `translate(${dx}px,${dy}px) scale(.25)`, opacity: 0 },
  ], { duration: 460, easing: 'cubic-bezier(.2,.67,.22,1)' });
  void animation.finished.then(()=>thumb.remove(),()=>thumb.remove());
}

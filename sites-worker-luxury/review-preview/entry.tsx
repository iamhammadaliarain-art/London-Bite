import React from 'react';
import {createRoot} from 'react-dom/client';
import '../app/globals.css';
import '../app/card-experience.css';
import '../app/bite-design.css';
import '../app/storefront-motion.css';
import '../app/storefront-camden.css';
import '../app/december-2026.css';
import '../app/storefront-winter.css';
import FestiveTheme from '../app/FestiveTheme';
import Storefront from '../app/storefront';
import {menuSections} from '../lib/menu-sections';

// This separate review-only application never sends an order or customer data.
const url=new URL(location.href);
const section=menuSections.find(item=>item.slug===url.searchParams.get('category'));
const menuOnly=url.searchParams.get('page')==='menu';
document.addEventListener('click',event=>{
 const a=(event.target as Element)?.closest<HTMLAnchorElement>('a[href]');
 if(!a||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||a.target==='_blank')return;
 const link=new URL(a.href,location.href);
 if(link.origin!==location.origin||link.pathname===location.pathname)return;
 event.preventDefault();
 if(link.pathname==='/'||link.pathname==='/menu'||link.pathname.startsWith('/menu/')){
  const next=new URL(location.pathname,location.origin);
  if(link.pathname.startsWith('/menu'))next.searchParams.set('page','menu');
  const category=link.pathname.split('/')[2];if(category)next.searchParams.set('category',category);
  if(link.searchParams.has('deal'))next.searchParams.set('deal','1');
  next.hash=link.hash;
  location.assign(next.href);
 }else{
  window.open('https://londonbite.com'+link.pathname+link.search+link.hash,'_blank','noopener,noreferrer');
 }
});
document.addEventListener('submit',event=>{const form=event.target as HTMLFormElement;if(form.classList.contains('lb-quick-search')){event.preventDefault();const next=new URL(location.pathname,location.origin);next.searchParams.set('page','menu');next.searchParams.set('q',String(new FormData(form).get('q')||''));location.assign(next.href);}});
createRoot(document.getElementById('root')!).render(<><FestiveTheme/><div style={{position:'relative',zIndex:1,padding:'8px 16px',font:'12px Arial,sans-serif',background:'#f6f2ea',color:'#141518',textAlign:'center',borderBottom:'1px solid #d7d3ca'}}>Design preview · menu snapshot · no orders, payments or account changes are transmitted. Confirmation is a local demonstration.</div><Storefront menuOnly={menuOnly} initialCategory={section?.category||'All'} categoryDescription={section?.description}/></>);

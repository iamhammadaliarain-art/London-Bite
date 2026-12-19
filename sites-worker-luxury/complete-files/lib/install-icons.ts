import {isFestiveSeasonActive} from './festive-season';

export function installIcons(now = Date.now()) {
 const christmas = isFestiveSeasonActive(now);
 return {
  favicon: christmas ? '/december-2026/install-192.png' : '/assets/app-icon-192.png',
  apple: christmas ? '/december-2026/install-apple-180.png' : '/assets/app-icon-192.png',
  manifest: christmas ? [
   {src:'/december-2026/install-192.png',sizes:'192x192',type:'image/png',purpose:'any'},
   {src:'/december-2026/install-512.png',sizes:'512x512',type:'image/png',purpose:'any'},
   {src:'/december-2026/install-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'},
  ] : [
  {
    "src": "/assets/app-icon-192.png",
    "sizes": "192x192",
    "type": "image/png",
    "purpose": "any"
  },
  {
    "src": "/assets/app-icon-512.png",
    "sizes": "512x512",
    "type": "image/png",
    "purpose": "any maskable"
  }
],
 };
}

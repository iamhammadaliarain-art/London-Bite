'use client';
import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import variants from '@/lib/menu-image-variants.json';

type Variant = {src:string;width:number;height:number};
const photos:Record<string,Variant[]> = variants;
const fallback = '/assets/london-bite-logo.webp';
const preloadCache = new Set<string>();
export function preloadMenuImages(paths:string[]) {
  if(typeof window==='undefined')return;
  for(const original of paths.slice(0,4)){
    const matches=photos[original];
    const src=matches?.[0]?.src||original;
    if(!src||preloadCache.has(src))continue;
    if(preloadCache.size>=40)preloadCache.clear();
    preloadCache.add(src);
    const image=new Image();
    image.decoding='async';image.fetchPriority='low';
    image.src=src;
  }
}
type Props=Omit<ImgHTMLAttributes<HTMLImageElement>,'src'|'srcSet'|'loading'|'decoding'|'onError'>&{src:string;priority?:boolean;full?:boolean};
export default function MenuImage({src,priority=false,full=false,sizes,className='',alt='',...rest}:Props){
 const [failed,setFailed]=useState(false),[unavailable,setUnavailable]=useState(false),[loaded,setLoaded]=useState(false);
 const ref=useRef<HTMLImageElement>(null);
 const matches=photos[src]||[];
 const selected=full?matches.at(-1):matches[0];
 const source=failed?fallback:selected?.src||src||fallback;
 const responsive=!failed&&matches.length>1?matches.map(v=>v.src+' '+v.width+'w').join(', '):undefined;
 useEffect(()=>{const image=ref.current;if(image?.complete&&image.naturalWidth)setLoaded(true);},[]);
 return <span className={'lb-menu-photo '+(loaded?'is-decoded ':'')+(failed?'is-fallback ':'')+className} data-photo={unavailable?'unavailable':'available'}>
  {!unavailable&&<img {...rest} ref={ref} alt={alt} src={source} srcSet={responsive} sizes={sizes||'(max-width: 760px) 46vw, (max-width: 1200px) 30vw, 23vw'} width={selected?.width||rest.width||480} height={selected?.height||rest.height||360} fetchPriority={priority?'high':'auto'} loading={priority?'eager':'lazy'} decoding="async" onLoad={event=>{const img=event.currentTarget;void img.decode().catch(()=>{}).finally(()=>setLoaded(true));}} onError={()=>{if(failed||source===fallback){setUnavailable(true);setLoaded(true);}else{setLoaded(false);setFailed(true);}}}/>}
  {unavailable&&<span className="lb-photo-unavailable" role="img" aria-label={alt||'London Bite'}>London Bite</span>}
 </span>;
}

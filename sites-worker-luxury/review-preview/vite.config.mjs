import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
const worker=resolve(import.meta.dirname,'..');
const preview=import.meta.dirname;
export default defineConfig({
 root:preview,base:'/luxury-preview/',publicDir:false,
 resolve:{alias:[{find:'next/navigation',replacement:resolve(preview,'navigation.ts')},{find:'@/lib/client',replacement:resolve(preview,'preview-client.ts')},{find:'@',replacement:worker}]},
 plugins:[
  {name:'review-only-safety',enforce:'pre',
   resolveId(id,importer){if(importer?.endsWith('/app/storefront.tsx')&&['./management','./install-app','./storefront-reviews-link','./order-contact'].includes(id)){
    if(id==='./storefront-reviews-link')return resolve(preview,'review-proof.tsx');
    return resolve(preview,'disabled.tsx');
   }},
   transform(code,id){
    if(!id.startsWith(worker)||id.includes('node_modules')||/review-preview\/vite.config/.test(id))return;
    if(/\.(tsx?|json|css)$/.test(id)){
     let result=code.replace(/(?<![\w/])\/assets\//g,'https://londonbite.com/assets/').replaceAll('https://londonbite.com/assets/menu-optimized/','/luxury-preview/menu-optimized/').replaceAll('/december-2026/','https://londonbite.com/december-2026/');
     // Never embed payment account identifiers in the public review artifact.
     if(id.endsWith('/lib/defaults.ts')){
      result=result.replace(/onlineAccounts:\[[^\n]*?\],/,'onlineAccounts:[],').replace("paymentMethods:['Cash on Delivery / Collection','Online Payment']","paymentMethods:['Cash on Delivery / Collection']");
     }
     if(id.endsWith('/app/storefront.tsx')){
      result=result.replace(/fetch\(`\/api\/store\?action=track[^,]+,\{cache:'no-store'\}\)/g,"Promise.resolve(new Response(JSON.stringify({error:'Tracking is disabled in this design preview.'}),{status:403}))");
      result=result.replace(/location\.replace\('\/menu#deals'\)/g,"location.replace(location.pathname+'?page=menu#deals')");
     }
     if(id.endsWith('.css')){
      result=result.replace(/@import url\(['"]https:\/\/fonts\.googleapis\.com[^\n]+;/g,'');
      result=result.replace(/\/fonts\/([\w.-]+\.woff2)/g,(_,name)=>'data:font/woff2;base64,'+readFileSync(resolve(worker,'public/fonts',name)).toString('base64'));
     }
     return result;
    }
   }
  },react()
 ],
 build:{outDir:resolve(worker,'review-preview-output'),emptyOutDir:true,minify:true,sourcemap:false}
});

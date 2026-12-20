// Run with node scripts/check-iphone-preview.mjs [private-build-directory]
// No credentials, writes, orders or iPOS calls. Private source stays outside this repository.
import {resolve4, resolve6, resolveCname} from 'node:dns/promises'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
const dir=process.argv[2]
if (dir) {
 const read=name=>readFile(join(dir,name),'utf8')
 const page=await read('index.html'), season=await read('season.js')
 const manifest=JSON.parse(await read('manifest.webmanifest'))
 assert.equal(manifest.display,'standalone')
 assert.equal(manifest.scope,'/')
 assert.match(page,/apple-touch-icon/)
 assert.match(page,/themes=\['London Blue','After Dark'\]/)
 assert.match(page,/Every Bite, A London Story/)
 assert.match(page,/allergy\(\).*type=checkbox required.*Place demo order/)
 assert.match(season,/booking@londonbite\.com/)
 assert.match(season,/Shop 9, Faisal Block, SA Gardens, Kala Shah Kaku/)
 const ctx={}
 runInNewContext(season.split('const plain=')[0],ctx)
 assert.equal(ctx.seasonal(Date.parse('2026-12-31T18:59:59Z')),true)
 assert.equal(ctx.seasonal(Date.parse('2026-12-31T19:00:00Z')),false)
 for (const item of manifest.icons) assert((await readFile(join(dir,item.src))).length>0)
 console.log('Install metadata, branding, checkout notices and Pakistan cutoff passed')
} else {
 const host='app.londonbite.com'
 const results=await Promise.allSettled([resolveCname(host),resolve4(host),resolve6(host)])
 const addresses=results.flatMap(r=>r.status==='fulfilled'?r.value:[])
 assert(addresses.length,'No DNS result for '+host)
 console.log(host,addresses)
 const response=await fetch('https://'+host+'/',{redirect:'manual',signal:AbortSignal.timeout(12000)})
 console.log('HTTPS status',response.status)
 assert(response.status<400||[401,403].includes(response.status),'Unexpected HTTP response')
 if(response.status!==200) console.log('Access gate or redirect. Verify app after owner sign-in.')
 else assert.match(await response.text(),/London Bite/i)
}

// Local fixtures only. The caller creates equivalent matches and authenticates
// the two participants, so the benchmark never logs or persists a credential.
import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {cpus} from 'node:os'

function systemTime(){
  const times=cpus().map(c=>c.times)
  const total=times.reduce((n,t)=>n+t.user+t.sys+t.nice+t.idle+t.irq,0)
  return [total,times.reduce((n,t)=>n+t.idle,0)]
}
function busy([start,unused]){
  const [end,idle]=systemTime()
  if(end<=start)return null
  return Math.round(100*(1-(idle-unused)/(end-start)))
}

const percentile=(a,p)=>[...a].sort((a,b)=>a-b)[Math.ceil(a.length*p)-1]
export function summarize(samples){
  const groups=Map.groupBy(samples,row=>[row.page,row.cache,row.site].join('/'))
  const results=[]
  for(const [key,rows] of groups){
    const row={key,n:rows.length,errors:rows.filter(r=>r.failed?.length||r.problems?.length).length}
    for(const field of ['response','interactive','load','fcp','ready','bytes','fontBytes','document','busy']){
      const a=rows.map(obj=>obj[field]).filter(Number.isFinite)
      if(!a.length)continue
      row[field]=percentile(a,.5)
      if(['response','interactive','load','fcp','ready'].includes(field))row[field+'95']=percentile(a,.95)
    }
    results.push(row)
  }
  return results.sort((a,b)=>a.key.localeCompare(b.key))
}

export async function compare({sites,executablePath,pages=['index','game','map'],rounds=9,out,log=console.log,viewport={width:1440,height:936}}){
  for(const {origin} of sites)assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/)
  const browser=await chromium.launch({executablePath,headless:true,
    args:['--disable-background-networking','--disable-sync','--no-default-browser-check','--mute-audio',
      '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
  const samples=[],version=browser.version()
  const extract=()=> {
    const n=performance.getEntriesByType('navigation')[0]
    const resources=performance.getEntriesByType('resource').filter(r=>r.name.startsWith(location.origin+'/'))
    const scripts=resources.filter(e=>/\.(js|css)$/.test(new URL(e.name).pathname))
    const timing={
      response:Math.round(n.responseStart),interactive:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),
      fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime)||null,
      ready:Math.round(performance.getEntriesByName('buffalo-fonts-ready')[0]?.startTime)||null,
      fontBytes:resources.filter(e=>/\.(woff2?|otf|ttf)$/i.test(new URL(e.name).pathname))
        .reduce((a,b)=>a+b.transferSize,0),
      fonts:resources.filter(e=>/\.woff2$/i.test(new URL(e.name).pathname)).map(r=>[new URL(r.name).pathname,r.transferSize]),
      bytes:resources.reduce((a,b)=>a+b.transferSize,n.transferSize),document:n.transferSize,
      scripts:scripts.length,assets:resources.length,
      slow:resources.filter(r=>r.duration>=40).sort((a,b)=>b.duration-a.duration).slice(0,6)
        .map(r=>[new URL(r.name).pathname,Math.round(r.duration),r.transferSize])
    }
    return timing
  }
  try{
    for(const pageId of pages){
      for(let i=0;i<rounds;i++){
        // Rotate first position as well as direction. With three sites
        // a six-round block covers all six possible visit orders.
        const n=Math.floor(i/2)%sites.length
        const batch=sites.slice(n).concat(sites.slice(0,n))
        for(const target of i%2?batch.reverse():batch){
          const {site,origin,cookies}=target
          const ctx=await browser.newContext({locale:'zh-CN',viewport,serviceWorkers:'block'})
          try{
            await ctx.addCookies(Object.entries(cookies).map(([name,value])=>({name,value,url:origin})))
            await ctx.addInitScript(()=>{
              performance.setResourceTimingBufferSize(8192)
              addEventListener('load',()=>{
                document.fonts.ready.then(()=>performance.mark('buffalo-fonts-ready'))
              },{once:true})
            })
            const page=await ctx.newPage()
            const cdp=await ctx.newCDPSession(page)
            await cdp.send('Network.enable')
            // Using page.route for this would disable the HTTP cache. Keep it
            // enabled for both versions and block all off-site legacy assets.
            await cdp.send('Network.setBlockedURLs',{urls:['https://*','http://*.com/*','http://*.org/*','http://*.jp/*','http://*.net/*','http://*.gay/*']})
            const failed=new Set(),problems=[]
            page.on('response',r=>{
              if(r.url().startsWith(origin+'/')&&r.status()>=400)failed.add(r.status()+' '+new URL(r.url()).pathname)
            })
            page.on('pageerror',err=>problems.push(err.name))
            const path='/'+pageId+'.php'
            for(const cache of ['cold','warm']){
              const cpu=systemTime()
              failed.clear()
              problems.length=0
              const res=await page.goto(origin+path,{waitUntil:'load',timeout:45000})
              if(!res||res.status()!==200||new URL(res.url()).pathname!==path)throw Error('Not the expected '+site+' page: '+path)
              await page.waitForFunction(()=>performance.getEntriesByType('navigation')[0]?.loadEventEnd>0&&performance.getEntriesByName('buffalo-fonts-ready').length>0)
              await page.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length>0,null,{timeout:1700}).catch(()=>{})
              const ok=await page.evaluate(id=>!!document.title&&!/MySQL Query Error|Fatal error|SQLSTATE|Access Denied/i.test(document.body.innerText)&&
                (id==='game'?!!document.getElementById('gamecmd'):id==='index'?!!document.forms.togame:
                id==='valid'?!!document.forms.valid:id==='itemhelp'?document.querySelectorAll('tr').length>1000:document.body.innerText.length>70),pageId)
              assert(ok,'Unusable page '+pageId+' for '+site)
              const metrics=await page.evaluate(extract)
              samples.push({page:pageId,cache,site,round:i+1,...metrics,busy:busy(cpu),failed:[...failed],problems:[...problems]})
            }
          }finally{await ctx.close()}
        }
        if(out)writeFileSync(out,JSON.stringify({version,viewport,rounds,samples,summary:summarize(samples)},null,2))
      }
      log(summarize(samples.filter(r=>r.page===pageId)).map(row=>[row.key,row.n,row.response,row.interactive,row.load,row.load95,row.fcp,row.ready,row.bytes,row.fontBytes,row.busy,row.errors].join(' ')).join('\n'))
    }
    return {version,viewport,rounds,samples,summary:summarize(samples)}
  }finally{await browser.close()}
}

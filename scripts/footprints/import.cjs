const {chromium}=require('playwright'), assert=require('node:assert/strict');
const base=(process.env.LIVE?'https://page.cocy.io':'http://127.0.0.1:8937')+'/footprints/'
;(async()=>{
const b=await chromium.launch({args:['--no-proxy-server']})
try{
 const p=await b.newPage({viewport:{width:390,height:770},timezoneId:'Asia/Seoul'})
 const errors=[],calls=[]
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(10000)
 await p.route('**/*',r=>{let url=r.request().url();calls.push(url);return url.startsWith(base)||url.endsWith('workers.dev/board')?r.continue():r.abort()})
 await p.goto(base,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#rankboard-landing .yrow')
 console.log('board Y',await p.locator('#rankboard-landing').evaluate(el=>el.getBoundingClientRect().top))
 await p.click('#demo');await p.waitForSelector('#newlog')
 await p.evaluate(()=>{window.updates=[];new MutationObserver(()=>updates.push(document.querySelector('#err').innerText)).observe(document.querySelector('#err'),{childList:true,subtree:true})})
 const file=p.waitForEvent('filechooser');await p.click('#newlog')
 const semanticSegments=[];
 function add(d,h,hours,lat,lon){const start=Date.UTC(2025,2,d,h-9);semanticSegments.push({startTime:new Date(start).toISOString(),endTime:new Date(start+hours*36e5).toISOString(),visit:{topCandidate:{placeLocation:'geo:'+lat+','+lon}}})}
 for(let i=1;i<18;i++)add(i,1,3,37.56,126.97)
 add(18,10,16,34.69,135.50);add(19,15,5,37.56,126.97)
 const data={semanticSegments,padding:'한글'.repeat(900000)}
 await (await file).setFiles({name:'s.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
 await p.waitForSelector('#rankbtn')
 const statuses=await p.evaluate(()=>updates)
 console.log('progress',statuses.slice(-6),'stats',await p.locator('#totals b').allTextContents())
 assert(statuses.some(x=>x.includes('오사카')))
 assert.equal(await p.locator('#totals b').nth(2).innerText(),'1')
 assert(!calls.some(url=>url.includes('cartocdn')||url.includes('relay.cocy.io')))
 assert.deepEqual(errors,[])
 console.log('PASS: sample -> 5MB semantic segment, progress and overnight stay')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

// Start static server on public/; NODE_PATH must contain playwright. No live API writes.
const {chromium}=require('playwright'), assert=require('node:assert/strict')
const base='http://127.0.0.1:8937/footprints/'
const locations=[]
function log(day,h,lat,lon){
  const d=new Date(Date.UTC(2026,2,day,h-9))
  locations.push({timestamp:d.toISOString(),latitudeE7:lat*1e7,longitudeE7:lon*1e7})
}
for(let i=1;i<24;i++)log(i,2,37.56,126.97)
log(23,6,37.56,126.97);log(23,9,34.69,135.5);log(23,18,34.69,135.5);log(24,4,34.69,135.5);log(24,21,37.56,126.97)
const fixture={name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({locations}))}
;(async()=>{
 const browser=await chromium.launch()
 try{
  const p=await browser.newPage({viewport:{width:390,height:800},timezoneId:'Asia/Seoul',permissions:['clipboard-read','clipboard-write']})
  p.setDefaultTimeout(5000)
  let api=[], payload, saved=false, ok=false, state='normal', at=Date.now()-3000, errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('**/*',r=>{
    const req=r.request(),url=new URL(req.url()), k=url.pathname
    if(req.url().startsWith(base))return r.continue()
    const json=(v,status=200)=>r.fulfill({status,headers:{'Access-Control-Allow-Origin':'*'},json:v})
    if(url.host==='relay.cocy.io'){
      assert.equal(req.method(),'POST')
      payload=req.postDataJSON()
      assert.deepEqual(Object.keys(payload).sort(),['days','km','tier','title','userId','years'])
      saved=ok
      if(ok)at+=1000
      return ok?json({success:true,updated:true,bestTier:payload.tier}):json({success:false},503)
    }
    if(url.host.includes('fp-league-cache')){
      api.push(k)
      if(state==='offline')return r.abort()
      if(k==='/mine'){
        assert.match(req.postData(),/^[0-9a-f]{64}$/)
        return json({at,record:saved?{pos:107,total:107,league:1,km:payload.km,tier:payload.tier}:null})
      }
      return json({at:state==='expired'?at-3610000:at,total:saved?107:106,leagues:Object.fromEntries([0,1,3,5,10].map(n=>[n,{total:n===1?(saved?107:106):0,top:n===1?[{tier:8,km:456789,nickname:'<i>fake</i>'}]:[],scores:n===1?[[8,456789,106],...(saved?[[payload.tier,payload.km,1]]:[])]:[]}]))})
    }
    return r.abort()
  })
  const go=()=>p.goto(base+'?league=3',{waitUntil:'domcontentloaded'})
  const importLog=async()=>{await p.setInputFiles('#file',fixture);await p.waitForSelector('#rankbtn')}
  await go();await p.waitForSelector('[data-group="3"][aria-pressed=true]')
  assert.deepEqual(api,['/board'])
  await importLog()
  assert.equal(await p.locator('.yrow span i').count(),0)
  assert.match(await p.innerText('#ydisplay'),/예상 순위.*#107/)
  await p.click('#cardBtn');await p.click('#ycopy')
  const clip=await p.evaluate(()=>navigator.clipboard.readText())
  assert.equal(clip.split('\n').at(-1),'https://page.cocy.io/footprints/?league=1')
  assert(!/fp_|오사카|2026/.test(clip))
  await p.click('#ycard form button')
  await p.click('#rankbtn')
  const preview=await p.innerText('#rankpayload')
  await p.click('#rankcancel');await p.click('.ytrip')
  await p.click('#rankbtn');assert.equal(preview,await p.innerText('#rankpayload'))
  assert(!payload)
  await p.click('#rankconfirm');await p.waitForSelector('#rankresult')
  assert.match(await p.innerText('#rankresult'),/실패/)
  ok=true;await p.click('#rankbtn');await p.click('#rankconfirm');await p.waitForSelector('#rankresult')
  assert.match(await p.innerText('#ydisplay'),/대기/)
  await p.click('#rankboard .refreshBoard');await p.waitForSelector('#rankboard .pinned')
  assert.match(await p.innerText('#ydisplay'),/등록 순위.*#107/)
  await go();await p.waitForSelector('.pinned')
  assert.match(await p.innerText('.pinned'),/#107/)
  state='expired';await go();await importLog()
  assert(!/#[0-9]/.test(await p.innerText('#ydisplay')))
  state='offline';await go();await importLog()
  await p.click('#cardBtn');await p.waitForSelector('#ysave:enabled')
  assert.deepEqual(errors,[])
  console.log('PASS: opt-in, offline/expired, registration failure, pending, 107th, reload, full log, challenge link')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

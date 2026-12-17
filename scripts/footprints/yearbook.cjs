const {chromium}=require('playwright'),assert=require('node:assert/strict');
const live=process.env.LIVE,base=live?'https://page.cocy.io':'http://127.0.0.1:8937';
const testData={locations:[]}
function log(d,h,lat,lng){testData.locations.push({timestamp:new Date(Date.UTC(2026,2,d,h-9)).toISOString(),latitudeE7:lat*1e7,longitudeE7:lng*1e7})}
for(let i=1;i<24;i++)log(i,2,37.56,126.97)
log(23,6,37.56,126.97); log(23,9,34.69,135.5);log(23,18,34.69,135.5);log(24,4,34.69,135.5);log(24,21,37.56,126.97)
;(async()=>{let b=await chromium.launch({args:['--no-proxy-server']})
try{
for(const [loc,width] of [['',390],['en/',320],['tw/',1280]]){
const page=await b.newPage({viewport:{width,height:800},isMobile:true,hasTouch:true,timezoneId:'Asia/Seoul'})
const err=[],calls=[],writes=[],texts=[];
page.setDefaultTimeout(7000)
page.on('pageerror',e=>{console.error(e.message,e.stack?.slice(0,175));err.push(e.message)})
await page.addInitScript(()=>{window.cardTexts=[];const f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(...args){if(this.canvas.width===900)cardTexts.push(args[0]);return f.apply(this,args)}})
let down=false
await page.route('**/*',r=>{
 const url=new URL(r.request().url());calls.push(url.host+url.pathname)
 if(url.host==="relay.cocy.io"){assert.equal(r.request().method(),'POST');writes.push(JSON.parse(r.request().postData()));return r.fulfill({status:200,json:{success:true,updated:true,bestTier:3},headers:{'Access-Control-Allow-Origin':'*'}})}
 if(url.host.includes('fp-league-cache')){
 if(down)return r.abort()
 if(live||process.env.REAL)return r.continue();
 return r.fulfill({headers:{'Access-Control-Allow-Origin':'*'},json:{at:Date.now(),total:22,leagues:Object.fromEntries([0,1,3,5,10].map(n=>[n,{total:n===1?22:0,top:n===1?[{tier:8,km:456789,nickname:'<b>AAA</b>'}]:[],scores:n===1?[[8,456789,22]]:[]}]))}})
 }
 if(url.origin===base&&url.pathname.startsWith('/footprints/'))return r.continue()
 return r.abort()
})
const go=()=>page.goto(base+'/footprints/'+loc,{waitUntil:'domcontentloaded'})
const fit=async()=>{const dims=await page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);assert.equal(dims[0],dims[1])}
await go()
await page.waitForSelector('#rankboard-landing [data-group="1"]'); await fit()
await page.tap('#rankboard-landing [data-group="0"]')
await page.tap('#demo');await page.waitForSelector('#totals b')
console.log(loc,width,await page.locator('#totals b').allTextContents(),await page.locator('#book h2').innerText())
assert.deepEqual(await page.locator('#totals b').allTextContents(),['4','5','8','34'])
assert(!await page.isVisible('#rankbtn'));await fit()
assert(!calls.some(u=>u.includes('carto')));assert.equal(writes.length,0)
await page.selectOption('#year','2026');assert.equal(await page.locator('#totals b').nth(2).innerText(),'4')
await page.tap('#travelTabs button:nth-child(2)');await page.tap('#travelTabs button:nth-child(3)');assert.equal(await page.locator('.ytrip').count(),4)
await page.tap('#cardBtn');await page.waitForSelector('#ysave:enabled');assert(!/202[56]|서울|오사카|일본|Japan|Korea/.test((await page.evaluate(()=>cardTexts)).join(' ')));await page.tap('#ycard form button')
await page.tap('#routes button:first-child');await page.waitForSelector('#atlas[open] #map');assert(await page.locator('#map').evaluate(c=>c.width>0))
await go()
await page.setInputFiles('#file',{name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(testData))})
await page.waitForSelector('#rankbtn');await fit()
console.log(await page.locator('#ydisplay').innerText(),await page.locator('#totals b').allTextContents())
assert.deepEqual(await page.locator('#totals b').allTextContents(),['1','1','1','2'])
await page.tap('#cardBtn');await page.waitForSelector('#ysave:enabled');assert((await page.evaluate(()=>cardTexts)).some(x=>x.includes('#')));await page.tap('#ycard form button')
await page.tap('#rankbtn');await page.fill('#ranknick','Fixture');await fit();assert.equal(writes.length,0)
await page.tap('#rankconfirm');await page.waitForSelector('#rankresult');assert.equal(writes.length,1);assert.deepEqual(Object.keys(writes[0]).sort(),['days','km','nickname','tier','title','userId','years'])
down=true;await go();await page.tap('#demo');await page.waitForSelector('#totals');await page.tap('#cardBtn');await page.waitForSelector('#ysave:enabled')
assert.deepEqual(err,[]);await page.close()
}
console.log('PASS')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

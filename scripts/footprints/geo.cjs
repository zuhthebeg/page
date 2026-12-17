const fs=require('node:fs'), assert=require('node:assert/strict')
const dir=__dirname+'/../../public/footprints/'
global.window={}
global.fetch=async()=>({json:async()=>JSON.parse(fs.readFileSync(dir+'regions.json'))})
require(dir+'geography.js')
;(async()=>{
 const {code,load,stops}=window.FPGeo
 await load()
 for(const [lat,lng,c] of [[37.566,126.97,'KR'],[34.69,135.5,'JP'],[25.05,121.53,'TW'],[48.85,2.35,'FR'],[47.6,7.8,'DE'],[47.55,7.59,'CH'],[0,-140,'']])assert.equal(code({lat,lng}),c,lat+','+lng)
 const h={lat:37.566,lng:126.97}
 const pts=[[0,h.lat,h.lng],[1,35.68,139.7],[1.7,35.68,139.7],[5,25.04,121.55],[10,25.04,121.55],[17,h.lat,h.lng]].map(([t,lat,lng])=>({lat,lng,t:t*3600000}))
 assert.deepEqual(stops(pts,0,5,h,(a,b)=>110*Math.hypot(a.lat-b.lat,a.lng-b.lng),()=>null,t=>Math.floor(t/86400000)).map(s=>s.cc),['TW'])
 console.log('World Atlas + 42 min connection excluded, stay retained')
})()

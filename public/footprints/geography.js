/* World Atlas 2.0.2, Natural Earth. Lookups never transmit a point. */
window.FPGeo = (() => {
  let ready, grid;
  function build([transform, arcs, features]) {
    const [sx,sy]=transform.scale, [tx,ty]=transform.translate;
    const paths=arcs.map(arc=>{
      let x=0,y=0;
      return arc.map(([dx,dy])=>[(x+=dx)*sx+tx,(y+=dy)*sy+ty]);
    });
    const index=new Map();
    for(const f of features) for(const poly of f.type==='Polygon'?[f.arcs]:f.arcs){
      const rings=poly.map(r=>r.flatMap(k=>k<0?paths[~k].slice().reverse():paths[k]));
      let w=180,e=-180,n=-90,s=90;
      for(const [x,y] of rings[0]){w=Math.min(w,x);e=Math.max(e,x);s=Math.min(s,y);n=Math.max(n,y)}
      const item={rings,w,e,n,s,id:f.id};
      for(let i=Math.floor(w/5);i<=Math.floor(e/5);i++)for(let j=Math.floor(s/5);j<=Math.floor(n/5);j++){
        const k=i*100+j;
        if(!index.has(k))index.set(k,[]);
        index.get(k).push(item);
      }
    }
    grid=index;
  }
  function inside(r,x,y){
    let ok=false;
    for(let i=0,j=r.length-1;i<r.length;j=i++){
      const [a,b]=r[i],[c,d]=r[j];
      if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok;
    }
    return ok;
  }
  function code({lat:y,lng:x}){
    for(const p of grid?.get(Math.floor(x/5)*100+Math.floor(y/5))||[]){
      if(x>=p.w&&x<=p.e&&y>=p.s&&y<=p.n&&inside(p.rings[0],x,y)&&!p.rings.slice(1).some(r=>inside(r,x,y)))return p.id;
    }
    return '';
  }
  // Time-supported stops only. Single points and brief crossings are not visits.
  function stops(pts,s,e,home,hav,city,day){
    const list=[], homeCity=city(home);
    let a=null,b=null;
    function close(){
      if(!a||b.t-a.t<3*36e5)return;
      const mid={lat:(a.lat+b.lat)/2,lng:(a.lng+b.lng)/2};
      const near=city(mid), cc=code(mid)||near?.[3];
      if(!cc)return;
      const name=near&&near[3]===cc?near[0]:'';
      if(name&&name===homeCity?.[0]&&cc===homeCity[3])return;
      const days=new Set([day(a.t),day(b.t)]);
      for(let t=a.t+86400000;t<b.t;t+=86400000)days.add(day(t));
      list.push({cc,name,days:[...days],t:a.t,end:b.t});
    }
    for(let i=s;i<=e;i++){
      const p=pts[i];
      if(hav(p,home)<15){close();a=b=null;continue}
      if(!a||p.t-b.t>36*36e5||hav(a,p)>25){close();a=p}
      b=p;
    }
    close();return list;
  }
  return {code,stops,load:()=>ready??=fetch('/footprints/regions.json?v=1',{signal:AbortSignal.timeout(6000)}).then(r=>r.json()).then(build).catch(()=>false)};
})();

/* Travel yearbook — private trip summaries and public league comparison. */
window.Yearbook = ({S,esc,badge,replay})=>{
  const $=s=>document.querySelector(s), lang=document.documentElement.lang;
  const L=(ko,en,tw)=>lang==='ko'?ko:lang==='en'?en:tw;
  const labels=L(['나라','도시','여행','여행일'],['Countries','Cities','Trips','Days'],['國家','城市','旅程','天數']);
  const units=L(['개국','도시','회','일'],[' countries',' cities',' trips',' days'],[' 國',' 城',' 次',' 天']);
  const all=L('전체 기록','All years','全部紀錄'),sample=L('샘플','Sample','範例'), league=n=>n?n+S.rankLgYear+L(' 리그',' league','聯賽'):L('명예의 전당','Archive','名人堂');
  const label=L('여행 연감','Travel yearbook','旅行年鑑'), rank=L('여행자 리그','Traveller leagues','旅行者聯賽');
  const confirm=L('등록 순위','Registered','已登錄'), est=L('예상 순위','Estimate','預估排名');
  const pending=L('갱신 대기 · 예상','Pending · estimate','等待更新 · 預估');
  const pad=n=>String(n).padStart(2,'0'), month=t=>new Date(t).getFullYear()+'.'+pad(new Date(t).getMonth()+1);
  const cityLabel=v=>({오사카:L(v,'Osaka','大阪'),다낭:L(v,'Da Nang','峴港'),삿포로:L(v,'Sapporo','札幌'),타이베이:L(v,'Taipei','臺北'),부산:L(v,'Busan','釜山')})[v]||v;
  const name=cc=>{try{return new Intl.DisplayNames(lang,{type:'region'}).of(cc)}catch{return cc}};
  const api='https://fp-league-cache.zuhejbeg.workers.dev';
  const tabs=[1,3,5,10,0];
  let board, mine, score, model, demo, trips=[], tab=0, year=0, view, waiting=false, busy=false, savedAt=0;
  const invited=Number(new URLSearchParams(location.search).get('league'));
  if([1,3,5,10].includes(invited))view=invited;
  const challenge=()=>S.pageUrl+(score&&!year&&!demo?'?league='+score.lg:'');
  const mast=L('내 여행, 몇 등일까?','Where do you rank?','我的旅行排第幾？');
  const intro=L('타임라인으로 나만의 여행 연감을 만들고, 비슷한 기간을 기록한 여행자와 비교해 봐.','Turn your Timeline into a yearbook. Compare with travellers who logged a similar time span.','用時間軸製作旅行年鑑，與紀錄期間相近的旅人比較。');
  $('.hero h1').textContent=mast; $('.hero .sub').textContent=intro;
  $('.hero .tape').textContent='FOOTPRINTS   /   '+label;
  const details=$('#atlas');
  details.querySelector('summary').textContent=L('전체 지도 · 경로 재생 · 포스터','Map · Replay · Posters','完整地圖 · 回放 · 海報');
  const el=$('#book');
  const dock=$('#entry');
  for(const id of ['rankbtn','rankpreview','rankresult'])dock.append($('#'+id));
  $('.yactions').after($('#rankpreview'),$('#rankresult'));
  $('#league').append($('#rankboard'));
  const msg=L('등급이 높을수록, 같은 등급은 거리가 길수록 앞서요.','Higher titles lead. Distance breaks ties.','先比稱號等級，再比里程。');
  const stale=()=>!board||Date.now()-board.at>3600000;
  function match(){
    if(stale()||!score||demo)return null;
    const g=board.leagues[score.lg];
    if(mine&&mine.league===score.lg&&mine.tier===score.tier&&mine.km===score.km)return {...mine,label:confirm};
    const ahead=(tier,km)=>tier>score.tier||tier===score.tier&&km>=score.km;
    const n=g.scores.reduce((a,[tier,km,count])=>a+(ahead(tier,km)?count:0),0);
    const old=mine?.league===score.lg;
    return {label:waiting?pending:est,pos:n+1-(old&&ahead(mine.tier,mine.km)?1:0),total:g.total+(old?0:1)};
  }
  function rankNote(){
    if(!score)return;
    const r=match(), b=badge(score.tier);
    let goal='';
    if(r&&r.pos>1){
      const prev=board.leagues[score.lg].scores.filter(([tier,km,n])=>
        (tier>score.tier||tier===score.tier&&km>=score.km)&&
        !(mine?.league===score.lg&&mine.tier===tier&&mine.km===km&&n===1)).at(-1);
      if(prev){
        const diff=prev[1]-score.km;
        goal=prev[0]===score.tier?(diff?L('바로 위 기록과 약 ','Gap to next: ~','距前一名約 ')+diff.toLocaleString()+' km':L('동점은 먼저 등록한 순서','Earlier entries win ties','同分先登錄者優先')):L('바로 위 칭호 · ','Next title · ','前一名稱號 · ')+(badge(prev[0])?.name||'');
      }
    }
    $('#ydisplay').innerHTML='<div><small>'+esc(league(score.lg))+' · '+esc(b?.name||'')+'</small><strong>'+
      (demo?sample:r?esc(r.label)+'　#'+r.pos+' <small>/ '+r.total+'</small>':L('현재 순위 미확인','Rank unavailable','暫無排名'))+
      '</strong></div><b>≈ '+score.km.toLocaleString()+' km</b>'+(goal?'<small class="gap">'+esc(goal)+'</small>':'');
  }
  function drawBoard(){
    const root=score?$('#rankboard'):$('#rankboard-landing');
    root.style.display='block';
    rankNote();
    if(stale()){
      root.innerHTML='<p>'+L('순위를 불러오지 못했어. 연감과 공유는 그대로 쓸 수 있어.','Leaderboard offline. Your yearbook still works.','排名暫時無法使用，仍可製作年鑑。')+'</p>';
      return;
    }
    const lg=view??score?.lg??mine?.league??[1,3,5,10].sort((a,b)=>board.leagues[b].total-board.leagues[a].total)[0];
    const g=board.leagues[lg], at=new Date(board.at);
    const row=(r,i)=>'<div class="yrow '+(mine?.league===lg&&mine.pos===i+1?'mine':'')+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(r.nickname||S.rankAnon)+'</span><small>'+esc(badge(r.tier)?.name||'')+'</small><strong>'+(r.km?r.km.toLocaleString()+' km':'—')+'</strong></div>';
    const pinned=mine?'<p class="pinned">'+L('내 최고 기록','Personal best','我的最佳紀錄')+' · '+league(mine.league)+'　#'+mine.pos+' / '+mine.total+(mine.km?'　'+mine.km.toLocaleString()+' km':'')+'</p>':'';
    const expanded=root.querySelector('details')?.open;
    root.innerHTML='<div class="yhead"><b>'+rank+' · '+board.total+'</b><button class="refreshBoard" aria-label="Refresh">'+(Date.now()-board.at>600000?'⚠ ':'')+pad(at.getHours())+':'+pad(at.getMinutes())+' ↻</button></div>'+pinned+
      '<div class="ytabs">'+tabs.map(n=>'<button data-group="'+n+'" aria-pressed="'+(lg===n)+'">'+(n?n+S.rankLgYear:L('명예','Archive','名人堂'))+'<i>'+board.leagues[n].total+'</i></button>').join('')+'</div>'+
      '<p>'+(lg?msg:L('기록 기간이 없는 초기 참여 기록','Early entries without a time span','早期無紀錄期間的資料'))+'</p>'+
      (g.total?g.top.slice(0,3).map(row).join(''):'<p>'+esc(S.rankEmpty)+'</p>')+
      (g.top.length>3?'<details '+(expanded?'open':'')+'><summary>TOP '+g.top.length+'　⌄</summary>'+g.top.slice(3).map((r,i)=>row(r,i+3)).join('')+'</details>':'');
    root.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{view=+b.dataset.group;drawBoard()});
    root.querySelector('button').onclick=()=>refresh();
  }
  async function refresh(){
    if(busy)return;
    busy=true;
    try{
      const res=await fetch(api+'/board',{signal:AbortSignal.timeout(6500),credentials:'omit'});
      if(!res.ok)throw Error('offline');
      const b=await res.json();
      if(!b.leagues||!b.at||b.at<board?.at)return;
      board=b;
      if(!demo&&localStorage.fp_uid&&savedAt!==board.at){
        const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('fp-v1:'+localStorage.fp_uid));
        const digest=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
        const m=await fetch(api+'/mine',{method:'POST',body:digest,credentials:'omit',signal:AbortSignal.timeout(5000)}).then(r=>r.json());
        if(m.at===board.at&&!demo){mine=m.record;savedAt=m.at;if(match()?.label===confirm)waiting=false}
      }
    }catch{}finally{
      if(savedAt!==board?.at)mine=null;
      busy=false;drawBoard();
    }
  }
  function group(list,key){
    const map=new Map();
    for(const tr of list)for(const stop of tr.stops){
      if(key==='name'&&!stop.name)continue;
      const id=key==='cc'?stop.cc:stop.cc+':'+stop.name;
      if(!map.has(id))map.set(id,{cc:stop.cc,title:key==='cc'?name(stop.cc):stop.name,days:new Set(),items:new Map(),cities:new Set()});
      const g=map.get(id);
      if(!g.items.has(tr))g.items.set(tr,new Set());
      if(stop.name)g.cities.add(stop.name);
      for(const d of stop.days){g.days.add(d);g.items.get(tr).add(d)}
    }
    return [...map.values()].sort((a,b)=>b.days.size-a.days.size);
  }
  function drawTravel(){
    const list=trips.filter(t=>!year||t.year===year), countries=group(list,'cc'),cities=group(list,'name');
    const days=new Set(list.flatMap(t=>t.stops.flatMap(s=>s.days)));
    const seen=new Set();let repeats=0;
    for(const tr of list){
      const ids=tr.stops.filter(s=>s.name).map(s=>s.cc+':'+s.name);
      if(ids.some(id=>seen.has(id)))repeats++;
      ids.forEach(id=>seen.add(id));
    }
    const fav=cities.slice().sort((a,b)=>b.items.size-a.items.size)[0],n=fav?.items.size||0;
    const headline=n>1?L(fav.title+'에 '+n+'번이나 갔어.',n+' trips to '+fav.title+'.','去了'+fav.title+' '+n+' 次。'):
      countries.length?L(countries[0].title+'에서 '+countries[0].days.size+'일.',countries[0].days.size+' days in '+countries[0].title+'.','在'+countries[0].title+'待了 '+countries[0].days.size+' 天。'):
      L('하루에 가장 멀리 간 거리','Your longest day','單日最遠距離')+' · '+Math.round(model.maxDayKm).toLocaleString()+' km';
    const desc=list.length?L('여행 '+list.length+'번 중 '+repeats+'번은 가본 도시로 돌아갔어.',repeats+' of '+list.length+' trips revisited a city.',list.length+' 次旅行中有 '+repeats+' 次重遊。'):L('숙박 여행이 없어도 전체 이동 기록으로 리그에 참여할 수 있어.','No overnight trips detected. Your full log still counts.','未偵測到過夜行程，仍可使用完整紀錄參加排名。');
    const counts=[countries.length,cities.length,list.length,days.size];
    const type=!list.length?L('일상의 탐험가','Everyday explorer','日常探險家'):repeats?L('다시 찾는 여행자','Return traveller','重遊旅人'):L('새로운 길 탐험가','Pathfinder','新路探險家');
    el.querySelector('h2').textContent=headline;
    $('#story').textContent=desc;
    $('#totals').innerHTML=counts.map((v,i)=>'<span><b>'+v+'</b>'+labels[i]+'</span>').join('');
    $('#cardBtn').onclick=()=>card(type,counts,repeats);
    const lines=$('#routes');
    const groups=[countries,cities][tab];
    const tripRow=(tr,d)=>'<button class="ytrip" data-trip="'+tr.idx+'"><small>'+month(tr.stops[0].t)+'</small><span>'+esc([...new Set(tr.stops.map(s=>s.name||name(s.cc)))].join(' · '))+'</span><b>'+d.size+units[3]+'　▷</b></button>';
    lines.innerHTML=groups?groups.map((g,i)=>'<details '+(!i?'open':'')+'><summary><i>'+g.cc+'</i><span>'+esc(g.title)+'<small>'+esc(tab?name(g.cc):[...g.cities].join(' · '))+'</small></span><b>'+g.items.size+units[2]+' · '+g.days.size+units[3]+'</b></summary>'+[...g.items].reverse().map(([t,d])=>tripRow(t,d)).join('')+'</details>').join(''):list.slice().reverse().map(t=>tripRow(t,new Set(t.stops.flatMap(s=>s.days)))).join('');
    if(!lines.innerHTML)lines.textContent=L('확인된 체류지가 없어. 지도에서 직접 볼 수 있어.','No matching stops. Check the map.','找不到停留點，可查看地圖。');
    lines.querySelectorAll('button').forEach(b=>b.onclick=()=>{details.open=true;replay(+b.dataset.trip)});
    $('#travelTabs').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));
  }
  function card(type,counts,repeats){
    const dialog=$('#ycard'), c=dialog.querySelector('canvas'),x=c.getContext('2d');
    const text=(t,y,size,color='#fff6dc')=>{x.textAlign='center';x.font='bold '+size+'px system-ui,sans-serif';x.fillStyle=color;x.fillText(t,450,y,790)};
    x.fillStyle='#103e37';x.fillRect(0,0,900,1000);
    const gold='#ffce82';
    text('FOOTPRINTS   /   '+label+(demo?'   ·   '+sample.toUpperCase():''),96,31);
    text(type,232,70,gold);
    if(counts[2])text(L(counts[2]+'번 중 '+repeats+'번은 가본 도시로',repeats+' return trips out of '+counts[2],counts[2]+' 次旅行 · '+repeats+' 次重遊'),310,39);
    for(let i=0;i<10;i++){x.fillStyle=i<Math.round(10*repeats/(counts[2]||1))?gold:'#729784';x.beginPath();x.arc(117+74*i,396,24,0,Math.PI*2);x.fill()}
    text(counts.map((n,i)=>n+units[i]).join('  ·  '),520,46);
    const r=match();
    text(year?L('한 해의 기록','One year','年度紀錄'):demo?sample:league(score.lg),630,36);
    text(!year&&r?r.label+'   #'+r.pos+' / '+r.total:demo?'SAMPLE':L('나의 발자국','My footprints','我的足跡'),716,58,gold);
    text(L('처음 가는 곳 vs 다시 가는 곳, 너는?','New places or old favourites?','新地方，還是舊回憶？'),858,36);
    text('PAGE.COCY.IO / FOOTPRINTS',935,26,'#b3cfc0');
    const copy=$('#ycopy');
    copy.textContent=L('도전장 복사','Copy challenge','複製挑戰');
    copy.onclick=async()=>{
      const caption=(!year&&r?league(score.lg)+' · '+r.label+' #'+r.pos+' / '+r.total+' — ':'')+mast+'\n'+challenge();
      try{await navigator.clipboard.writeText(caption);copy.textContent=L('복사 완료','Copied','已複製')}catch{prompt(mast,caption)}
    };
    dialog.showModal();
    const save=dialog.querySelector('#ysave'),send=dialog.querySelector('#ysend');
    save.disabled=send.disabled=true;
    c.toBlob(blob=>{
      if(!blob)return;
      const file=new File([blob],'footprints.png',{type:'image/png'});
      save.disabled=false;
      save.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
      send.hidden=!navigator.canShare?.({files:[file]});
      send.disabled=false;send.onclick=async()=>{try{await navigator.share({files:[file],title:label,text:mast+' '+challenge()})}catch{}};
    });
  }
  function start(data,isDemo,record){
    model=data.stats;demo=isDemo;score=record;view=undefined;
    if(demo){mine=null;savedAt=0}
    else if(!mine&&!savedAt&&document.querySelector('#newlog'))refresh();
    year=tab=0;waiting=false;
    trips=(data.trips||[]).map((t,idx)=>({...t,idx,stops:t.stops.map(s=>({...s,name:cityLabel(s.name)})),year:new Date(t.stops[0]?.t).getFullYear()})).filter(t=>t.stops.length);
    el.innerHTML='<div class="yhead"><b>✈　'+(demo?sample+' · ':'')+label+'</b><select aria-label="'+all+'" id="year"><option value="0">'+all+'</option>'+[...new Set(trips.map(t=>t.year))].reverse().map(y=>'<option>'+y+'</option>').join('')+'</select></div><div class="passport"><h2></h2><p id="story"></p><div id="totals"></div></div><div id="ydisplay"></div>';
    const retry=document.createElement('button');
    retry.id='newlog';retry.textContent=demo?L('내 파일로 해보기','Try my file','使用我的檔案'):L('다른 파일','Change file','更換檔案');
    retry.onclick=()=>{$('#file').value='';$('#file').click()};
    el.querySelector('.yhead').append(retry);
    $('#year').onchange=e=>{year=+e.target.value;drawTravel()};
    $('#travelTabs').innerHTML=L(['나라별','도시별','여행 순서'],['Countries','Cities','Timeline'],['國家','城市','依時間']).map(t=>'<button>'+t+'</button>').join('');
    $('#travelTabs').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{tab=i;drawTravel()});
    $('#entry').hidden=demo;
    $('#cardBtn').textContent=L('내 여행 카드 보기 ↗','Preview card ↗','預覽旅遊卡 ↗');
    $('#ynote').textContent=L('리그는 전체 기록 기준 · 연감은 출발 연도 기준. 50km 이상 떠난 1박 여행 중 생활권 밖 3시간 이상 체류를 추정해. 경계·환승·누락에 따라 달라질 수 있어.','Leagues use the full log. Trips use departure year and estimated stops of 3h+ on overnight trips 50km+ away. Transfers and borders may affect results.','排名依完整紀錄，年鑑依出發年。估算離家 50 公里以上過夜、停留 3 小時以上的地點，轉機和邊界可能影響結果。');
    $('#ycard p').textContent=L('장소 · 날짜 · 경로 · 닉네임은 카드에 담지 않아.','No locations, dates, routes or nicknames.','不含地點、日期、路線或暱稱。');
    $('#ysave').textContent=L('이미지 저장','Save image','儲存圖片');$('#ysend').textContent=L('공유','Share','分享');
    drawTravel();drawBoard();
  }
  refresh();
  setInterval(()=>{if(!document.hidden&&(waiting||!board||Date.now()-board.at>=300000))refresh()},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&stale())refresh()});
  return {start,challenge,caption:()=>{const r=match();return !year&&r?league(score.lg)+' · '+r.label+' #'+r.pos+' / '+r.total+' — '+mast:''},pending:()=>{waiting=true;rankNote();return L('약 5분 뒤 순위에 반영돼요.','Allow about 5 minutes for the rankings.','排名約 5 分鐘後更新。')}};
}

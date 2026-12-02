
/* Guided Unit 3 grammar game, scoped to the new tab. */
function unit3Practice(){
 const root=node('section',undefined,'u3game');
 content.append(root);
 const css=node('style');
 css.textContent='.u3game{--ink:#172a4a;--blue:#245ba7;color:var(--ink);font-family:inherit}.u3game *{box-sizing:border-box}.u3game .hero{background:linear-gradient(125deg,#142c55,#245ba7 58%,#087e8b);color:white;border-radius:22px;padding:1.5rem;box-shadow:0 6px 18px #172a4a30}.u3game .hero h3{color:white;font-size:clamp(1.6rem,4vw,2.4rem);margin:.35rem 0}.u3game .hero p{color:white;max-width:65ch}.u3game .track{height:13px;border-radius:20px;background:#d9e8f4;overflow:hidden;margin:.6rem 0}.u3game .track span{display:block;height:100%;background:#32d6ab;border-radius:20px;transition:width .25s}.u3game .map{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:12px;margin:1rem 0}.u3game button{white-space:normal;min-height:48px;line-height:1.3;font-weight:650;cursor:pointer}.u3game .station{background:#e8f1ff;border:2px solid #8db4e9;color:#183967;border-radius:17px;padding:.9rem;display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:6px;min-height:114px}.u3game .station:nth-child(3n+2){background:#e2f6f1;border-color:#75cbbb;color:#14594c}.u3game .station:nth-child(3n){background:#fff1dc;border-color:#e4b46e;color:#784a16}.u3game .station:disabled{opacity:.55;cursor:default}.u3game .station .sym{font-size:1.7rem}.u3game .card3{background:#f4f8ff;border:1px solid #c3d6ed;border-radius:19px;margin:1rem 0;padding:clamp(.85rem,3vw,1.5rem)}.u3game .rule3{background:#fff6d9;border-left:5px solid #d59b28;padding:1rem;border-radius:10px;color:#47330b;line-height:1.65}.u3game .sentence3{font-size:clamp(1.4rem,4.5vw,2.2rem);font-weight:750;color:#193e79;line-height:1.4;overflow-wrap:anywhere}.u3game .hu3{font-size:1.15rem;font-weight:650}.u3game .choices3{display:flex;flex-wrap:wrap;gap:10px;margin:1rem 0}.u3game .tile3{background:white;border:2px solid #94b5df;color:#193e79;border-radius:14px;padding:.8rem 1.25rem;font-size:1.15rem;min-width:85px}.u3game .tile3:hover:not(:disabled){background:#e3efff;border-color:#245ba7}.u3game .tile3:disabled{opacity:.55}.u3game .answer3{min-height:66px;background:#e2edf9;border:2px dashed #85a9d2;border-radius:12px;padding:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.u3game .feedback3{margin:1rem 0;padding:1rem;border-radius:12px;line-height:1.6;overflow-wrap:anywhere}.u3game .good3{background:#ddf7e8;color:#135b39;border:2px solid #79cba2}.u3game .try3{background:#fff0d6;color:#754411;border:2px solid #edc57d}.u3game .action3{background:#245ba7;color:white;border:0;border-radius:12px;padding:.8rem 1.2rem}.u3game .secondary3{background:#e7edf5;border:1px solid #aebed3;color:#193e79;border-radius:12px;padding:.7rem 1rem;margin:.5rem .3rem .5rem 0}.u3game button:focus-visible{outline:3px solid #e6a32e;outline-offset:3px}.u3game .small3{font-size:.92rem;color:#355171}.u3game .tag3{font-weight:bold;letter-spacing:.04em;font-size:.8rem}.u3game .chip3{padding:.45rem .65rem;background:white;border-radius:8px;font-weight:bold;color:#193e79}@media(max-width:480px){.u3game .map{grid-template-columns:repeat(2,minmax(0,1fr))}.u3game .tile3{flex:1;min-width:0}.u3game .hero{padding:1rem}}';
 root.append(css);
 const view=node('div');root.append(view);

 const mode=level, N=20, target=Number(new URLSearchParams(location.search).get('cel')), goal=Number.isInteger(target)&&target>=1&&target<=u3Data.length?target:u3Data.length, key='unit3Practice.v2.'+level+(goal===u3Data.length?'':'.goal'+goal);
 const blank=()=>({version:2,completed:[],history:[],lastSets:{},active:null,leaves:0,leaveEvents:[],started:null,ended:null,name:'',className:''});
 let state=load(key,null);if(!state||state.version!==2)state=blank();
 const store=()=>save(key,state);
 const make=(label,fn,cls='secondary3')=>button(label,fn,cls);
 let away=false;
 function departure(reason){if(!state.started||state.ended||away)return;away=true;state.leaves++;state.leaveEvents.push({time:new Date().toISOString(),reason,station:state.active?state.active.i+1:null});store();const live=root.querySelector('[data-live-leaves]');if(live)live.textContent='Oldalelhagyások: '+state.leaves+' alkalom';}
 function visible(){if(document.visibilityState==='hidden')departure('Másik lap / alkalmazás');else away=false;}
 function hide(){departure('Lap bezárása vagy újratöltése');}
 function showPage(){if(document.visibilityState==='visible')away=false;}
 document.addEventListener('visibilitychange',visible);window.addEventListener('pagehide',hide);window.addEventListener('pageshow',showPage);
 window.unit3Leave=(leaving)=>{if(leaving||mode!==level)departure('Kilépés a Gyakorlás menüpontból');document.removeEventListener('visibilitychange',visible);window.removeEventListener('pagehide',hide);window.removeEventListener('pageshow',showPage);window.unit3Leave=null;};
 const completed=()=>state.completed.length;
 const nextStation=()=>state.completed.length;
 function hero(title,sub){
  const h=node('div',undefined,'hero'),tag=node('div','UNIT 3  /  GRAMMAR QUEST','tag3');
  h.append(tag,node('h3',title),node('p',sub),node('p','🏅 '+completed()+' / '+goal+' hibátlan küldetés'));
  const live=node('p','Oldalelhagyások: '+state.leaves+' alkalom');live.dataset.liveLeaves='1';live.setAttribute('role','status');live.style.cssText='font-weight:700;border:1px solid currentColor;border-radius:8px;padding:8px';h.append(live);const track=node('div',undefined,'track'),fill=node('span');fill.style.width=(100*completed()/goal)+'%';track.append(fill);h.append(track);view.append(h);
 }
 function score(){
  let earned=0,max=0,first=0,firstMax=0;const seen=new Set();
  for(const r of state.history){earned+=r.first;max+=N;if(!seen.has(r.i)){seen.add(r.i);first+=r.first;firstMax+=N}}
  if(state.active){const a=state.active;earned+=a.first;max+=a.solvedCount;if(!seen.has(a.i)){first+=a.first;firstMax+=a.solvedCount}}
  const bestByStation=Array.from({length:goal},(_,i)=>state.completed.includes(i)?N:Math.max(0,...state.history.filter(r=>r.i===i).map(r=>r.first),state.active?.i===i?state.active.first:0));
  const points=bestByStation.reduce((s,n)=>s+n,0), assignedMax=goal*N;
  return {earned,max,first,firstMax,points,assignedMax,bestByStation,percent:Math.round(100*points/assignedMax)};
 }
 function assessment(){const sc=score();const done=Array.from({length:goal},(_,i)=>state.completed.includes(i)||state.history.some(r=>r.i===i)?N:state.active?.i===i?state.active.solvedCount:0).reduce((a,b)=>a+b,0);return DTMClasswork.evaluate({earned:sc.points,max:sc.assignedMax,done,total:sc.assignedMax,leaves:state.leaves,extraEarned:state.extra?.first||0,extraMax:state.extra?.items?.length||0});}
 function extra(){
  if(completed()!==goal)return map();
  if(!state.extra||state.extra.index===state.extra.items.length){
   const pool=u3Banks.slice(0,goal).flat().filter(q=>q[1].includes('___'));
   const unique=[...new Map(shuffled(pool).map(q=>[q[1].replace('___',q[2]),q])).values()];
   const prev=new Set(state.extra?.items?.map(q=>q[1].replace('___',q[2]))||[]);
   const fresh=unique.filter(q=>!prev.has(q[1].replace('___',q[2])));
   state.extra={items:(fresh.length>=20?fresh:unique).slice(0,20),index:0,first:0,misses:0,solved:false};store();
  }
  function drawExtra(){const a=state.extra;view.replaceChildren();hero('⭐ Extra – önálló mondatépítés','A kötelező pontszámod változatlan. Itt már nincs válaszlista!');view.append(make('📊 Kimutatás',report));
   if(a.index===a.items.length){view.append(node('p','Extra eredmény: '+a.first+' / '+a.items.length+' pont.','rule3'),make('Új extra feladatok',extra,'action3'));return;}
   const [hu,prompt,answer,wrong,why]=a.items[a.index],p=node('div',undefined,'card3'),input=node('input'),fb=node('p',''),next=node('div');input.lang='en';input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label','A hiányzó angol szó');p.append(node('p',(a.index+1)+' / '+a.items.length),node('p',hu,'hu3'),node('p',prompt,'sentence3'),input);
   function solved(){input.disabled=true;check.disabled=true;fb.textContent='✓ '+prompt.replace('___',answer)+' — '+why;next.replaceChildren(make('Következő →',()=>{a.index++;a.misses=0;a.solved=false;store();drawExtra()},'action3'))}
   const normalize=s=>s.trim().replace(/[’‘]/g,"'").toLowerCase();
   function verify(){if(a.solved||!input.value.trim())return;if(normalize(input.value)===normalize(answer)||(answer==='didn’t'&&normalize(input.value)==='did not')||(answer==='couldn’t'&&normalize(input.value)==='could not')||(answer==='can’t'&&['cannot','can not'].includes(normalize(input.value)))){if(!a.misses)a.first++;a.solved=true;store();solved()}else{a.misses++;store();fb.textContent='Gondold át! '+why}}
   const check=make('Ellenőrzés',verify,'action3');input.addEventListener('keydown',e=>{if(e.key==='Enter')verify()});fb.setAttribute('role','status');p.append(check,fb,next);view.append(p);if(a.solved)solved();
  }drawExtra();
 }
 function reportRows(){return u3Data.slice(0,goal).map((d,i)=>{const hs=state.history.filter(r=>r.i===i),a=state.active?.i===i?state.active:null;return [i+1+'. '+d[1],hs.length?hs[0].first+'/'+N:a?a.first+'/'+N:'–',(hs.length||a)?Math.max(0,...hs.map(r=>r.first),a?.first||0)+'/'+N:'–',hs.length+(a?1:0),state.completed.includes(i)?'Hibátlan':a?'Folyamatban':hs.length?'Ismétlendő':'Nem kezdte el'];});}
 function downloadReport(){
  const q=v=>{let s=String(v??'');if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
  const sc=score(),evaluation=assessment(),rows=[['Angolapp 7 – Grammar Quest'],['Kezdés',state.started||''],['Órai részpontszám (legjobb körök)',sc.points,sc.assignedMax],['Órai teljesítmény (%)',evaluation.percentText],['Elvégzett kötelező feladat',evaluation.done,evaluation.total],['Jegyjavaslat',evaluation.grade],['Indoklás',evaluation.reason],['Extra pont',evaluation.extraEarned,evaluation.extraMax],['Kijelölt állomások',goal],['Első körök pontszáma',sc.first,sc.assignedMax],['Minden megoldott feladat elsőre helyesen',sc.earned,sc.max],['Hibátlanul elsajátított pontok',completed()*N,sc.assignedMax],['Oldalelhagyások',state.leaves],[],['Küldetés','Első kör','Legjobb kör','Megkezdett körök','Állapot'],...reportRows(),[],['Kör','Állomás','Pont','Maximum','Befejezés'],...state.history.map((r,j)=>[j+1,r.i+1,r.first,N,r.time]),[],['Oldalelhagyás ideje','Típus','Állomás'],...state.leaveEvents.map(e=>[e.time,e.reason,e.station||'–'])];
  const blob=new Blob(['\ufeff'+rows.map(r=>r.map(q).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='angolapp7-3-gyakorlas-eredmeny.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
 }
 function report(){
  stopAudio();view.replaceChildren();hero('📊 Eredménykimutatás','Minden elsőre jó válasz 1 pont. A legjobb kör számít állomásonként; a még el nem végzett feladatok 0 pontot érnek. Az eredmény óraközben is letölthető.');
  const sc=score(),p=node('div',undefined,'card3');p.append(node('p','Értékelési mód: '+({normal:'Egyik sem',sni:'SNI',btmn:'BTMN'}[mode])+' · Azonos feladatszám és pontmaximum.','rule3'));
  p.append(node('h4','Pontszámok'),node('p','Órai részpontszám: '+sc.points+' / '+sc.assignedMax+' pont ('+sc.percent+'%)','sentence3'),node('p','Első körök eredménye: '+sc.first+' / '+sc.assignedMax+' pont'),node('p','Minden megoldott feladat: '+sc.earned+' / '+sc.max+' pont'),node('p','Hibátlanul teljesített tananyag: '+completed()*N+' / '+sc.assignedMax+' pont'),node('p','Oldalelhagyások: '+state.leaves+' alkalom'));
  const gradeBox=node('div',undefined,'rule3');DTMClasswork.panel(gradeBox,assessment());p.append(gradeBox);if(completed()===goal)p.append(make('⭐ Extra – nehezebb, önálló feladatok',extra,'action3'));const wrap=node('div');wrap.style.overflowX='auto';const table=node('table');table.style.cssText='width:100%;border-collapse:collapse;font-size:.95rem';const head=node('tr');['Küldetés','Első kör','Legjobb kör','Körök','Állapot'].forEach(s=>{const th=node('th',s);th.scope='col';th.style.cssText='padding:.55rem;text-align:left;background:#e2edf9';head.append(th)});table.append(head);
  reportRows().forEach(row=>{const tr=node('tr');row.forEach(s=>{const td=node('td',String(s));td.style.cssText='padding:.55rem;border-bottom:1px solid #c3d6ed';tr.append(td)});table.append(tr)});wrap.append(table);p.append(wrap);
  const logs=node('details');logs.append(node('summary','Oldalelhagyások részletei'));if(!state.leaveEvents.length)logs.append(node('p','Nem történt észlelt oldalelhagyás.'));state.leaveEvents.forEach(e=>logs.append(node('p',new Date(e.time).toLocaleString('hu-HU')+' – '+e.reason+(e.station?' · '+e.station+'. állomás':''))));p.append(logs,node('p','Az adatokat ez a böngésző tárolja. Az oldalelhagyás nem bizonyít csalást; böngészőlap-váltást, elrejtést és kilépést jelez.','small3'),make('⬇ Eredmény letöltése (CSV)',downloadReport,'action3'),make('← Pályatérkép',map));view.append(p);
 }
 function map(){
  stopAudio();view.replaceChildren();hero('Időutazó küldetés','Minden állomáson 20 különböző mondat. Csak akkor nyílik meg a következő állomás, ha mind a húszat elsőre jól megoldottad.');
  view.append(node('p','Próbaüzem: mutasd meg a helyi eredményképernyőt a tanárodnak. Nem kell nevet vagy osztályt megadnod.','small3'));
  view.append(node('p','Kijelölt feladatok: '+goal+' állomás × '+N+' mondat = '+goal*N+' pont. Eddigi órai részpontszám: '+score().points+' / '+goal*N+' pont.','rule3'));view.append(node('p','Hibánál magyar magyarázatot kapsz, és addig próbálkozhatsz, amíg helyes nem lesz. Ha egy körben hibáztál, új, másik húsz mondatot kapsz. A félbehagyott kör mentve marad.','small3'));
  const m=node('div',undefined,'map');u3Data.slice(0,goal).forEach(([icon,title],i)=>{
    const passed=state.completed.includes(i),unlocked=i===nextStation()||passed;
    const b=make('',()=>passed?report():stage(i),'station');b.disabled=!unlocked;
    b.append(node('span',icon,'sym'),node('span',(i+1)+'. '+title),node('span',passed?'✓ 20/20':unlocked?(state.active?'▶ Folytatás':'▶ 20 mondat'):'🔒 Zárva','small3'));m.append(b);
  });view.append(m);
  if(completed()===goal)view.append(node('p','🏆 Minden küldetést hibátlanul teljesítettél!','rule3'),make('⭐ Extra – nehezebb, önálló feladatok',extra,'action3'));
  view.append(make('📊 Pontszám és oldalelhagyások',report,'action3'));
 }
 function fresh(i){
  const previous=new Set(state.lastSets[i]||[]),bank=u3Banks[i],id=q=>q[1].includes('___')?q[1].replace('___',q[2]):q[1],unique=[...new Map(shuffled(bank).map(q=>[id(q),q])).values()],available=unique.filter(q=>!previous.has(id(q)));
  // Sample without replacement; cycle over answers for a varied mixture of grammar forms.
  const source=available.length>=N?available:unique,groups=new Map();
  shuffled(source).forEach(q=>{if(!groups.has(q[2]))groups.set(q[2],[]);groups.get(q[2]).push(q)});
  const picked=[],keys=shuffled([...groups.keys()]);
  while(picked.length<N){for(const k of keys){const list=groups.get(k);if(list.length&&picked.length<N)picked.push(list.pop())}}
  state.lastSets[i]=picked.map(id);
  const items=shuffled(picked).map((q,j)=>{
   // Three-block sentence construction; the blocks preserve the intended temporal phrase and meaning.
   if(j%5!==4||![2,3,5,6].includes(i))return q;
   const [hu,p,a,w,why]=q;if(!p.includes('___'))return q;
   const full=p.replace('___',a);
   let chunks;
   if(i===2){const m=full.match(/^(Yesterday|Last week|Last Monday|Last Saturday) I (didn’t) (.+)$/);if(m)chunks=[m[1]+' I',m[2],m[3]];}
   if(i===3){const m=full.match(/^(Did) (you) (.+)$/);if(m)chunks=[m[1],m[2],m[3]];}
   if(i===5){const m=full.match(/^(Was|Were) (\w+) (.+)$/);if(m)chunks=[m[1],m[2],m[3]];}
   if(i===6){const m=full.match(/^(I) (can|can’t|could|couldn’t) (.+)$/);if(m)chunks=[m[1],m[2],m[3]];}
   return chunks?[hu+' Rakd sorrendbe a három kártyát!','',chunks,'',why]:q;
  });
  state.active={i,items,idx:0,first:0,solvedCount:0,misses:0,solved:false};if(!state.started)state.started=new Date().toISOString();store();
 }
 function stage(i){
  if(i!==nextStation()||i>=goal)return map();
  const [icon,title,rule,model]=u3Data[i];
  function lesson(){
   stopAudio();view.replaceChildren();hero(icon+' '+title,'Küldetés '+(i+1)+' / '+goal+' · 20 mondat');
   view.append(make('← Pályatérkép',map));
   const p=node('div',undefined,'card3');p.append(node('h4','Először nézd meg!'),node('p',rule,'rule3'),node('p',model[0],'sentence3'),node('p',model[1],'hu3'));
   if(typeof teachingPronunciation!=='undefined'&&teachingPronunciation[model[0]])p.append(node('p','Kiejtés: '+teachingPronunciation[model[0]],'small3'),make('▶ Emma – meghallgatom',()=>speakTeachingText(model[0])));
   p.append(make('Kezdjük a 20 mondatot! →',()=>{fresh(i);draw()},'action3'));view.append(p);
  }
  function draw(){
   const a=state.active;if(!a||a.i!==i)return lesson();if(a.idx>=N)return finish();
   stopAudio();view.replaceChildren();hero(icon+' '+title,'Küldetés '+(i+1)+' · '+(a.idx+1)+' / '+N+' · Elsőre jó: '+a.first+' pont');
   view.append(make('← Pályatérkép (mentés)',map),make('📊 Órai részpontszám',report),node('p','Eddigi órai pont: '+score().points+' / '+score().assignedMax+' ('+score().percent+'%)','small3'));
   const [hu,prompt,answer,wrong,why]=a.items[a.idx];
   const p=node('div',undefined,'card3'),hint=node('details');hint.append(node('summary','💡 Segítség – a szabály magyarul'),node('p',rule,'rule3'));hint.open=mode!=='normal';if(mode!=='normal'){hint.append(node('p','Mintamondat: '+model[0],'sentence3'),node('p',model[1],'hu3'));hint.append(node('p',mode==='sni'?'1. Olvasd el a magyar mondatot. 2. Keresd meg az időre vagy személyre utaló szavakat. 3. Nézd meg a mintát. 4. Válaszd ki vagy rakd össze a megfelelő alakot.':'Keresd meg a mondat nyelvtani jelzéseit, majd hasonlítsd össze a mintával.','small3'));}p.append(hint,node('p',hu,'hu3'));
   if(prompt)p.append(node('p',prompt,'sentence3'));
   const choices=node('div',undefined,'choices3'),feedback=node('div',undefined,'feedback3'),next=node('div');feedback.setAttribute('role','status');feedback.hidden=true;
   function showCorrect(){
    feedback.hidden=false;feedback.className='feedback3 good3';feedback.textContent=(a.misses?'✓ Kijavítottad! (0 pont ebben a körben.) ':'✓ Helyes! +1 pont. ')+'Miért? '+why;
    const full=Array.isArray(answer)?answer.join(' '):prompt.includes('___')?prompt.replace('___',answer):answer;
    feedback.append(node('p',full,'hu3'));choices.querySelectorAll('button').forEach(b=>b.disabled=true);
    next.replaceChildren(make(a.idx===N-1?'Küldetés eredménye →':'Következő →',()=>{a.idx++;a.misses=0;a.solved=false;store();if(a.idx===N)finish();else draw()},'action3'));
   }
   function check(ok){
    if(a.solved)return;feedback.hidden=false;
    if(!ok){a.misses++;store();feedback.className='feedback3 try3';feedback.textContent='Még nem ez a jó megoldás. Miért? '+why+' Próbáld újra! A továbbjutáshoz egy teljesen hibátlan körre lesz szükség.';return}
    a.solved=true;a.solvedCount++;if(a.misses===0)a.first++;store();showCorrect();next.firstChild.focus({preventScroll:true});
   }
   if(Array.isArray(answer)){
    const target=node('div',undefined,'answer3');target.setAttribute('aria-label','A mondatod');p.append(target);let selected=[];
    const cards=shuffled(answer.map((word,n)=>({word,n})));
    const build=()=>{target.replaceChildren();selected.forEach(v=>target.append(node('span',v.word,'chip3')));if(!selected.length)target.append(node('span','Itt épül a mondatod…','small3'))};
    const reset=()=>{selected=[];choices.querySelectorAll('button').forEach(b=>b.disabled=false);build()};
    cards.forEach(v=>{const b=make(v.word,()=>{selected.push(v);b.disabled=true;build();if(selected.length===answer.length){const ok=selected.every((x,j)=>x.word===answer[j]);check(ok);if(!ok)reset()}},'tile3');choices.append(b)});
    p.append(choices,make('Újrakezdem a mondatot',()=>{if(!a.solved)reset()}));build();
   }else{
    const options=shuffled([answer,...wrong.split('|').slice(0,2)]);
    options.forEach(v=>{const b=make(v,()=>{if(v!==answer)b.disabled=true;check(v===answer)},'tile3');choices.append(b)});p.append(choices);
   }
   p.append(feedback,next);view.append(p);if(a.solved)showCorrect();else if(a.misses){feedback.hidden=false;feedback.className='feedback3 try3';feedback.textContent='Korábban már próbálkoztál ezzel a mondattal. '+why;}
  }
  function finish(){
   const a=state.active;if(!a||a.i!==i||a.idx!==N||a.solvedCount!==N)return;
   const passed=a.first===N;state.history.push({i,first:a.first,time:new Date().toISOString()});state.active=null;
   if(passed&&i===nextStation())state.completed.push(i);if(completed()===goal)state.ended=new Date().toISOString();store();
   view.replaceChildren();hero(passed?'⭐ Hibátlan küldetés!':'🔁 Új kihívás vár!','Elsőre helyes: '+a.first+' / '+N+' pont.');
   const p=node('div',undefined,'card3');p.append(node('p',passed?(i+1===goal?'Mind a húsz mondat elsőre helyes. Az összes kijelölt állomást teljesítetted.':'Mind a húsz mondat elsőre helyes. Megnyílt a következő állomás.'):'A javítás sikerült, de a következő pálya még zárva marad. Új, másik 20 mondattal próbálkozhatsz.','rule3'));
   if(!passed)p.append(make('Új 20 mondat →',()=>{fresh(i);draw()},'action3'));else if(i+1<goal)p.append(make('Következő állomás →',()=>stage(i+1),'action3'));else p.append(make('🏆 Végső eredmény',report,'action3'));
   p.append(make('📊 Kimutatás',report),make('Pályatérkép',map));view.append(p);
  }
  if(state.active?.i===i)draw();else lesson();
 }
 if(state.active&&state.active.i===nextStation())stage(state.active.i);else map();
}

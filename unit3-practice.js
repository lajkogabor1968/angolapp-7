
/* Guided Unit 3 grammar game, scoped to the new tab. */
function unit3Practice(){
 const root=node('section',undefined,'u3game');
 content.append(root);
 const css=node('style');
 css.textContent='.u3game{--ink:#172a4a;--blue:#245ba7;color:var(--ink);font-family:inherit}.u3game *{box-sizing:border-box}.u3game .hero{background:linear-gradient(125deg,#142c55,#245ba7 58%,#087e8b);color:white;border-radius:22px;padding:1.5rem;box-shadow:0 6px 18px #172a4a30}.u3game .hero h3{color:white;font-size:clamp(1.6rem,4vw,2.4rem);margin:.35rem 0}.u3game .hero p{color:white;max-width:65ch}.u3game .track{height:13px;border-radius:20px;background:#d9e8f4;overflow:hidden;margin:.6rem 0}.u3game .track span{display:block;height:100%;background:#32d6ab;border-radius:20px;transition:width .25s}.u3game .map{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:12px;margin:1rem 0}.u3game button{white-space:normal;min-height:48px;line-height:1.3;font-weight:650;cursor:pointer}.u3game .station{background:#e8f1ff;border:2px solid #8db4e9;color:#183967;border-radius:17px;padding:.9rem;display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:6px;min-height:114px}.u3game .station:nth-child(3n+2){background:#e2f6f1;border-color:#75cbbb;color:#14594c}.u3game .station:nth-child(3n){background:#fff1dc;border-color:#e4b46e;color:#784a16}.u3game .station:disabled{opacity:.55;cursor:default}.u3game .station .sym{font-size:1.7rem}.u3game .card3{background:#f4f8ff;border:1px solid #c3d6ed;border-radius:19px;margin:1rem 0;padding:clamp(.85rem,3vw,1.5rem)}.u3game .rule3{background:#fff6d9;border-left:5px solid #d59b28;padding:1rem;border-radius:10px;color:#47330b;line-height:1.65}.u3game .sentence3{font-size:clamp(1.4rem,4.5vw,2.2rem);font-weight:750;color:#193e79;line-height:1.4;overflow-wrap:anywhere}.u3game .hu3{font-size:1.15rem;font-weight:650}.u3game .choices3{display:flex;flex-wrap:wrap;gap:10px;margin:1rem 0}.u3game .tile3{background:white;border:2px solid #94b5df;color:#193e79;border-radius:14px;padding:.8rem 1.25rem;font-size:1.15rem;min-width:85px}.u3game .tile3:hover:not(:disabled){background:#e3efff;border-color:#245ba7}.u3game .tile3:disabled{opacity:.55}.u3game .answer3{min-height:66px;background:#e2edf9;border:2px dashed #85a9d2;border-radius:12px;padding:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.u3game .feedback3{margin:1rem 0;padding:1rem;border-radius:12px;line-height:1.6;overflow-wrap:anywhere}.u3game .good3{background:#ddf7e8;color:#135b39;border:2px solid #79cba2}.u3game .try3{background:#fff0d6;color:#754411;border:2px solid #edc57d}.u3game .action3{background:#245ba7;color:white;border:0;border-radius:12px;padding:.8rem 1.2rem}.u3game .secondary3{background:#e7edf5;border:1px solid #aebed3;color:#193e79;border-radius:12px;padding:.7rem 1rem;margin:.5rem .3rem .5rem 0}.u3game button:focus-visible{outline:3px solid #e6a32e;outline-offset:3px}.u3game .small3{font-size:.92rem;color:#355171}.u3game .tag3{font-weight:bold;letter-spacing:.04em;font-size:.8rem}.u3game .chip3{padding:.45rem .65rem;background:white;border-radius:8px;font-weight:bold;color:#193e79}@media(max-width:480px){.u3game .map{grid-template-columns:repeat(2,minmax(0,1fr))}.u3game .tile3{flex:1;min-width:0}.u3game .hero{padding:1rem}}';
 root.append(css);
 const view=node('div');root.append(view);
 const key='unit3Practice.v1.'+level;
 let completed=load(key,[]);if(!Array.isArray(completed))completed=[];
 completed=[...new Set(completed.filter(x=>Number.isInteger(x)&&x>=0&&x<u3Data.length))];
 const make=(label,fn,cls='secondary3')=>button(label,fn,cls);
 function hero(title,sub){
  const h=node('div',undefined,'hero'),tag=node('div','UNIT 3  /  GRAMMAR QUEST','tag3');
  h.append(tag,node('h3',title),node('p',sub),node('p','🏅 '+completed.length+' / '+u3Data.length+' teljesített küldetés'));
  const track=node('div',undefined,'track'),fill=node('span');fill.style.width=(100*completed.length/u3Data.length)+'%';track.append(fill);h.append(track);view.append(h);
 }
 function map(){
  stopAudio();view.replaceChildren();hero('Időutazó küldetés','Indulj az első állomásról! Minden szabályt magyarul tanulunk meg, majd játék közben kipróbáljuk. Nem kell előre tudnod angolul.');
  view.append(node('p','Haladj sorban. A következő pálya akkor nyílik meg, amikor az előzőt megoldottad. Bármelyik teljesített pályát újrajátszhatod.','small3'));
  const m=node('div',undefined,'map');u3Data.forEach(([icon,title],i)=>{
    const unlocked=i===0||completed.includes(i)||completed.includes(i-1);
    const b=make('',()=>stage(i),'station');b.disabled=!unlocked;
    b.append(node('span',icon,'sym'),node('span',(i+1)+'. '+title),node('span',completed.includes(i)?'✓ Teljesítve':unlocked?'▶ Indulás':'🔒 Zárva','small3'));m.append(b);
  });view.append(m);
  if(completed.length===u3Data.length)view.append(node('p','🏆 Minden küldetést teljesítettél! Játszd újra, amelyik még nehéz.','rule3'));
  view.append(make('Haladás törlése',()=>{if(confirm('Újrakezded a küldetéseket?')){completed=[];save(key,completed);map()}}));
 }
 function stage(i){
  const [icon,title,rule,model,bank]=u3Data[i];let idx=0,first=0;
  const items=bank; // same foundational coverage at every level; fewer distractors for SNI/BTMN
  function lesson(){
   stopAudio();view.replaceChildren();hero(icon+' '+title,'Küldetés '+(i+1)+' / '+u3Data.length);
   view.append(make('← Pályatérkép',map));
   const p=node('div',undefined,'card3');p.append(node('h4','Először nézd meg!'),node('p',rule,'rule3'),node('p',model[0],'sentence3'),node('p',model[1],'hu3'));
   if(typeof teachingPronunciation!=='undefined'&&teachingPronunciation[model[0]]){p.append(node('p','Kiejtés: '+teachingPronunciation[model[0]],'small3'),make('▶ Emma – meghallgatom',()=>speakTeachingText(model[0])))}
   p.append(make('Kezdjük a játékot! →',draw,'action3'));view.append(p);
  }
  function draw(){
   stopAudio();view.replaceChildren();hero(icon+' '+title,'Küldetés '+(i+1)+' · '+(idx+1)+' / '+items.length+' feladat');
   view.append(make('← Pályatérkép',map));
   const [hu,prompt,answer,wrong,why]=items[idx];
   const p=node('div',undefined,'card3'),hint=node('details');
   hint.append(node('summary','💡 Segítség – a szabály magyarul'),node('p',rule,'rule3'));hint.open=level!=='normal';
   p.append(hint,node('p',hu,'hu3'));
   if(prompt)p.append(node('p',prompt,'sentence3'));
   const choices=node('div',undefined,'choices3'),feedback=node('div',undefined,'feedback3'),next=node('div');
   feedback.setAttribute('role','status');feedback.hidden=true;
   let misses=0,done=false;
   function check(ok){
    if(done)return;feedback.hidden=false;
    if(!ok){misses++;feedback.className='feedback3 try3';feedback.textContent='Még nem ez a jó megoldás. Miért? '+why+' Próbáld újra!';return}
    done=true;if(misses===0)first++;
    feedback.className='feedback3 good3';feedback.textContent='✓ Helyes! Miért? '+why;
    const full=Array.isArray(answer)?answer.join(' '):prompt.includes('___')?prompt.replace('___',answer):answer;
    feedback.append(node('p',full,'hu3'),node('p',hu.replace(' Építsd meg!','')));
    choices.querySelectorAll('button').forEach(b=>b.disabled=true);
    next.replaceChildren(make(idx===items.length-1?'Küldetés eredménye →':'Következő →',()=>{idx++;if(idx===items.length)finish();else draw()},'action3'));next.firstChild.focus({preventScroll:true});
   }
   if(Array.isArray(answer)){
    p.append(node('p','Kattints a szókártyákra a helyes sorrendben!','small3'));
    const target=node('div',undefined,'answer3');target.setAttribute('aria-label','A mondatod');p.append(target);
    let selected=[];const cards=shuffled(answer.map((word,n)=>({word,n})));
    const build=()=>{target.replaceChildren();selected.forEach(v=>target.append(node('span',v.word,'chip3')));if(!selected.length)target.append(node('span','Itt épül a mondatod…','small3'))};
    const reset=()=>{selected=[];choices.querySelectorAll('button').forEach(b=>b.disabled=false);build()};
    cards.forEach(v=>{const b=make(v.word,()=>{selected.push(v);b.disabled=true;build();if(selected.length===answer.length){const ok=selected.every((x,j)=>x.word===answer[j]);check(ok);if(!ok)reset()}},'tile3');choices.append(b)});
    p.append(choices);const undo=make('Újrakezdem a mondatot',()=>{if(!done)reset()});p.append(undo);build();
   }else{
    const options=shuffled([answer,...wrong.split('|').slice(0,level==='normal'?2:1)]);
    options.forEach(v=>{const b=make(v,()=>{if(v!==answer)b.disabled=true;check(v===answer)},'tile3');choices.append(b)});p.append(choices);
   }
   p.append(feedback,next);view.append(p);
  }
  function finish(){
   if(!completed.includes(i)){completed.push(i);save(key,completed)}
   view.replaceChildren();hero('⭐ Küldetés teljesítve!','Minden megoldást megtaláltál. Első próbálkozásra: '+first+' / '+items.length+'.');
   const p=node('div',undefined,'card3');p.append(node('h4',icon+' '+title),node('p',rule,'rule3'),make('Újrajátszom',()=>stage(i)),make('Pályatérkép',map));
   if(i+1<u3Data.length)p.append(make('Következő küldetés →',()=>stage(i+1),'action3'));else p.append(make('🏆 Eredmény megtekintése',map,'action3'));view.append(p);
  }
  lesson();
 }
 map();
}

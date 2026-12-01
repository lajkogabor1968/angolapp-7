'use strict';
const el=id=>document.getElementById(id), content=el('content'), sections=['Olvasmány','Szókincs','Nyelvtan','Reading','Listening','Writing','Gyakorlás','Lecketeszt','Saját teszt','Interaktív munkafüzet','Teszt és témazáró'];
function load(k,d){try{return JSON.parse(localStorage.getItem('angolapp7.'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('angolapp7.'+k,JSON.stringify(v))}catch{}}
let unit=Math.max(0,lessons.findIndex(l=>l.id===load('lesson','3a'))), level=load('level','normal'), slow=load('slow',false), tab=0, round, selection, vocabMode='mixed';
if(!['sni','btmn','normal'].includes(level))level='normal';
const current=()=>lessons[unit];
function node(tag,t,cls){const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n}
function button(label,fn,cls){const b=node('button',label,cls);b.type='button';b.addEventListener('click',fn);return b}
function english(tag,t,cls){const n=node(tag,t,cls);n.lang='en';return n}
function detail(label,parent){const d=node('details');d.append(node('summary',label));parent.append(d);return d}
let activeAudio=null, player=null, token=0;
function stopAudio(){token++;if('speechSynthesis' in window)window.speechSynthesis.cancel();if(player){player.pause();player=null}if(activeAudio){activeAudio.textContent=activeAudio.dataset.idle;activeAudio.setAttribute('aria-label',activeAudio.dataset.label);activeAudio=null}el('soundStatus').textContent='';}
function play(b,group,from,to,id){const same=b===activeAudio;stopAudio();if(same)return;activeAudio=b;b.textContent=b.dataset.idle==='▶'?'■':'■ Leállítás';b.setAttribute('aria-label','Leállítás');const mine=token;const lesson=lessons.find(l=>l.id===id);if(!lesson||!lesson[group])return stopAudio();let i=from;
// The full reading and every individual word use bundled MP3 recordings, not network TTS.
function next(){if(mine!==token)return;if(i>to){stopAudio();return}
const whole=from===0&&to===lesson[group].length-1&&['reading','short'].includes(group);
const path=id+'/'+group+(whole?'full':i)+'.mp3';
playNeuralFile(path,mine,()=>{i=whole?to+1:i+1;next()},slow?.78:1);
}next()}
function listenButton(g,a,z,caption,label,id=current().id){const b=button(caption,()=>play(b,g,a,z,id),'listen');b.dataset.idle=caption;b.dataset.label=label;b.setAttribute('aria-label',label);b.title=label;return b}
function speedSwitch(){const l=node('label',undefined,'speed'),i=node('input');i.type='checkbox';i.checked=slow;i.addEventListener('change',()=>{slow=i.checked;save('slow',slow);stopAudio();document.querySelectorAll('.speed input[type=checkbox][data-audio]').forEach(c=>c.checked=slow)});i.dataset.audio='1';l.append(i,document.createTextNode('Lassú hang'));return l}
function sectionNav(){const nav=el('tabs');nav.replaceChildren();const go=i=>{tab=i;activate()};const add=i=>{const b=button(sections[i],()=>go(i));b.setAttribute('aria-current',String(tab===i));nav.append(b)};[0,1,2].forEach(add);const s=node('select');s.setAttribute('aria-label','Gyakorlófeladatok');const p=node('option','Feladatok');p.value='';p.disabled=true;s.append(p);['Olvasásértés','Hallásértés','Írás','Vegyes gyakorlás'].forEach((n,i)=>{const o=node('option',n);o.value=String(i+3);s.append(o)});s.value=tab>=3&&tab<=6?String(tab):'';s.classList.toggle('selected',!!s.value);s.addEventListener('change',()=>go(Number(s.value)));nav.append(s);add(7);add(8);add(9);add(10)}
function bookLessonFinder(){const root=el('tabs');const old=document.getElementById('bookLessonFinder');if(old)old.remove();const d=node('details');d.id='bookLessonFinder';d.style.cssText='margin:.7rem 0;padding:.7rem;border:1px solid currentColor;border-radius:10px';d.append(node('summary','📘 Tankönyvi leckék és kapcsolódó feladatok'));const label=node('label','Keresés leckecím, leckekód vagy nyelvtan szerint');const input=node('input');input.type='search';input.placeholder='Pl. 3a, Life events, past simple';input.style.cssText='display:block;width:100%;padding:.6rem;font:inherit';label.append(input);const out=node('div'),status=node('p');status.setAttribute('role','status');d.append(label,status,out);root.before(d);const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();function draw(){out.replaceChildren();let q=norm(input.value),n=0;lessons.forEach((l,i)=>{const grammar=Array.isArray(l.grammar)?l.grammar.map(x=>Array.isArray(x)?x[0]:x.title||x.topic||'').join(' '):'';if(q&&!norm(l.id+' '+l.title+' '+(l.theme||'')+' '+grammar).includes(q))return;n++;const card=node('details');card.append(node('summary',l.title+(unit===i?' · aktuális':'')),node('p','Ajánlott a tankönyv '+l.id+' leckéjének feldolgozásakor vagy utána. Válaszd ki a gyakorlandó készséget.'));const share=node('a','Megosztható leckelink');share.href='?lecke='+encodeURIComponent(l.id)+'&mode='+encodeURIComponent(level);share.style.display='block';card.append(share);for(const j of [0,1,2,3,4,5,6,7,9]){const task=node('a',sections[j]);task.href='?lecke='+encodeURIComponent(l.id)+'&feladat='+j+'&mode='+encodeURIComponent(level);task.style.cssText='display:inline-block;padding:.5rem;margin:.15rem;border:1px solid currentColor;border-radius:8px';task.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();history.replaceState(null,'',task.href);unit=i;tab=j;save('lesson',current().id);activate()};card.append(task)}out.append(card)});status.textContent=n+' találat'}input.oninput=draw;draw();}
function activate(){syncLessonLink();stopAudio();round=null;content.replaceChildren();document.body.classList.toggle('sni',level==='sni');el('level').value=level;el('chapters').replaceChildren();lessons.forEach((l,i)=>{const b=button(l.title,()=>{unit=i;tab=0;activate();window.scrollTo(0,0)});b.setAttribute('aria-current',String(unit===i));el('chapters').append(b)});sectionNav();bookLessonFinder();el('lesson').textContent=tab===10?'Teszt és témazáró':tab===8?'Egyéni gyakorlás':current().id==='3d'?'3D · Famous people / Looking back – 28. oldal':current().title;el('theme').textContent=tab===8||tab===10?'':current().theme;if(tab===0)reading();else if(tab===1)vocabulary();else if(tab===2)grammar();else if(tab===8)customSetup();else if(tab===9)workbookHome();else if(tab===10)assessmentsHome();else introduction()}
function readingRows(parent,group){const rows=current()[group],bar=node('div',undefined,'reader-tools'),list=node('div',undefined,'sentences');const help=button('Fordítás és kiejtés',()=>setHelp(help.getAttribute('aria-pressed')!=='true'));function setHelp(v){help.setAttribute('aria-pressed',String(v));list.classList.toggle('with-help',v)}setHelp(true);bar.append(listenButton(group,0,rows.length-1,'▶ Felolvasás','Teljes olvasmány felolvasása'),help);parent.append(bar,list);rows.forEach(([en,hu,phon],i)=>{const r=node('div',undefined,'row audio-row'),w=node('div');w.append(english('p',en,'en'),node('p',hu,'translation'),node('p',phon,'phon'));r.append(w,listenButton(group,i,i,'▶','Felolvasás: '+en));list.append(r)})}
function audioHeading(t){const h=node('div',undefined,'audio-heading');h.append(node('h3',t),speedSwitch());content.append(h)}
function reading(){if(['3c','3d'].includes(current().id)){guidedLesson();return}audioHeading('Olvasmány');if(level==='sni'){readingRows(content,'short');readingRows(detail('Hosszabb olvasmány',content),'reading')}else readingRows(content,'reading');content.append(node('p','A magyar betűs kiejtés segít az olvasásban. A th hangnál a nyelv hegye a fogak közé kerül. A pontosabb hangzáshoz hallgasd meg a felolvasást.','note'));const [t,p,e]=current().talk;detail('Beszédgyakorlat · '+t,content).append(node('p',p),english('p',e,'en'))}
function shuffled(xs){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function choices([prompt,answer,...wrong],extra={}){return {prompt,answer,options:shuffled([answer,...shuffled([...new Set(wrong.filter(w=>w!==answer))]).slice(0,level==='sni'?1:2)]),...extra}}
const vocabKey=(l,i)=>l.id+'|'+l.vocab[i][0]+'|'+l.vocab[i][1];const difficultWords=()=>load('vocabDifficult',{});
function wordQuestion(i,mode,l=current()){const [en,hu,phon]=l.vocab[i],key=vocabKey(l,i),extra={wordKey:key,wordEn:en,wordHu:hu,wordIndex:i,lessonId:l.id};if(mode==='mixed'){const modes=level==='sni'?['enhu','huen','listen']:['enhu','huen','listen','write'];mode=modes[i%modes.length]}if(mode==='write'&&level!=='sni')return {...extra,prompt:'Írd be angolul: '+hu,answer:en,hint:'Első betű: '+en[0]+' · '+phon};if(mode==='write')mode='huen';const dir=mode==='huen'?1:0,answer=l.vocab[i][1-dir],term=l.vocab[i][dir],wrong=l.vocab.filter(w=>w[dir]!==term&&w[1-dir]!==answer).map(w=>w[1-dir]);return choices([mode==='listen'?'Hallgasd meg a szót! Mit jelent?':dir?'Hogyan mondod angolul? '+term:'Mit jelent magyarul? '+term,answer,...wrong],{...extra,...(mode==='listen'?{wordAudio:i}:{})})}
function wordRound(mode=vocabMode){const l=current(),hard=difficultWords();let ids=l.vocab.map((_,i)=>i);if(mode==='hard')ids=ids.filter(i=>hard[vocabKey(l,i)]);return shuffled(ids).slice(0,level==='sni'?5:level==='btmn'?8:10).map(i=>wordQuestion(i,mode==='hard'?'mixed':mode,l))}
function flashcards(){const l=current(),ids=shuffled(l.vocab.map((_,i)=>i)),hard=difficultWords(),learned=load('learned',{});let index=0,reverse=false,known=0;function draw(){stopAudio();content.replaceChildren(node('h3','Szókártyák'),button('Vissza a szókincshez',activate));if(index===ids.length){content.append(node('p','Végignézted az összes kártyát! '+known+' szót már tudsz.','success'),button('Új kör',flashcards,'primary'),button('Szóteszt indítása',()=>{vocabMode='mixed';startRound(wordRound())},'primary'));return}const i=ids[index],[en,hu,phon]=l.vocab[i],key=vocabKey(l,i),meter=node('progress');meter.max=ids.length;meter.value=index;meter.setAttribute('aria-label','Szókártyák haladása');content.append(node('p',(index+1)+' / '+ids.length),meter,button(reverse?'Magyar → angol':'Angol → magyar',()=>{reverse=!reverse;draw()}));const card=node('div',undefined,'panel');card.append(reverse?node('p',hu,'question'):english('p',en,'question'));if(!reverse)card.append(listenButton('vocab',i,i,'▶ Meghallgatás','Szó meghallgatása',l.id),speedSwitch());const reveal=button('Mutasd a megoldást',()=>{reveal.remove();card.append(reverse?english('p',en,'question'):node('p',hu,'question'),node('p',phon,'phon'));if(reverse)card.append(listenButton('vocab',i,i,'▶ Meghallgatás','Szó meghallgatása',l.id),speedSwitch());const bar=node('div',undefined,'actions');function next(ok){learned[key]=ok;hard[key]=!ok;save('learned',learned);save('vocabDifficult',hard);if(ok)known++;index++;draw()}bar.append(button('Még gyakorlom',()=>next(false)),button('Tudom',()=>next(true),'primary'));card.append(bar)},'primary');card.append(reveal);content.append(card)}draw()}
function vocabulary(){audioHeading('Szókincs');const p=node('div',undefined,'panel'),tools=node('div',undefined,'actions');p.append(node('h4','Szótanulás és szótesztek'),node('p','Válassz gyakorlási módot! Minden feladat után azonnali visszajelzést kapsz.'));tools.append(button('Szókártyák',flashcards,'primary'));[['enhu','Angol → magyar'],['huen','Magyar → angol'],['listen','Hallás utáni szófelismerés'],['write',level==='sni'?'Angol szó kiválasztása':'Angol szó beírása'],['mixed','Vegyes szóteszt']].forEach(([m,label])=>tools.append(button(label,()=>{vocabMode=m;startRound(wordRound(m))})));const n=current().vocab.filter((_,i)=>difficultWords()[vocabKey(current(),i)]).length,hard=button('Nehéz szavak ismétlése ('+n+')',()=>{vocabMode='hard';const items=wordRound();if(items.length)startRound(items);else activate()});hard.disabled=!n;tools.append(hard);p.append(tools);content.append(p,node('h4','Szótár és kiejtés'));const search=node('input');search.type='search';search.placeholder='Keresés angolul vagy magyarul';search.setAttribute('aria-label','Szókincs keresése');let onlyNew=false;const learned=load('learned',{}),rows=[],filter=button('Csak a még nem megtanult szavak',()=>{onlyNew=!onlyNew;filter.setAttribute('aria-pressed',String(onlyNew));refresh()}),summary=node('p',undefined,'note');filter.setAttribute('aria-pressed','false');content.append(search,filter,summary);function refresh(){let visible=0;const q=search.value.trim().toLocaleLowerCase('hu');rows.forEach(x=>{const show=(!onlyNew||!learned[x.key])&&x.text.includes(q);x.row.hidden=!show;x.row.style.display=show?'':'none';if(show)visible++});summary.textContent=rows.filter(x=>learned[x.key]).length+' / '+rows.length+' megtanult szó · '+visible+' látható'}search.addEventListener('input',refresh);current().vocab.forEach(([en,hu,phon],i)=>{const r=node('div',undefined,'row audio-row'),w=node('div'),key=vocabKey(current(),i);w.append(english('span',en,'en'),node('span',' – '+hu),node('p',phon,'phon'));const mark=button(learned[key]?'✓ Tudom':'Tanulom',()=>{learned[key]=!learned[key];save('learned',learned);mark.textContent=learned[key]?'✓ Tudom':'Tanulom';mark.setAttribute('aria-pressed',String(!!learned[key]));refresh()});mark.setAttribute('aria-pressed',String(!!learned[key]));w.append(mark);r.append(w,listenButton('vocab',i,i,'▶','Felolvasás: '+en));content.append(r);rows.push({row:r,key,text:(en+' '+hu).toLocaleLowerCase('hu')})});refresh()}
function grammar(){content.append(node('h3','Nyelvtan'));current().grammar.forEach(([t,en,hu,rule],i)=>{const d=detail(t,content);d.open=i===0;d.append(node('p',rule));teachingExample(d,en,hu)})}
function normalized(t){return t.toLowerCase().replace(/[’‘]/g,"'").replace(/\bdidn't\b/g,'did not').replace(/\bcouldn't\b/g,'could not').replace(/\bwasn't\b/g,'was not').replace(/\bweren't\b/g,'were not').replace(/\bcan't\b/g,'cannot').replace(/[-‐‑–]/g,' ').replace(/[^a-z0-9'\s]/g,'').trim().replace(/\s+/g,' ')}
function writingItem([prompt,answer,...alternatives]){if(level==='sni'){const parts=answer.replace(/[.?!]$/,'').split(' '),word=parts.pop();return {prompt,context:parts.join(' ')+' ____',answer:word,hint:'A hiányzó szó első betűje: '+word[0]+'.'}}return {prompt,answer,alternatives,hint:'Mondatkezdés: '+answer.split(' ').slice(0,2).join(' ')+' …'}}
const practiceKinds=['Szókincs','Mondatok és nyelvtan','Olvasásértés','Hallásértés','Írás','Munkafüzet'];
function pool(l,k){if(k===5)return workbookPool(l);const lim=level==='sni'?2:level==='btmn'?3:Infinity;if(k===0)return l.vocab.map((_,i)=>wordQuestion(i,level==='normal'&&i%2?'huen':'enhu',l));if(k===1)return (level==='sni'?l.q.slice(0,4):l.q).map(q=>choices(q));if(k===2)return l.readQs.slice(0,level==='sni'?2:4).map(q=>choices(q,{read:true,lessonId:l.id}));if(k===3)return l.listen.slice(0,lim).map(([script,...q],i)=>choices(q,{audio:i,transcript:script,lessonId:l.id}));return l.writing.slice(0,lim).map(writingItem)}
function customItems(){const groups=[];for(const u of selection.units)for(const k of selection.kinds)groups.push(shuffled(pool(lessons[u],k)));const items=[];while(items.length<selection.count){const active=shuffled(groups.filter(g=>g.length));if(!active.length)break;for(const g of active){items.push(g.pop());if(items.length===selection.count)break}}return shuffled(items)}
function customSetup(){selection||={units:[unit],kinds:[0,1],count:10};content.append(node('h3','Saját teszt'));function checks(t,names,key){const f=node('fieldset');f.append(node('legend',t));names.forEach((n,i)=>{const l=node('label',undefined,'speed'),c=node('input');c.type='checkbox';c.checked=selection[key].includes(i);c.addEventListener('change',()=>{selection[key]=c.checked?[...selection[key],i]:selection[key].filter(j=>j!==i);update()});l.append(c,document.createTextNode(n));f.append(l,document.createTextNode(' '))});content.append(f)}checks('Leckék',lessons.map(l=>l.title),'units');checks('Feladattípusok',practiceKinds,'kinds');const l=node('label','Kérdések száma '),c=node('select');[5,10,15,20].forEach(n=>{const o=node('option',String(n));o.value=String(n);c.append(o)});c.value=String(selection.count);c.addEventListener('change',()=>{selection.count=Number(c.value);update()});l.append(c);content.append(l);const bar=node('div',undefined,'actions'),start=button('Kezdés',()=>startRound(customItems()),'primary');bar.append(start);content.append(bar);function update(){const n=customItems().length;start.disabled=!n;start.textContent=n?'Kezdés · '+n+' feladat':'Válassz leckét és feladattípust'}update()}
function questions(){if(tab===1)return wordRound();if(tab===8)return customItems();if(tab===9)return workbookGroup?workbookItems(workbookGroup):[];const l=current(),easy=level==='sni',mid=level==='btmn',v=pool(l,0),g=pool(l,1),r=pool(l,2),a=pool(l,3),w=pool(l,4);if(tab===3)return r;if(tab===4)return a;if(tab===5)return w;if(tab===6)return shuffled([...shuffled(v).slice(0,easy?3:mid?5:7),...shuffled(g).slice(0,easy?2:mid?4:6)]);return shuffled([...shuffled(r).slice(0,easy?1:2),...shuffled(a).slice(0,easy?1:2),...shuffled(w).slice(0,easy?1:2),...shuffled(v).slice(0,easy?1:mid?2:3),...shuffled(g).slice(0,easy?2:mid?3:4)])}
const infos=['Olvasd el a szöveget, majd válaszolj!','Hallgasd meg a részletet, majd válassz!','Írd be a választ angolul!','Gyakorold a szavakat és a nyelvtant!','Az elsőre helyes válaszokért jár pont.'];
function introduction(){const items=questions();content.append(node('h3',sections[tab]),node('p',infos[tab-3]));if(tab===7){const best=load('best',{})[current().id+'-'+level];if(best!==undefined)content.append(node('p','Eddigi legjobb: '+best+'%','note'))}content.append(button('Kezdés · '+items.length+' feladat',()=>startRound(items),'primary'))}
function startRound(items,review=false){round={items,index:0,first:0,fixed:0,missed:[],attempts:0,review};show()}
function show(){stopAudio();content.replaceChildren();if(round.index>=round.items.length){finish();return}const q=round.items[round.index],total=round.items.length,title=node('h3',sections[tab]+' · '+(round.index+1)+' / '+total);title.tabIndex=-1;content.append(title);title.focus({preventScroll:true});const meter=node('progress');meter.max=total;meter.value=round.index;meter.setAttribute('aria-label','Teljesített feladat');content.append(meter);if(q.read){const d=detail('Olvasmány megnyitása',content);d.open=tab===3||level==='sni';(lessons.find(l=>l.id===q.lessonId)||current())[level==='sni'?'short':'reading'].forEach(([en,hu])=>{d.append(english('p',en));if(level==='sni')d.append(node('p',hu,'note'));else if(level==='btmn')detail('Magyarul',d).append(node('p',hu))})}const label=node('p',q.prompt,'question');label.id='taskPrompt';content.append(label);if(q.audio!==undefined||q.wordAudio!==undefined){const bar=node('div',undefined,'reader-tools'),g=q.audio!==undefined?'listen':'vocab',i=q.audio??q.wordAudio;bar.append(listenButton(g,i,i,'▶ Meghallgatás','Hangrészlet meghallgatása',q.lessonId),speedSwitch());content.append(bar)}if(q.context)content.append(english('p',q.context,'en'));const box=node('div',undefined,'options'),feedback=node('div',undefined,'status'),actions=node('div',undefined,'actions');feedback.setAttribute('role','status');content.append(box,feedback,actions);let completed=false,input;
function done(correct,reveal=false){if(completed)return;if(!correct&&!reveal){if(round.attempts++===0){round.missed.push(q);if(q.wordKey){const hard=difficultWords();hard[q.wordKey]=true;save('vocabDifficult',hard)}}feedback.className='retry';feedback.textContent='Még nem pontos. Próbáld újra!';if(!actions.childElementCount)actions.append(button('Megoldás mutatása',()=>done(false,true)));if(input)input.focus();return}completed=true;if(q.wordKey){const hard=difficultWords();hard[q.wordKey]=!(correct&&!round.attempts);save('vocabDifficult',hard)}if(correct&&!round.attempts)round.first++;if(correct&&round.attempts)round.fixed++;box.querySelectorAll('button,input').forEach(b=>b.disabled=true);feedback.className=correct?'success':'retry';feedback.textContent=(correct?(round.attempts?'Sikerült javítanod! ':'Helyes! '):'Megoldás: ')+q.answer;if(q.transcript)feedback.append(english('p',q.transcript));if(q.wordKey)feedback.append(node('p',q.wordEn+' – '+q.wordHu),listenButton('vocab',q.wordIndex,q.wordIndex,'▶ Kiejtés','Szó kiejtése',q.lessonId));actions.replaceChildren(button(round.index+1===total?'Eredmény':'Tovább',()=>{round.index++;round.attempts=0;show()},'primary'));actions.firstChild.focus({preventScroll:true})}
if(q.options)q.options.forEach(s=>{const b=button(s,()=>{const correct=s===q.answer;if(!correct)b.disabled=true;done(correct)});box.append(b)});else{input=node('input');input.setAttribute('aria-labelledby','taskPrompt');input.lang='en';input.autocomplete='off';input.spellcheck=false;const check=()=>{if(!input.value.trim()){feedback.textContent='Először írj be egy választ.';input.focus();return}done([q.answer,...(q.alternatives||[])].some(s=>normalized(s)===normalized(input.value)))};input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!completed){e.preventDefault();check()}});box.append(input);if(level==='sni'&&q.hint)box.append(node('p',q.hint,'note'));if(level==='btmn'&&q.hint)detail('Kérek segítséget',box).append(node('p',q.hint));box.append(button('Ellenőrzés',check,'primary'))}}
function finish(){const total=round.items.length,pct=total?Math.round(round.first/total*100):0;content.append(node('h3',round.review?'Javítógyakorlás eredménye':'Eredmény'),node('p',pct+'% · '+round.first+' / '+total+' elsőre helyes válasz.','question'),node('p',pct===100?'Gratulálok! Minden feladatot elsőre megoldottál.':pct>=70?'Ügyes munka! A hibás feladatok ismétlésével még jobb lehetsz.':'Minden gyakorlással fejlődsz. Próbáld meg újra a hibás feladatokat!',pct===100?'success':'note'));if(round.fixed)content.append(node('p','Újabb próbálkozással megoldva: '+round.fixed+'.'));if(tab===7&&!round.review){const best=load('best',{}),key=current().id+'-'+level;best[key]=Math.max(best[key]??0,pct);save('best',best);content.append(node('p','Ezen az eszközön a legjobbad: '+best[key]+'%','note'))}if(tab===9&&workbookGroup&&!round.review){const best=load('workbookBest',{}),key=current().id+'|'+workbookGroup.id+'|'+level;best[key]=Math.max(best[key]??0,pct);save('workbookBest',best);}const bar=node('div',undefined,'actions');content.append(bar);if(tab===9)bar.append(button('Vissza a munkafüzethez',workbookHome));if(round.missed.length)bar.append(button('Hibás feladatok újra ('+round.missed.length+')',()=>startRound(round.missed.slice(),true),'primary'));if(tab===8)bar.append(button('Összeállítás módosítása',activate));if(tab===1)bar.append(button('Vissza a szókincshez',activate));bar.append(button('Új kör',()=>{const items=questions();if(items.length)startRound(items);else activate()}),button('Vissza a leckéhez',()=>{tab=0;activate()}))}
el('level').addEventListener('change',e=>{level=e.target.value;save('level',level);activate()});function readLessonLink(){
 const params=new URLSearchParams(location.search);
 const requested=(params.get('lecke')||'').trim().toLowerCase();
 const found=lessons.findIndex(l=>String(l.id).toLowerCase()===requested);
 if(found>=0){unit=found;tab=0;const t=Number(params.get('feladat'));if(Number.isInteger(t)&&t>=0&&t<sections.length)tab=t;}
 if(['normal','btmn','sni'].includes(params.get('mode')))level=params.get('mode');
 return found>=0;
}
function syncLessonLink(){
 const url=new URL(location.href);
 url.searchParams.set('lecke',current().id);
 url.searchParams.set('feladat',String(tab));
 url.searchParams.set('mode',level);
 save('lesson',current().id);
 if(url.href!==location.href)history.replaceState(null,'',url.href);
}
const openedDirectly=readLessonLink();
if(openedDirectly&&'scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('popstate',()=>{if(readLessonLink())activate()});

/* 3C · Tankönyv 32–33. oldal, önálló gyakorlás. */
const edisonText=[
['Thomas Edison was a famous American inventor. He was born in Milan, Ohio, in 1847.','Thomas Edison híres amerikai feltaláló volt. 1847-ben született az ohiói Milanban.'],
['He went to school for only three months. His teachers did not think he was very clever, so his mother, a teacher, taught him at home.','Csak három hónapig járt iskolába. Tanárai nem tartották túl okosnak, ezért tanárnő édesanyja otthon tanította.'],
['He was a curious child and loved reading and doing experiments.','Kíváncsi gyerek volt, szeretett olvasni és kísérletezni.'],
['Edison did many different jobs, but he continued his experiments. He earned money from his inventions.','Edison sokféle munkát végzett, de folytatta a kísérletezést. Pénzt keresett találmányaival.'],
['He often worked with other people, including scientists. He worked hard and spent years improving some of his inventions.','Gyakran dolgozott másokkal, köztük tudósokkal. Keményen dolgozott, és éveket töltött egyes találmányai tökéletesítésével.'],
['He helped develop a practical electric light bulb. He became famous around the world. His work changed people’s lives.','Segített kifejleszteni egy gyakorlatban használható elektromos izzót. Világhírű lett. Munkája megváltoztatta az emberek életét.']];
const edisonGroups=[
['A · Was / were','I/he/she/it → was; you/we/they → were. Tagadás: wasn’t / weren’t. Kérdésben az ige kerül előre.',[
['Where ___ you last night?','were','was','did'],['I ___ at the shopping centre.','was','were','am'],['___ there lots of people?','Were','Was','Did'],['No, there ___.','weren’t','wasn’t','didn’t'],['It ___ boring.','was','were','did'],['___ you and Natalie at home?','Were','Was','Did'],['No, we ___.','weren’t','wasn’t','didn’t'],['___ Alice there, too?','Was','Were','Did'],['Yes, she ___.','was','were','did'],['It ___ great fun.','was','were','did'],['We ___ at our cousins’ house.','were','was','did']]],
['B · Past Simple','Szabályos: -ed; try → tried. Rendhagyó: leave → left, have → had, come → came, swim → swam. Did után alapalak.',[
['Peter ___ (leave) home at eight.','left','leaved','leave'],['He ___ (try) to find a taxi.','tried','tryed','try'],['There ___ (be) a lot of traffic.','was','were','be'],['He ___ (use) his motorbike.','used','useed','uses'],['I ___ (have) a party last weekend.','had','haved','have'],['My friends ___ (come) to my house.','came','comed','come'],['My mother ___ (cook) food.','cooked','cook','cooks'],['My sister ___ (prepare) snacks.','prepared','prepareed','prepares'],['We ___ (have) lots of fun.','had','haved','have'],['What did you ___ (do) last weekend?','do','did','done'],['My family and I ___ (visit) a forest.','visited','visit','visitted'],['Did you ___ (take) any pictures?','take','took','taken'],['We ___ (swim) in the river.','swam','swimmed','swum']]],
['C · Can / could','Can / can’t: jelen; could / couldn’t: múltbeli képesség. Utánuk alapige áll.',[
['I ___ find my sunglasses now. They are lost.','can’t','couldn’t','could'],['___ you play football now?','Can','Did','Was'],['Yes, I ___ play football. I play every week.','can','couldn’t','can’t'],['I ___ play yesterday because the weather was bad.','couldn’t','can’t','can'],['My brother ___ speak French two years ago, but now he can.','couldn’t','can’t','can'],['We ___ go to the beach yesterday because our car broke down.','couldn’t','can’t','can']]],
['D · Adverbs of manner','Melléknév: milyen? Módhatározó: hogyan? Többnyire -ly. Good → well; fast → fast; happy → happily.',[
['He is a careful driver. He drives ___.','carefully','careful','carefuly'],['They are terrible players. They play ___.','terribly','terrible','terriblely'],['The baby is quiet. He is sleeping ___.','quietly','quiet','quietness'],['Mandy is a good painter. She paints ___.','well','good','goodly'],['Tim is a fast runner. He runs ___.','fast','fastly','faster'],['The children were happy. They played ___.','happily','happy','happyly'],['This is an easy exercise. You can do it ___.','easily','easy','easyly'],['Alice is polite. She speaks ___.','politely','polite','politeness']]],
['C · Vocabulary','A szöveg kiemelt szavai és további fontos kifejezései.',[
['What does inventor mean?','feltaláló','találmány','tudós'],['What does curious mean?','kíváncsi','híres','okos'],['What does invention mean?','találmány','feltaláló','kísérlet'],['How do you say villanykörte?','light bulb','light switch','lightning'],['How do you say kísérlet?','experiment','experience','exercise'],['How do you say tudós?','scientist','science','invent']]],
['B · Reading comprehension','A 33. oldal olvasmánya alapján. A szöveg a feladatoknál is megjelenik.',[
['Where and when was Edison born?','In Milan, Ohio, in 1847.','In London in 1847.','In Milan, Italy, in 1874.'],['Who taught him at home?','His mother.','His father.','His uncle.'],['What did he love doing as a child?','Reading and doing experiments.','Playing football.','Travelling around the world.'],['Who did he often work with?','Other people, including scientists.','Only his mother.','Nobody.'],['Which invention is mentioned in the text?','The electric light bulb.','The bicycle.','The television.'],['Why do we remember Edison today?','His work changed people’s lives.','He was a famous singer.','He went to school for many years.'],['How long did he go to school?','Three months.','Three years.','Ten years.']]],
['Sentence challenge · Szorgalmi','Válaszd ki a helyes angol mondatot!',[
['Edison 1847-ben született.','Edison was born in 1847.','Edison were born in 1847.','Edison did born in 1847.'],['Édesanyja otthon tanította.','His mother taught him at home.','His mother teached him at home.','His mother teach him at home.'],['Keményen dolgozott.','He worked hard.','He work hard.','He worked hardly.'],['Nem tudtam tegnap úszni.','I couldn’t swim yesterday.','I couldn’t swam yesterday.','I can’t swim yesterday.'],['A gyerekek boldogan játszottak.','The children played happily.','The children played happy.','The children play happily yesterday.']]]
].map(([title,help,rows],i)=>({id:'tk3c-'+i,title:(i<4?'32. o. · ':'33. o. · ')+title,help,items:rows.map(([prompt,answer,...wrong])=>({prompt,answer,wrong,alternatives:[],edisonGroup:i}))}));
function edisonRoute(){
 const p=node('section',undefined,'panel');p.id='edison-32-33';content.append(p);
 p.append(node('h3','3C · Grammar Practice & Thomas Edison'),node('p','Tankönyv 32–33. oldal · Órai tanulási útvonal, kb. 45 perc. A teljes feladatbank külön gyakorlásra is használható.'));
 const rules=detail('Rövid nyelvtani vázlat (5 perc)',p);rules.open=true;
 edisonGroups.slice(0,4).forEach(g=>rules.append(node('h4',g.title),node('p',g.help)));
 const read=detail('Thomas Edison – bővített olvasmány (8–10 perc)',p);read.open=true;
 const bulb=node('p','💡 Thomas Edison');bulb.style.fontSize='1.25rem';read.append(bulb);
 const speak=button('▶ Angol felolvasás',()=>{if(!('speechSynthesis' in window)){el('soundStatus').textContent='Ezen az eszközön nincs böngészős felolvasás; az eredeti rövid olvasmány hangja lent elérhető.';return;}window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(edisonText.map(x=>x[0]).join(' '));u.lang='en-GB';u.rate=level==='sni'?.75:.9;u.onerror=()=>{el('soundStatus').textContent='A felolvasás nem érhető el ezen az eszközön.'};window.speechSynthesis.speak(u)});
 read.append(speak,button('■ Leállítás',()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel()}));
 edisonText.forEach(([en,hu])=>{read.append(english('p',en,'en'));const d=detail('Magyar jelentés',read);d.open=level==='sni';d.append(node('p',hu))});
 const vocab=detail('Mini szótár (4–5 perc)',p);
 [['inventor','feltaláló'],['invention','találmány'],['curious','kíváncsi'],['experiment','kísérlet'],['scientist','tudós'],['light bulb','villanykörte'],['earn money','pénzt keres'],['improve','tökéletesít'],['work hard','keményen dolgozik'],['be born','megszületik']].forEach(([a,b])=>vocab.append(node('p',a+' – '+b)));
 const counts=level==='sni'?[3,3,2,3,2,3]:level==='btmn'?[4,4,3,4,3,4]:[5,5,4,5,3,6];
 const selected=edisonGroups.slice(0,6).flatMap((g,i)=>g.items.slice(0,counts[i]));
 const route={id:'tk3c-route',title:'32–33. o. · Órai útvonal',help:'Az elolvasott szöveg és a nyelvtani vázlat után.',items:selected};
 function start(g){if('speechSynthesis' in window)window.speechSynthesis.cancel();tab=9;activate();workbookGroup=g;startRound(workbookItems(g))}
 p.append(node('h4','Órai gyakorlás (kb. 25 perc)'),node('p',selected.length+' feladat · '+(level==='sni'?'két válaszlehetőség, magyar olvasási segítség':level==='btmn'?'választás és segítséggel történő beírás':'önálló válaszadás és választás')+' · minden válasz után azonnali ellenőrzés és hibajavítás.'),button('Órai gyakorlás indítása · '+selected.length+' feladat',()=>start(route),'primary'));
 const more=detail('Külön feladatcsoportok és szorgalmi',p);
 edisonGroups.forEach(g=>more.append(node('p',g.title+' · '+g.items.length+' feladat'),button('Indítás: '+g.title,()=>start(g))));
}
const baseWorkbookItems=workbookItems;
workbookItems=function(g){
 if(!g.id.startsWith('tk3c-'))return baseWorkbookItems(g);
 return g.items.map(i=>{
 const k=i.edisonGroup, forceChoice=level==='sni'||k===2||k>=4;
 const q=forceChoice?choices([i.prompt,i.answer,...i.wrong]):{prompt:i.prompt,answer:i.answer,hint:'Első betű: '+i.answer[0],alternatives:[]};
 if(k===5)q.context=edisonText.map(([en,hu])=>level==='sni'?en+' ('+hu+')':en).join(' ');
 if(k<4)q.transcript=edisonGroups[k].help;
 return q;
 });
};
workbook['3c'].unshift(...edisonGroups);


/* 3D · Munkafüzet 28. oldal: szókincs, párbeszéd, szórend és hétvége. */
const page28Rules=[
 'Szókincs: died = meghalt; award = díj; career = pályafutás; ship = hajó.',
 'Past Simple kérdés: kérdőszó + did + alany + alapige? What did you do? A be múlt ideje: Where were you? Was it fun?',
 'Could + alapige: My sister could rollerblade. Időhatározó az elején vagy a végén is állhat.'
];
const page28Make=(id,title,help,rows)=>({id:'tk3d-'+id,title:'28. o. · '+title,help,items:rows.map(([prompt,answer,wrong,alternatives=[]])=>({prompt,answer,wrong,alternatives}))});
const page28A=page28Make('a','A · Életrajzi szókincs',page28Rules[0],[
 ['My brother’s first documentary won an ___.','award',['career','ship','died']],
 ['That ___ is huge! There are restaurants and a swimming pool on it.','ship',['award','career','died']],
 ['Albert Einstein was a famous scientist. He ___ in 1955.','died',['career','award','ship']],
 ['My sister began her ___ as a police officer.','career',['ship','award','died']]
]);
const page28B=page28Make('b','B · Párbeszédek', 'Olvasd el a kérdés előtti és utáni mondatot is!',[
 ['Carol: I called twice yesterday, but you weren’t at home. ___ / Linda: My cousins are visiting, and I’m very busy!','Where were you?',['Did you have fun there?','When did you get it?']],
 ['Carol: I see. ___ / Linda: In the afternoon, we went shopping.','So, what did you do yesterday?',['Where were you?','Could you ride a bike when you were nine, Grandpa?']],
 ['Linda: We went to the new amusement park. / Carol: Wow! ___ / Linda: Yes, we did! We enjoyed it a lot.','Did you have fun there?',['When did you get it?','What happened?']],
 ['Grandpa: Hey, Jim. You look sad. ___ / Jim: I can’t ride my new bike.','What happened?',['Did you have fun there?','Where were you?']],
 ['Grandpa: Is that your new bike? It looks great! ___ / Jim: Mum and Dad bought it for my birthday.','When did you get it?',['What happened?','Where were you?']],
 ['Jim: Mum and Dad bought it for my birthday. ___ / Grandpa: Yes, I could. But I couldn’t paint like you.','Could you ride a bike when you were nine, Grandpa?',['Did you have fun there?','Where were you?']]
]);
const page28C=page28Make('c','C · Rakd sorrendbe a szavakat!',page28Rules[1]+' '+page28Rules[2],[
 ['she / rollerblade / my sister / when / could / seven / was','My sister could rollerblade when she was seven.',['My sister rollerblade could when she was seven.','Could my sister rollerblade when she was seven.'],['When she was seven, my sister could rollerblade.']],
 ['did / last / you / what / do / Saturday / ?','What did you do last Saturday?',['What you did do last Saturday?','What did you did last Saturday?']],
 ['was / famous / Christopher Columbus / a / explorer','Christopher Columbus was a famous explorer.',['Christopher Columbus a famous explorer was.','Christopher Columbus were a famous explorer.']],
 ['at / we / the / ate / new / last / restaurant / night','We ate at the new restaurant last night.',['We eat at the new restaurant last night.','We at the new restaurant ate last night.'],['Last night we ate at the new restaurant.']],
 ['did / Captain Cook / die / when / ?','When did Captain Cook die?',['When did Captain Cook died?','When Captain Cook did die?']]
]);
const page28D=page28Make('d','D · Hétvégi élmények – válaszminták','A munkafüzet saját élményre kérdez rá. Itt a nyelvtanilag helyes mintaválaszt keresd; a saját élményed ettől eltérhet.',[
 ['Where did you go last weekend?','I went to the park.',['I go to the park last weekend.','Yes, it was.']],
 ['Who was with you?','My friend was with me.',['My friend were with me.','I went to the park.']],
 ['What did you do there?','We played basketball.',['We play basketball yesterday.','Yes, I did.']],
 ['Was it fun?','Yes, it was.',['Yes, it did.','Yes, it were.']],
 ['Did you like it there?','Yes, I did.',['Yes, I was.','Yes, I do.']]
]);
const page28Extra=page28Make('extra','Plusz gyakorlás · hétvége és múlt idő','Új példák a 28. oldal nyelvtanához.',[
 ['Hol voltál tegnap?','Where were you yesterday?',['Where did you were yesterday?','Where was you yesterday?']],
 ['Tegnap nem mentem vásárolni.','I didn’t go shopping yesterday.',['I didn’t went shopping yesterday.','I wasn’t go shopping yesterday.'],['Yesterday I didn’t go shopping.','I did not go shopping yesterday.','Yesterday I did not go shopping.']],
 ['Could you ride a bike when you were six?','Yes, I could.',['Yes, I can.','Yes, I did.']],
 ['When ___ you get your new bike?','did',['was','were']],
 ['Last weekend we ___ (eat) at a restaurant.','ate',['eated','eat']],
 ['A brother and sister are visiting us. They are our ___. (unokatestvérek)','cousins',['parents','neighbours']],
 ['How do you say vidámpark?','amusement park',['shopping centre','swimming pool']],
 ['Did you have fun?','No, I didn’t.',['No, I wasn’t.','No, I don’t.']]
]);
const page28Groups=[page28A,page28B,page28C,page28D,page28Extra];
const page28PreviousItems=workbookItems;
workbookItems=function(g){
 if(!g.id.startsWith('tk3d-'))return page28PreviousItems(g);
 return g.items.map(i=>{
 const written=level!=='sni'&&(g.id.endsWith('-c')||i.page28Kind==='c'||(level==='normal'&&(g.id.endsWith('-a')||i.page28Kind==='a')));
 const q=written?{prompt:i.prompt,answer:i.answer,alternatives:i.alternatives||[],hint:'Első szó / betű: '+i.answer.split(' ')[0]}:choices([i.prompt,i.answer,...i.wrong]);
 q.transcript=i.page28Rule||g.help;
 return q;
 });
};
workbook['3d']=[...page28Groups,...(workbook['3d']||[]).filter(g=>!['28A','28B','28C','28D'].includes(g.id))];
function page28Route(){
 const p=node('section',undefined,'panel');content.append(p);
 p.id='page28';p.append(node('h3','3D · Looking back – Munkafüzet 28. oldal'),node('p','Kb. 45 perces ismétlőóra: szókincs, párbeszédek, szórend, múlt idő és hétvégi élmények. A feladatok azonnal javíthatók.'));
 const rules=detail('Rövid ismétlés és szószedet',p);rules.open=true;page28Rules.forEach(x=>rules.append(node('p',x)));
 const words=detail('További hasznos szavak',p);
 [['documentary','dokumentumfilm'],['scientist','tudós'],['police officer','rendőr'],['amusement park','vidámpark'],['cousin','unokatestvér'],['ride a bike','biciklizik'],['rollerblade','görkorcsolyázik'],['have fun','jól érzi magát']].forEach(([a,b])=>words.append(node('p',a+' – '+b)));
 const counts=level==='sni'?[3,4,3,3,3]:level==='btmn'?[4,5,4,4,5]:[4,6,5,5,6];
 const items=page28Groups.flatMap((g,i)=>g.items.slice(0,counts[i]).map(x=>({...x,page28Kind:['a','b','c','d','extra'][i],page28Rule:g.help})));
 const route={id:'tk3d-route',title:'28. o. · Órai gyakorlás',items,help:'A 28. oldal feladatai.'};
 function start(g){tab=9;activate();workbookGroup=g;startRound(workbookItems(g))}
 p.append(node('h4','Órai útvonal'),node('p',items.length+' feladat · hibajavítás, százalékos eredmény és ismétlés.'),button('Órai gyakorlás indítása · '+items.length+' feladat',()=>start(route),'primary'));
 const more=detail('Feladatcsoportok külön-külön',p);
 page28Groups.forEach(g=>more.append(node('p',g.title+' · '+g.items.length+' feladat'),button('Indítás: '+g.title,()=>start(g))));
 p.append(node('p','A D feladatnál saját, igaz hétvégi élményeidet szóban is elmondhatod a minták alapján. A rendszer csak a zárt nyelvtani feladatokat pontozza.','note'));
}


/* Guided lesson: one concept, bilingual examples, then immediate practice. */
const guided3c=[
 {name:'1. Was / were',goal:'Megtanulod elmondani, hol volt valaki, és rákérdezni erre.',rule:['A was és a were jelentése: volt / voltam / voltál / voltak.','I, he, she, it → was. You, we, they → were.','Tagadás: wasn’t / weren’t. Kérdés: a was vagy were az alany elé kerül.'],examples:[['I was at home yesterday.','Tegnap otthon voltam.'],['They were at school.','Az iskolában voltak.'],['She wasn’t at home.','Nem volt otthon.'],['Were you at home? — Yes, I was.','Otthon voltál? – Igen.']],tip:'Először az alanyt keresd meg! I → was; you → were.',group:0,ids:[0,1,3,7,10]},
 {name:'2. Past Simple – egyszerű múlt',goal:'El tudod mondani, mit csináltál tegnap vagy a hétvégén.',rule:['Befejezett múltbeli cselekvésnél az igét múlt időbe tesszük.','Szabályos: play → played; visit → visited; try → tried.','Rendhagyó: leave → left; have → had; come → came; take → took; swim → swam; do → did.','Kérdés: Did + alany + alapige? Tagadás: didn’t + alapige.'],examples:[['I played football yesterday.','Tegnap fociztam.'],['We went to the park.','Elmentünk a parkba.'],['Did you take a photo?','Készítettél fényképet?'],['I didn’t take a photo.','Nem készítettem fényképet.']],tip:'A did már mutatja a múlt időt: Did you go? Nem: Did you went?',group:1,ids:[0,1,4,9,11]},
 {name:'3. Can / could',goal:'Meg tudod mondani, mit tudsz most, és mit tudtál régebben.',rule:['can = tud, képes rá (most). can’t = nem tud.','could = tudott, képes volt rá (régebben). couldn’t = nem tudott.','Utánuk mindig az ige alapalakja következik.'],examples:[['I can swim now.','Most tudok úszni.'],['I couldn’t swim when I was five.','Ötévesen nem tudtam úszni.'],['Could you ride a bike at six?','Tudtál hatévesen biciklizni?']],tip:'Now → jelen; yesterday, two years ago → múlt.',group:2,ids:[0,2,3,4]},
 {name:'4. Adverbs – hogyan?',goal:'Megtanulod megmondani, hogyan történik valami.',rule:['A melléknév személyt vagy dolgot jellemez: careful driver (óvatos vezető).','A módhatározó a cselekvést jellemzi: drives carefully (óvatosan vezet).','Többnyire -ly: quiet → quietly; polite → politely.','happy → happily; easy → easily. Kivételek: good → well; fast → fast; hard → hard.'],examples:[['She is a careful driver. She drives carefully.','Óvatos sofőr. Óvatosan vezet.'],['He is a good swimmer. He swims well.','Jó úszó. Jól úszik.'],['They are happy. They play happily.','Boldogok. Boldogan játszanak.']],tip:'Kérdezd meg: hogyan vezet, úszik, játszik?',group:3,ids:[0,3,4,5,6]},
 {name:'5. Edison – új szavak',goal:'Az olvasmány előtt megtanulod a legfontosabb szavakat.',rule:['Olvasd el a kifejezéseket! Utána próbáld felidézni a magyar vagy angol jelentésüket.'],examples:[['inventor','feltaláló'],['invention','találmány'],['curious','kíváncsi'],['light bulb','villanykörte'],['experiment','kísérlet'],['scientist','tudós'],['work hard','keményen dolgozik']],tip:'Inventor = személy; invention = az, amit feltaláltak.',group:4,ids:[0,1,2,3,4,5]},
 {name:'6. Thomas Edison – olvasás',goal:'Megérted az olvasmányt, majd megkeresed benne a válaszokat.',rule:['Haladj mondatonként! Olvasd el az angol mondatot, nézd meg a fordítást és a kiejtést, majd hallgasd meg és ismételd el!','A kérdésekre a szövegből keresd ki a választ.'],examples:[],tip:'Where = hol? When = mikor? Who = ki? Why = miért? How long = mennyi ideig?',group:5,ids:[0,1,2,3,4,5],reading:true}
];
const guided3d=[
 {name:'1. Szókincs',goal:'Négy fontos szót tanulsz meg a 28. oldalról.',rule:['Az award díjat jelent, a career pályafutást, a ship hajót. A died a die (meghal) múlt idejű alakja.'],examples:[['win an award','díjat nyer'],['begin a career','pályafutásba kezd'],['travel on a ship','hajón utazik'],['He died in 1955.','1955-ben halt meg.']],tip:'Olvasd végig a mondatot, a szövegkörnyezet segít.',g:page28A},
 {name:'2. Párbeszédek',goal:'Felismered, melyik kérdés illik a válaszhoz.',rule:['Where were you? – Helyre kérdezünk.','What did you do? – Cselekvésre kérdezünk.','When did you get it? – Időpontra kérdezünk.','Did you have fun? – Eldöntendő kérdés, Yes/No válasszal.'],examples:[['Where were you? — I was at home.','Hol voltál? – Otthon voltam.'],['What did you do? — We went shopping.','Mit csináltatok? – Vásárolni mentünk.'],['Did you have fun? — Yes, we did.','Jól éreztétek magatokat? – Igen.'],['Could you ride a bike? — Yes, I could.','Tudtál biciklizni? – Igen.']],tip:'A kérdés utáni mondatban keresd a támpontot!',g:page28B},
 {name:'3. Angol szórend',goal:'Helyes állító és kérdő mondatokat alkotsz.',rule:['Állítás: alany + ige + többi mondatrész.','Kérdés: kérdőszó + did + alany + alapige.','Could után alapige áll. Az időhatározó sokszor a mondat elején vagy végén is állhat.'],examples:[['We ate at a restaurant last night.','Tegnap este egy étteremben ettünk.'],['What did you do last Saturday?','Mit csináltál múlt szombaton?'],['My sister could skate when she was seven.','A nővérem/húgom hétévesen tudott korcsolyázni.']],tip:'Did után ne használj múlt idejű igealakot!',g:page28C,write:true},
 {name:'4. Hétvégi élmények',goal:'Öt egyszerű kérdésre tudsz válaszolni angolul.',rule:['Where did you go? → I went to …','Who was with you? → My friend was with me.','What did you do? → We played …','Was it fun? → Yes, it was. Did you like it? → Yes, I did.'],examples:[['I went to the park with my friends.','A barátaimmal a parkba mentem.'],['We played football. It was fun.','Fociztunk. Jó móka volt.'],['I stayed at home and watched TV.','Otthon maradtam és tévét néztem.']],tip:'A választ a kérdés segédigéjéhez igazítsd. A példák után mondd el a saját élményedet is!',g:page28D}
];
function guidedLesson(){
 const isC=current().id==='3c',stages=isC?guided3c:guided3d,key='guided-stage-'+current().id+'-'+level;
 const p=node('section',undefined,'panel');p.id='guidedLesson';content.append(p);
 let stage=Math.max(0,Math.min(stages.length-1,Number(load(key,0))||0)),finished=new Set(),index=0,first=0,tries=0,answered=false,items=[];
 const heading=node('h3',isC?'3C · Thomas Edison – tanulás lépésről lépésre':'3D · Looking back – tanulás lépésről lépésre');
 p.append(speedSwitch());p.append(heading,node('p','A magyar betűs kiejtés segít; a th hangnál a nyelv hegye a fogak közé kerül. Hallgasd meg és ismételd el!','note'),node('p',isC?'Tankönyv 32–33. oldal · Tanuld meg, próbáld ki, majd haladj tovább!':'Munkafüzet 28. oldal · Tanuld meg, próbáld ki, majd haladj tovább!'));
 const nav=node('div',undefined,'actions'),progress=node('p',undefined,'note'),body=node('div');progress.setAttribute('role','status');p.append(nav,progress,body);
 function speech(t){if(!('speechSynthesis' in window)){el('soundStatus').textContent='A böngészős felolvasás nem érhető el.';return;}window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=level==='sni'?.75:.85;u.onerror=()=>el('soundStatus').textContent='A felolvasás nem érhető el.';window.speechSynthesis.speak(u)}
 function stageNav(){nav.replaceChildren();stages.forEach((s,i)=>{const b=button((finished.has(i)?'✓ ':'')+s.name,()=>open(i),i===stage?'primary':undefined);b.setAttribute('aria-current',String(i===stage));nav.append(b)});progress.textContent='Tanulási lépés: '+(stage+1)+' / '+stages.length+' · Ebben a menetben befejezve: '+finished.size;}
 function open(i){stopAudio();if('speechSynthesis' in window)window.speechSynthesis.cancel();stage=i;save(key,i);index=0;first=0;tries=0;answered=false;const s=stages[i];const raw=isC?s.ids.map(j=>edisonGroups[s.group].items[j]):s.g.items;const limit=level==='sni'?3:level==='btmn'?4:raw.length;items=raw.slice(0,limit);stageNav();body.replaceChildren(node('h3',s.name),node('p',s.goal,'note'));
 const learn=node('section',undefined,'panel');learn.append(node('h4','1. Értsd meg!'));s.rule.forEach(r=>learn.append(node('p',r)));
 if(s.examples.length){learn.append(node('h4','2. Nézd meg a példákat!'));s.examples.forEach(([en,hu])=>teachingExample(learn,en,hu))}
 if(s.reading){learn.append(node('h4','2. Olvasd el a történetet!'));edisonSentenceRows.forEach((rows,j)=>{const r=node('div',undefined,'panel');r.append(node('h4','Bekezdés '+(j+1)));rows.forEach(([en,hu,phon])=>teachingExample(r,en,hu,phon));learn.append(r)})}
 body.append(learn);
 const practice=node('section',undefined,'panel');body.append(practice);
 function draw(){practice.replaceChildren(node('h4','3. Próbáld ki!'));
 if(index===items.length){finished.add(stage);stageNav();practice.append(node('p','A lépést befejezted. Elsőre helyes: '+first+' / '+items.length+'.','success'),button('Gyakorlás újra',()=>open(stage)));if(stage<stages.length-1)practice.append(button('Következő tanulási lépés →',()=>{open(stage+1);p.scrollIntoView({block:'start'})},'primary'));else practice.append(node('p','A tanulási útvonal végére értél. A hibásabb témákat ismételd meg a lépésekre kattintva.','note'),button('További feladatok',()=>{tab=9;activate()},'primary'));return}
 const q=items[index];tries=0;answered=false;const meter=node('progress');meter.max=items.length;meter.value=index;meter.setAttribute('aria-label','A lépés feladatainak haladása');practice.append(node('p',(index+1)+' / '+items.length+' feladat'),meter,english('p',q.prompt,'question'));
 const opts=node('div',undefined,'options'),feedback=node('div',undefined,'status'),actions=node('div',undefined,'actions');feedback.setAttribute('role','status');practice.append(opts,feedback,actions);
 const all=[q.answer,...(q.alternatives||[])];const write=level==='normal'&&!isC&&s.write;let input;
 function check(v,reveal=false){if(answered)return;const ok=all.some(a=>normalized(a)===normalized(v));if(!ok&&!reveal){tries++;feedback.className='retry';feedback.textContent='Még nem jó. '+s.tip;return}
 answered=true;if(ok&&!tries)first++;opts.querySelectorAll('button,input').forEach(b=>b.disabled=true);feedback.className=ok?'success':'retry';feedback.textContent=(ok?'Helyes! ':'Megoldás: ')+q.answer+' · '+s.tip;actions.replaceChildren(button(index+1===items.length?'Lépés eredménye':'Következő feladat',()=>{index++;draw()},'primary'))}
 if(write){input=node('input');input.lang='en';input.setAttribute('aria-label','Írd be a teljes angol mondatot');input.addEventListener('keydown',e=>{if(e.key==='Enter'&&input.value.trim())check(input.value)});opts.append(input,button('Ellenőrzés',()=>{if(input.value.trim())check(input.value)}))}
 else{const choicesForQ=shuffled([q.answer,...q.wrong.slice(0,level==='sni'?1:2)]);choicesForQ.forEach(v=>opts.append(button(v,()=>check(v))))}
 actions.append(button('Segítség',()=>{feedback.textContent=s.tip}),button('Megoldás mutatása',()=>check('',true)));
 }
 draw();
 }
 open(stage);
 const extras=detail('További gyakorlás és eredeti hanganyag',p);
 extras.append(button('Teljes interaktív munkafüzet megnyitása',()=>{tab=9;activate()}),button('Lecketeszt',()=>{tab=7;activate()}));
 readingRows(extras,level==='sni'?'short':'reading');
}


/* Hungarian-letter pronunciation is authored with the teaching content, not inferred from spelling. */
const teachingPronunciation={"I was at home yesterday.":"Áj voz et hóum jesztödéj.","They were at school.":"Déj vör et szkúl.","She wasn’t at home.":"Sí vozönt et hóum.","Were you at home? — Yes, I was.":"Vör jú et hóum? — Jesz, áj voz.","I played football yesterday.":"Áj pléjd futbol jesztödéj.","We went to the park.":"Ví vent tö dö pák.","Did you take a photo?":"Did jú téjk ö fóutóu?","I didn’t take a photo.":"Áj didönt téjk ö fóutóu.","I can swim now.":"Áj kön szvim náu.","I couldn’t swim when I was five.":"Áj kudönt szvim ven áj voz fájv.","Could you ride a bike at six?":"Kud jú rájd ö bájk et sziksz?","She is a careful driver. She drives carefully.":"Sí iz ö keöföl drájvö. Sí drájvz keöfli.","He is a good swimmer. He swims well.":"Hí iz ö gud szvimö. Hí szvimz vel.","They are happy. They play happily.":"Déj á hepi. Déj pléj hepili.","inventor":"inventö","invention":"invensön","curious":"kjúriösz","light bulb":"lájt balb","experiment":"ikszperimönt","scientist":"szájöntiszt","work hard":"vök hád","win an award":"vin ön övód","begin a career":"bigin ö köriö","travel on a ship":"trevöl on ö sip","He died in 1955.":"Hí dájd in nájntín fifti fájv.","Where were you? — I was at home.":"Veö vör jú? — Áj voz et hóum.","What did you do? — We went shopping.":"Vot did jú dú? — Ví vent soping.","Did you have fun? — Yes, we did.":"Did jú hev fan? — Jesz, ví did.","Could you ride a bike? — Yes, I could.":"Kud jú rájd ö bájk? — Jesz, áj kud.","We ate at a restaurant last night.":"Ví et et ö resztöront lászt nájt.","What did you do last Saturday?":"Vot did jú dú lászt szetödéj?","My sister could skate when she was seven.":"Máj szisztö kud szkéjt ven sí voz szevön.","I went to the park with my friends.":"Áj vent tö dö pák vid máj frendz.","We played football. It was fun.":"Ví pléjd futbol. It voz fan.","I stayed at home and watched TV.":"Áj sztéjd et hóum end vocst tí ví.","I visited my grandma yesterday.":"Áj vizitid máj grendmá jesztödéj.","Did you go? I didn’t go.":"Did jú góu? Áj didönt góu.","I was six. They were happy.":"Áj voz sziksz. Déj vör hepi.","walked /t/, stayed /d/, started /ɪd/":"vókt, sztéjd, sztátid","I could swim when I was five.":"Áj kud szvim ven áj voz fájv.","She sings beautifully.":"Sí szingz bjútifli.","He plays well and runs fast.":"Hí pléjz vel end ranz fászt.","A person who climbs is a climber.":"Ö pöszön hú klájmz iz ö klájmö.","Where were you yesterday? I was at home.":"Veö vör jú jesztödéj? Áj voz et hóum.","He taught his son at home.":"Hí tót hiz szan et hóum.","I couldn’t swim then, but I can now.":"Áj kudönt szvim den, bat áj kön náu.","She was born in 1867. She won a prize.":"Sí voz bón in éjtín szikszti szevön. Sí van ö prájz.","Where was he born? What did he do?":"Veö voz hí bón? Vot did hí dú?","He died in 1997 at the age of 87.":"Hí dájd in nájntín nájnti szevön et di éjdzs öv éjti szevön."};
const edisonSentenceRows=[[["Thomas Edison was a famous American inventor.","Thomas Edison híres amerikai feltaláló volt.","Tomösz Ediszön voz ö féjmösz ömerikön inventö."],["He was born in Milan, Ohio, in 1847.","1847-ben született az ohiói Milanban.","Hí voz bón in májlön, ohájóu, in éjtín fóti szevön."]],[["He went to school for only three months.","Csak három hónapig járt iskolába.","Hí vent tö szkúl för óunli thrí manthsz."],["His teachers did not think he was very clever, so his mother, a teacher, taught him at home.","Tanárai nem tartották túl okosnak, ezért tanárnő édesanyja otthon tanította.","Hiz tícsöz did not think hí voz veri klevö, szóu hiz madö, ö tícsö, tót him et hóum."]],[["He was a curious child and loved reading and doing experiments.","Kíváncsi gyerek volt, szeretett olvasni és kísérletezni.","Hí voz ö kjúriösz csájld end lavd ríding end dúing ikszperimöntsz."]],[["Edison did many different jobs, but he continued his experiments.","Edison sokféle munkát végzett, de folytatta a kísérletezést.","Ediszön did meni difrönt dzsobz, bat hí köntinjud hiz ikszperimöntsz."],["He earned money from his inventions.","Pénzt keresett találmányaival.","Hí önd mani from hiz invensönz."]],[["He often worked with other people, including scientists.","Gyakran dolgozott másokkal, köztük tudósokkal.","Hí ofön vökt vid adö pípl, inklúding szájöntisztsz."],["He worked hard and spent years improving some of his inventions.","Keményen dolgozott, és éveket töltött egyes találmányai tökéletesítésével.","Hí vökt hád end szpent jíöz imprúving szam öv hiz invensönz."]],[["He helped develop a practical electric light bulb.","Segített kifejleszteni egy gyakorlatban használható elektromos izzót.","Hí helpt divelöp ö prektiköl ilektrik lájt balb."],["He became famous around the world.","Világhírű lett.","Hí bikéjm féjmösz öráund dö völd."],["His work changed people’s lives.","Munkája megváltoztatta az emberek életét.","Hiz vök cséjndzsd píplz lájvz."]]];
const neuralAudioBase='https://raw.githubusercontent.com/lajkogabor1968/angolapp-7/main/audio/neural-v1/';
const neuralTeachingTexts=[...new Set([...Object.keys(teachingPronunciation),...edisonSentenceRows.flat().map(r=>r[0])])];
function playNeuralFile(path,mine,onend,rate=1){
 const status=el('soundStatus');let attempt=0;
 const sources=['audio/neural-v1/'+path,neuralAudioBase+path];
 function open(){
  if(mine!==token)return;
  if(attempt>=sources.length){
 const fallbackText=path.startsWith('teaching/')?neuralTeachingTexts[Number(path.match(/(\d+)\.mp3$/)?.[1])]:null;
 stopAudio();status.textContent='Az új hangfájl még nem elérhető.';
 const fallback=button('Korábbi hang meghallgatása',()=>{
  stopAudio();status.textContent='Korábbi hang (átmeneti lehetőség).';
  if(fallbackText&&'speechSynthesis' in window){
   const u=new SpeechSynthesisUtterance(fallbackText);u.lang='en-GB';u.rate=rate;
   const voices=window.speechSynthesis.getVoices();
   const v=voices.find(x=>/^en-GB$/i.test(x.lang)&&/natural|neural|premium|enhanced|google/i.test(x.name))||voices.find(x=>/^en-GB$/i.test(x.lang));
   if(v)u.voice=v;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);
  }else if(!path.startsWith('teaching/')){player=new Audio('audio/'+path);player.playbackRate=rate;player.play().catch(()=>{status.textContent='A korábbi hang sem érhető el.'})}
 });
 status.append(document.createTextNode(' '),fallback);return;
}
  const a=new Audio(sources[attempt++]);player=a;a.playbackRate=rate;
  let handled=false;
  const fail=()=>{if(handled||mine!==token||player!==a)return;handled=true;a.pause();open()};
  a.onended=()=>{if(!handled&&mine===token&&player===a){handled=true;onend()}};
  a.onerror=fail;
  a.play().catch(fail);
 }
 open();
}
function speakTeachingText(en){
 const idx=neuralTeachingTexts.indexOf(en);stopAudio();
 if('speechSynthesis' in window)window.speechSynthesis.cancel();
 if(idx<0){el('soundStatus').textContent='Ehhez a mondathoz még nincs új hangfájl.';return;}
 const mine=token;
 playNeuralFile('teaching/'+idx+'.mp3',mine,()=>stopAudio(),slow||level==='sni'?.78:1);
}
function teachingExample(parent,en,hu,phon=teachingPronunciation[en]){
 const row=node('div',undefined,'row teaching-example');
 const sentence=english('p',en,'en'),meaning=node('p','Magyarul: '+hu);
 const cue=node('p','Kiejtés: '+phon,'phon');cue.style.cssText='font-size:1.04em;color:#195340;font-weight:600;line-height:1.5';
 const play=button('▶ Kiejtés meghallgatása',()=>{cue.hidden=false;speakTeachingText(en)});
 play.setAttribute('aria-label','Kiejtés meghallgatása: '+en);
 row.append(sentence,meaning,cue,play);parent.append(row);
}

activate();
if(openedDirectly){window.scrollTo(0,0);window.addEventListener('load',()=>window.scrollTo(0,0),{once:true});}

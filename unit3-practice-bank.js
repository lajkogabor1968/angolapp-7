function unit3Banks(){
const banks=Array.from({length:12},()=>[]);
const add=(i,hu,en,a,wrong,why)=>{const w=[...new Set(wrong.filter(x=>x!==a))]; if(w.length<2)throw Error('distractors '+en);banks[i].push([hu,en,a,w.slice(0,2).join('|'),why]);};
const actions=[
["play","played","football","fociztam","focizni","plays","played","d"],
["walk","walked","to school","iskolába sétáltam","iskolába sétálni","walks","walked","t"],
["watch","watched","TV","tévét néztem","tévét nézni","watches","watched","t"],
["visit","visited","my grandma","meglátogattam a nagymamámat","meglátogatni a nagymamámat","visits","visited","id"],
["help","helped","my mum","segítettem anyukámnak","segíteni anyukámnak","helps","helped","t"],
["clean","cleaned","my room","kitakarítottam a szobámat","kitakarítani a szobámat","cleans","cleaned","d"],
["cook","cooked","dinner","vacsorát főztem","vacsorát főzni","cooks","cooked","t"],
["listen","listened","to music","zenét hallgattam","zenét hallgatni","listens","listened","d"],
["open","opened","the door","kinyitottam az ajtót","kinyitni az ajtót","opens","opened","d"],
["close","closed","the window","becsuktam az ablakot","becsukni az ablakot","closes","closed","d"],
["dance","danced","at home","otthon táncoltam","otthon táncolni","dances","danced","t"],
["study","studied","English","angolt tanultam","angolt tanulni","studies","studied","d"],
["try","tried","a new game","kipróbáltam egy új játékot","kipróbálni egy új játékot","tries","tried","d"],
["start","started","a game","elkezdtem egy játékot","elkezdeni egy játékot","starts","started","id"],
["finish","finished","my homework","befejeztem a házi feladatomat","befejezni a házi feladatomat","finishes","finished","t"],
["paint","painted","a picture","festettem egy képet","festeni egy képet","paints","painted","id"],
["wash","washed","my bike","lemostam a biciklimet","lemosni a biciklimet","washes","washed","t"],
["call","called","my friend","felhívtam a barátomat","felhívni a barátomat","calls","called","d"],
["wait","waited","for the bus","vártam a buszra","várni a buszra","waits","waited","id"],
["need","needed","help","segítségre volt szükségem","segítségre van szükségem","needs","needed","id"],
["want","wanted","a new bike","új biciklit akartam","új biciklit akarni","wants","wanted","id"],
["work","worked","at home","otthon dolgoztam","otthon dolgozni","works","worked","t"],
["learn","learned","a song","megtanultam egy dalt","megtanulni egy dalt","learns","learned","d"],
["stay","stayed","at home","otthon maradtam","otthon maradni","stays","stayed","d"],
["jump","jumped","over a box","átugrottam egy dobozt","átugrani egy dobozt","jumps","jumped","t"],
["move","moved","the chair","elmozdítottam a széket","elmozdítani a széket","moves","moved","d"],
["stop","stopped","the car","megállítottam az autót","megállítani az autót","stops","stopped","t"],
["plan","planned","a trip","megterveztem egy kirándulást","megtervezni egy kirándulást","plans","planned","d"]
];
const irregular=[
["go","went","to school","iskolába mentem","iskolába menni","goes"],
["get","got","a bike","biciklit kaptam","biciklit kapni","gets"],
["see","saw","a dog","láttam egy kutyát","látni egy kutyát","sees"],
["have","had","a party","bulit tartottam","bulit tartani","has"],
["eat","ate","an apple","ettem egy almát","enni egy almát","eats"],
["drink","drank","water","vizet ittam","vizet inni","drinks"],
["take","took","a photo","fényképet készítettem","fényképet készíteni","takes"],
["buy","bought","a book","vettem egy könyvet","venni egy könyvet","buys"],
["write","wrote","a letter","írtam egy levelet","írni egy levelet","writes"],
["make","made","a cake","sütöttem egy süteményt","süteményt készíteni","makes"],
["find","found","my keys","megtaláltam a kulcsaimat","megtalálni a kulcsaimat","finds"],
["lose","lost","my bag","elveszítettem a táskámat","elveszíteni a táskámat","loses"],
["swim","swam","in the pool","a medencében úsztam","a medencében úszni","swims"],
["run","ran","in the park","a parkban futottam","a parkban futni","runs"],
["leave","left","home","elindultam otthonról","elindulni otthonról","leaves"],
["come","came","home","hazajöttem","hazajönni","comes"],
["tell","told","a story","elmeséltem egy történetet","elmesélni egy történetet","tells"],
["teach","taught","English","angolt tanítottam","angolt tanítani","teaches"],
["do","did","my homework","megcsináltam a házi feladatomat","megcsinálni a házi feladatomat","does"],
["ride","rode","my bike","bicikliztem","biciklizni","rides"],
["win","won","a game","megnyertem egy játékot","megnyerni egy játékot","wins"],
["sing","sang","a song","énekeltem egy dalt","énekelni egy dalt","sings"],
["give","gave","a gift","ajándékot adtam","ajándékot adni","gives"],
["meet","met","my friend","találkoztam a barátommal","találkozni a barátommal","meets"]
];
const times=[["Yesterday","Tegnap"],["Last week","Múlt héten"],["Last Monday","Múlt hétfőn"],["Last Saturday","Múlt szombaton"]];
const magyar={
play:["nem fociztam","fociztál"],walk:["nem sétáltam iskolába","iskolába sétáltál"],watch:["nem néztem tévét","tévét néztél"],visit:["nem látogattam meg a nagymamámat","meglátogattad a nagymamádat"],help:["nem segítettem anyukámnak","segítettél anyukádnak"],clean:["nem takarítottam ki a szobámat","kitakarítottad a szobádat"],cook:["nem főztem vacsorát","vacsorát főztél"],listen:["nem hallgattam zenét","zenét hallgattál"],open:["nem nyitottam ki az ajtót","kinyitottad az ajtót"],close:["nem csuktam be az ablakot","becsuktad az ablakot"],dance:["nem táncoltam otthon","otthon táncoltál"],study:["nem tanultam angolt","angolt tanultál"],try:["nem próbáltam ki egy új játékot","kipróbáltál egy új játékot"],start:["nem kezdtem el egy játékot","elkezdtél egy játékot"],finish:["nem fejeztem be a házi feladatomat","befejezted a házi feladatodat"],paint:["nem festettem képet","festettél egy képet"],wash:["nem mostam le a biciklimet","lemostad a biciklidet"],call:["nem hívtam fel a barátomat","felhívtad a barátodat"],wait:["nem vártam a buszra","vártál a buszra"],work:["nem dolgoztam otthon","otthon dolgoztál"],learn:["nem tanultam meg egy dalt","megtanultál egy dalt"],stay:["nem maradtam otthon","otthon maradtál"],jump:["nem ugrottam át a dobozt","átugrottál egy dobozt"],move:["nem mozdítottam el a széket","elmozdítottad a széket"],stop:["nem állítottam meg az autót","megállítottad az autót"],plan:["nem terveztem meg a kirándulást","megterveztél egy kirándulást"],go:["nem mentem iskolába","iskolába mentél"],get:["nem kaptam biciklit","kaptál biciklit"],see:["nem láttam kutyát","láttál egy kutyát"],have:["nem tartottam bulit","bulit tartottál"],eat:["nem ettem almát","ettél egy almát"],drink:["nem ittam vizet","vizet ittál"],take:["nem készítettem fényképet","készítettél fényképet"],buy:["nem vettem könyvet","vettél egy könyvet"],write:["nem írtam levelet","írtál egy levelet"],make:["nem készítettem süteményt","készítettél egy süteményt"],find:["nem találtam meg a kulcsaimat","megtaláltad a kulcsaidat"],lose:["nem veszítettem el a táskámat","elveszítetted a táskádat"],swim:["nem úsztam a medencében","a medencében úsztál"],run:["nem futottam a parkban","a parkban futottál"],leave:["nem indultam el otthonról","elindultál otthonról"],come:["nem jöttem haza","hazajöttél"],tell:["nem meséltem el egy történetet","elmeséltél egy történetet"],teach:["nem tanítottam angolt","angolt tanítottál"],do:["nem csináltam meg a házi feladatomat","megcsináltad a házi feladatodat"],ride:["nem bicikliztem","bicikliztél"],win:["nem nyertem meg a játékot","megnyertél egy játékot"],sing:["nem énekeltem dalt","énekeltél egy dalt"],give:["nem adtam ajándékot","adtál ajándékot"],meet:["nem találkoztam a barátommal","találkoztál a barátoddal"]}; 
for(const [v,p,obj,hu,inf,s,_,sound] of actions){
 for(const [t,h] of times){
 const reason=v.endsWith("e")?v+" + d = "+p+".":/[bcdfghjklmnpqrstvwxyz]y$/.test(v)?v+" → "+p+": az y helyére i kerül, majd -ed.":p===v+v.slice(-1)+"ed"?v+" → "+p+": a szóvégi mássalhangzót megkettőzzük, majd -ed.":v+" + ed = "+p+".";
 add(0,h+" "+hu+".",t+" I ___ "+obj+".",p,[v,s],"A cselekvés már megtörtént. "+reason);
 const w=sound==="id"?"id (külön szótag)":sound;
 add(9,h+" "+hu+". Milyen hang az -ed a "+p+" szó végén?",t+" I "+p+" "+obj+".",w,["t","d","id (külön szótag)"],sound==="id"?"Az alapige t vagy d hangra végződik, ezért az -ed külön szótag: id.":sound==="t"?"Az alapige zöngétlen hangra végződik (nem t), ezért az -ed t-ként hangzik.":"Az alapige zöngés hangra vagy magánhangzóra végződik (nem d), ezért az -ed d-ként hangzik.");
 }
}
for(const [v,p,obj,hu,inf,s] of irregular)for(const [t,h] of times)add(1,h+" "+hu+".",t+" I ___ "+obj+".",p,[v,s],v+" → "+p+". Ez rendhagyó ige, a múlt alakját külön kell megtanulni.");
for(const [v,p,obj,hu,inf,s] of [...actions,...irregular].filter(a=>a[0]!=="need"&&a[0]!=="want")){
 for(const [t,h] of times){
 // Use infinitives as an explicit action gloss, not an incorrectly negated Hungarian sentence.
 add(2,h+" "+magyar[v][0]+".",t+" I didn’t ___ "+obj+".",v,[p,s],"A didn’t már jelzi a múltat. Utána "+v+" áll, nem "+p+".");
 add(3,h+" "+magyar[v][1]+"?","Did you ___ "+obj.replace(/\bmy\b/g,"your")+" "+t.toLowerCase()+"?",v,[p,s],"A Did jelzi a múltat; utána az alany (you), majd az eredeti igealak ("+v+") következik.");
 add(3,h+" "+magyar[v][1]+"?","___ you "+v+" "+obj.replace(/\bmy\b/g,"your")+" "+t.toLowerCase()+"?","Did",["Do","Was"],"Múlt idejű cselekvésre Did-del kérdezünk. Utána az alany és az alapige áll.");
 add(2,h+" "+magyar[v][0]+".",t+" I ___ "+v+" "+obj+".","didn’t",["don’t","wasn’t"],"Múltbeli cselekvés tagadása: didn’t + alapige.");
 }
}
const people=[["I","Én","voltam","was","nem voltam","voltam?"],["He","Ő (fiú)","volt","was","nem volt","volt?"],["She","Ő (lány)","volt","was","nem volt","volt?"],["You","Te","voltál","were","nem voltál","voltál?"],["We","Mi","voltunk","were","nem voltunk","voltunk?"],["They","Ők","voltak","were","nem voltak","voltak?"]];
const states=[["at home","otthon"],["at school","iskolában"],["in the park","a parkban"],["at the cinema","a moziban"],["at the bus stop","a buszmegállóban"],["in the garden","a kertben"],["at the station","az állomáson"],["in the classroom","a tanteremben"],["at the shop","a boltban"]];
for(const [s,h,verb,a,neg,quest] of people)for(const [place,ph] of states){
 const other=a==="was"?"were":"was";
 add(4,h+" tegnap "+ph+" "+verb+".",s+" ___ "+place+" yesterday.",a,[other,s==="I"?"am":a==="was"?"is":"are"],s+" mellé "+a+" kerül, mert a be múlt idejű alakja az alanytól függ.");
 add(5,h+" tegnap "+ph+" "+neg+".",s+" ___ "+place+" yesterday.",a+"n’t",[other+"n’t","didn’t"],s+" → "+a+"; tagadva "+a+"n’t. A be igéhez nem használunk didn’t-et.");
 add(5,h+" tegnap "+ph+" "+quest,"___ "+(s==="I"?"I":s.toLowerCase())+" "+place+" yesterday?",a[0].toUpperCase()+a.slice(1),[other[0].toUpperCase()+other.slice(1),"Did"],"A be igével kérdéskor "+a+" kerül az alany elé, nem Did.");
}
const skills=[["swim","úszni"],["ride a bike","biciklizni"],["play football","focizni"],["speak English","angolul beszélni"],["dance","táncolni"],["sing","énekelni"],["run fast","gyorsan futni"],["cook","főzni"],["draw","rajzolni"],["skate","görkorcsolyázni"],["read","olvasni"],["write","írni"],["play chess","sakkozni"],["play the guitar","gitározni"]];
for(const [en,hu] of skills){
 for(const [time,ht,ans,hv] of [["now","Most","can","tudok"],["now","Most","can’t","nem tudok"],["when I was six","Hatéves koromban","could","tudtam"],["when I was six","Hatéves koromban","couldn’t","nem tudtam"],["last year","Tavaly","could","tudtam"],["last year","Tavaly","couldn’t","nem tudtam"]]){
 add(6,ht+" "+hv+" "+hu+".","I ___ "+en+" "+time+".",ans,["can","can’t","could","couldn’t"],(time==="now"?"Jelen idő: can / can’t. ":"Múlt idő: could / couldn’t. ")+(ans.includes("n’t")||ans.includes("’t")?"A mondat tagadó.":"A mondat állító.")+" Utána alapige áll.");
 }
}
const adverbs=[
["careful","carefully","driver","óvatos","óvatosan","vezet","drives"],
["slow","slowly","runner","lassú","lassan","fut","runs"],
["quiet","quietly","speaker","halk","halkan","beszél","speaks"],
["beautiful","beautifully","singer","gyönyörű","gyönyörűen","énekel","sings"],
["happy","happily","person","boldog","boldogan","mosolyog","smiles"],
["quick","quickly","worker","gyors","gyorsan","dolgozik","works"],
["bad","badly","dancer","rossz","rosszul","táncol","dances"],
["polite","politely","person","udvarias","udvariasan","beszél","speaks"],
["loud","loudly","singer","hangos","hangosan","énekel","sings"],
["angry","angrily","person","mérges","mérgesen","beszél","speaks"],
["clear","clearly","speaker","érthető","érthetően","beszél","speaks"],
["soft","softly","speaker","halk","halkan","beszél","speaks"]
];
for(const [adj,adv,n,ha,hv,verb,en] of adverbs)for(const [s,h] of [["He","Ő (fiú)"],["She","Ő (lány)"],["Tom","Tom"],["Anna","Anna"]]){
 add(7,h+" "+hv+" "+verb+".",s+" "+en+" ___.",adv,[adj,adv+"ly"],"Hogyan "+verb+"? "+hv+": "+adj+" → "+adv+". Módhatározó kell.");
 if(adj!=="clear"&&adj!=="soft")add(7,h+" "+ha+".",s+" is ___.",adj,[adv,adj+"ness"],"Milyen? "+ha+" = "+adj+". A be után itt melléknév áll, nem módhatározó.");
}
const exceptions=[["swims","úszik","well","jól","good","goodly"],["runs","fut","fast","gyorsan","fastly","faster"],["works","dolgozik","hard","keményen","hardly","hardlyly"],["arrives","érkezik","early","korán","earlyly","earlily"],["arrives","érkezik","late","későn","lately","latelyly"],["plays football","focizik","well","jól","good","goodly"],["rides a bike","biciklizik","fast","gyorsan","fastly","faster"],["studies","tanul","hard","keményen","hardly","hardlyly"],["gets up","kel","early","korán","earlyly","earlily"],["comes home","ér haza","late","későn","lately","latelyly"]];
for(const [v,h,a,ha,w1,w2] of exceptions)for(const [s,sh] of [["He","Ő (fiú)"],["She","Ő (lány)"],["Tom","Tom"],["Anna","Anna"],["Ben","Ben"]])add(8,sh+" "+ha+" "+h+".",s+" "+v+" ___.",a,[w1,w2],a==="well"?"good = jó, well = jól.":a+" alakja módhatározóként sem kap -ly végződést.");
const jobs=[["teach","teacher","tanár","teaches"],["climb","climber","hegymászó","climbs"],["write","writer","író","writes"],["swim","swimmer","úszó","swims"],["run","runner","futó","runs"],["sing","singer","énekes","sings"],["dance","dancer","táncos","dances"],["drive","driver","sofőr","drives"],["paint","painter","festő","paints"],["play","player","játékos","plays"],["work","worker","dolgozó","works"],["read","reader","olvasó","reads"]];
for(const [v,a,h,s] of jobs)for(const [name,hn] of [["Tom","Tom"],["Anna","Anna"],["Ben","Ben"],["Emma","Emma"],["Alex","Alex"]])add(10,hn+" "+h+". ("+v+" → ?)",name+" is a ___.",a,[v,s],v+" → "+a+". A személyt jelölő főnév gyakran -er végződést kap; az írásmód néha változik.");
for(const [s,h,poss] of [["He","Ő (fiú)","his"],["She","Ő (lány)","her"],["Tom","Tom","his"],["Anna","Anna","her"],["Ben","Ben","his"]]){
 for(const y of [2010,2011,2012,2013,2014,2015])add(11,h+" "+y+"-ben született.",s+" was born ___ "+y+".","in",["on","at"],"Évszám előtt in: in "+y+".");
 for(const [day,hu] of [["25 June","június 25-én"],["12 May","május 12-én"],["3 April","április 3-án"],["8 March","március 8-án"],["10 July","július 10-én"]])add(11,h+" "+hu+" született.",s+" was born ___ "+day+".","on",["in","at"],"Pontos dátum előtt on áll.");
 for(const [age,ha] of [["six","hat"],["seven","hét"],["eight","nyolc"],["nine","kilenc"],["ten","tíz"]])add(11,h+" "+ha+"éves korában kezdett úszni.",s+" started swimming ___ the age of "+age+".","at",["on","in"],"Életkor: at the age of "+age+".");
}

for(const [en,hu] of skills){
 for(const [t,h] of [["at the age of six","hatéves korodban"],["last year","tavaly"]]){
  add(6,"Tudtál "+hu+" "+h+"?","___ you "+en+" "+t+"?","Could",["Can","Did"],"Múltbeli képességre Could-dal kérdezünk. Utána az alany és az alapige áll.");
 }
}
const wh=[["Where","Hol"],["When","Mikor"]];
for(const [s,h] of [["he","ő (fiú)"],["she","ő (lány)"],["Tom","Tom"],["Anna","Anna"]]){
 for(const [en,hu] of [["born","született"],["at school","volt iskolában"],["at home","volt otthon"]]){
  for(const [w,hw] of wh.filter(x=>en==="born"||x[0]==="When"))add(11,hw+" "+hu+" "+h+"?",w+" ___ "+s+" "+en+"?","was",["were","did"],"A be múlt idejével kérdőszó + was/were + alany a sorrend. Egyes szám harmadik személyben was.");
 }
 for(const [v,hu,obj] of [["live","élt",""],["work","dolgozott",""],["start","kezdte el","school"],["win","nyert","a prize"]]){
  for(const [w,hw] of wh)add(11,hw+" "+hu+" "+h+(obj==="school"?" az iskolát":obj==="a prize"?" egy díjat":"")+"?",w+" ___ "+s+" "+v+(obj?" "+obj:"")+"?","did",["was","does"],"Múltbeli cselekvésre kérdőszó + did + alany + alapige a sorrend.");
 }
}
return banks.map(b=>[...new Map(b.map(q=>[q[0]+"|"+q[1],q])).values()]);
}
const u3Banks=unit3Banks();

'use strict';
const $=s=>document.querySelector(s), root=$('#content'), modal=$('#dialog');
let account={};try{account=JSON.parse(sessionStorage.getItem('fisi-auth')||'{}')||{}||{}}catch{}
const userStorage='lernova-learning-'+(account.id||account.username||'guest')+'-';
const read=(k,d)=>{try{if(k==='lang')return localStorage.getItem('fisi-lang')||d;if(k==='theme')return localStorage.getItem('fisi-theme')||d;return JSON.parse(localStorage.getItem(userStorage+k))??d}catch{return d}},save=(k,v)=>{try{if(k==='lang'||k==='theme')localStorage.setItem('fisi-'+k,v);else if(account.role!=='guest')localStorage.setItem(userStorage+k,JSON.stringify(v))}catch{}};
const subjectInfo={
 'it-systeme':{icon:'⌘',color:'#e8f1eb',ink:'#36745a',desc:['IP-Adressen verstehen, Netze aufteilen und Dienste sicher verbinden.','آدرس‌های IP را بفهم، شبکه‌ها را تقسیم کن و سرویس‌ها را به هم وصل کن.']},
 'it-technik':{icon:'▦',color:'#eeeafa',ink:'#7b62ab',desc:['Sensoren, Mikrocontroller und vernetzte Systeme kennenlernen.','سنسورها، میکروکنترلرها و سیستم‌های متصل را یاد بگیر.']},
 aeup:{icon:'⟨/⟩',color:'#e7eef8',ink:'#4e77a2',desc:['Daten modellieren, Beziehungen erkennen und Informationen austauschen.','داده‌ها را مدل‌سازی کن، رابطه‌ها را بفهم و اطلاعات را منتقل کن.']},
 bgwp:{icon:'▤',color:'#f8efdf',ink:'#af8543',desc:['IT-Services organisieren und Supportprozesse nachvollziehen.','خدمات IT و مراحل رسیدگی به درخواست‌های پشتیبانی را بشناس.']},
 fachpraxis:{icon:'⌁',color:'#e3f2ef',ink:'#37897d',desc:['Ein kleines Netzwerk aufbauen, konfigurieren und prüfen.','یک شبکهٔ کوچک را راه‌اندازی، تنظیم و آزمایش کن.']},
 pug:{icon:'⚑',color:'#eaf0e2',ink:'#71864c',desc:['Politische Strukturen und gesellschaftliche Zusammenhänge verstehen.','ساختارهای سیاسی و موضوع‌های اجتماعی را بشناس.']}
};
Object.assign(subjectInfo,{
'k10-aeup':{icon:'⟨/⟩',color:'#e7eef8',ink:'#4e77a2',desc:['Programmieren mit Python: vom ersten Wert bis zu Schleifen und Listen.','برنامه‌نویسی با Python؛ از اولین مقدار تا حلقه‌ها و فهرست‌ها.']},
'k10-bgwp':{icon:'▤',color:'#f8efdf',ink:'#af8543',desc:['Wirtschaft verstehen: Märkte, Unternehmensgründung, Rechtsformen und Vollmachten.','اقتصاد را بفهم؛ بازار، تأسیس شرکت، شکل حقوقی و اختیار نمایندگی.']},
'k10-fuit':{icon:'⌘',color:'#e8f1eb',ink:'#36745a',desc:['11 Themen von der Netzwerkkarte bis zum WLAN. Lerne mit Bildern, Rechenwegen und Packet Tracer.','۱۱ موضوع از کارت شبکه تا وای‌فای، همراه با عکس، مثال‌های محاسباتی و تمرین Packet Tracer.']},
'k10-ittechnik':{icon:'▦',color:'#eeeafa',ink:'#7b62ab',desc:['Wie ein Computer arbeitet: EVA, Mainboard, Chipsatz und Schnittstellen.','کامپیوتر چگونه کار می‌کند؟ EVA، مادربورد، چیپ‌ست و رابط‌ها.']},
'k10-projekt':{icon:'◈',color:'#e3f2ef',ink:'#37897d',desc:['Projekte erkennen, Ziele planen und Aufgaben Schritt für Schritt umsetzen.','پروژه را بشناس، هدف را مشخص کن و کارها را مرحله‌به‌مرحله پیش ببر.']},
'k10-pug':{icon:'⚑',color:'#eaf0e2',ink:'#71864c',desc:['Duale Ausbildung, Vertrag und Rechte im Ausbildungsalltag kennenlernen.','آموزش دوگانه، قرارداد و حقوق دوران آموزش را بشناس.']}
});
function info(c){return subjectInfo[c.id]||c.visual||{icon:'▤',color:'#e8f1eb',ink:'#36745a',desc:[Object.values(c.de)[0]?.definition||'',Object.values(c.fa)[0]?.definition||'']}}
const MOTIVATION = [
 ['Du musst nicht alles wissen. Nur neugierig bleiben.','لازم نیست همه‌چیز را بدانی؛ کنجکاو بمان.','Heute reicht ein Thema, das du wirklich verstehst. Morgen baust du darauf auf.','امروز یک موضوع را درست بفهم؛ فردا می‌توانی روی همان دانش جلوتر بروی.'],
 ['Dein nächster Aha-Moment wartet schon.','لحظهٔ بعدیِ «فهمیدم!» در انتظار توست.','Mit jeder guten Frage wird aus einem schwierigen Thema ein verständlicher Zusammenhang.','با هر سؤال خوب، یک موضوع دشوار به مفهومی قابل‌فهم تبدیل می‌شود.'],
 ['Aus kleinen Schritten wird echtes Können.','قدم‌های کوچک، مهارت واقعی می‌سازند.','Ein Begriff, ein Beispiel, eine Übung. Du musst heute nicht die ganze Prüfung schaffen.','یک مفهوم، یک مثال و یک تمرین؛ لازم نیست امروز همهٔ امتحان را بلد باشی.'],
 ['Du lernst nicht zu langsam. Du lernst gründlich.','آهسته یادگرفتن اشکالی ندارد؛ عمیق یاد بگیر.','Nimm dir die Zeit für das Warum. Verstehen trägt weiter als ein auswendig gelernter Satz.','برای فهمیدن دلیل وقت بگذار؛ فهم عمیق از یک جملهٔ حفظی بیشتر کمکت می‌کند.'],
 ['Heute ein bisschen klarer als gestern.','امروز کمی روشن‌تر از دیروز.','Wiederholen ist kein Rückschritt. So wird Wissen sicher und im Alltag nutzbar.','مرورکردن عقب‌رفتن نیست؛ دانسته‌ها را مطمئن و کاربردی می‌کند.'],
 ['Eine Frage ist oft der beste Anfang.','گاهی یک سؤال بهترین شروع است.','Wenn etwas unklar ist, zerlege es in kleine Teile. Lumo begleitet dich dabei.','اگر چیزی مبهم است، آن را به بخش‌های کوچک تقسیم کن؛ Lumo همراه توست.'],
 ['Deine Zukunft wächst mit deinem Verständnis.','آینده‌ات با دانشت رشد می‌کند.','Du übst für mehr als eine Note: für Situationen, die du später selbst lösen kannst.','برای چیزی بیشتر از نمره تمرین می‌کنی؛ برای مسئله‌هایی که روزی خودت حل می‌کنی.'],
 ['Fehler zeigen dir den nächsten Lernschritt.','اشتباه‌ها قدم بعدی یادگیری را نشان می‌دهند.','Eine falsche Antwort mit guter Erklärung ist eine Gelegenheit, es wirklich zu verstehen.','پاسخ اشتباه با توضیح خوب، فرصتی است تا موضوع را واقعاً بفهمی.'],
 ['Bleib dran. Du baust gerade Können auf.','ادامه بده؛ داری مهارت می‌سازی.','Ein Netzwerk, eine Datenbank, ein gutes Gespräch: Große Aufgaben bestehen aus lernbaren Schritten.','شبکه، پایگاه داده و گفت‌وگوی خوب؛ هر کار بزرگ از قدم‌های قابل‌یادگیری ساخته شده است.'],
 ['Du darfst fragen. Du darfst neu anfangen.','می‌توانی سؤال کنی؛ می‌توانی دوباره شروع کنی.','Wähle einen überschaubaren Abschnitt und gib dir die Chance auf einen kleinen Erfolg.','یک بخش کوچک انتخاب کن و فرصت یک موفقیت کوچک را به خودت بده.'],
 ['Wissen wird stärker, wenn du es anwendest.','دانش با استفاده‌کردن قوی‌تر می‌شود.','Erkläre dir das Beispiel mit eigenen Worten. Dann probiere die Frage ohne Hilfe.','مثال را با زبان خودت توضیح بده؛ سپس سؤال را بدون کمک جواب بده.'],
 ['Dein Tempo. Dein Weg. Dein nächster Schritt.','سرعت تو؛ مسیر تو؛ قدم بعدی تو.','Vergleiche dich mit deinem gestrigen Stand. Jede verstandene Verbindung zählt.','خودت را با دیروزت مقایسه کن؛ هر ارتباطی که می‌فهمی، ارزش دارد.']
];
let motivationIndex;try{motivationIndex=Number(sessionStorage.getItem(userStorage+'motivation')??-1)}catch{motivationIndex=-1}if(!Number.isInteger(motivationIndex)||motivationIndex<0||motivationIndex>=MOTIVATION.length){motivationIndex=((Number(read('motivation-last',-1))||0)+1)%MOTIVATION.length;try{sessionStorage.setItem(userStorage+'motivation',motivationIndex)}catch{}}
save('motivation-last',motivationIndex);
function buildCardBank(){const out=[],seen=new Set();for(const c of CATALOG){for(const k of c.order){const r=REVISED[c.id+'/'+k];if(!r)continue;const d=r.de,f=r.fa;const entries=(d.terms||[]).map((x,i)=>({front:{de:x[0],fa:x[0]},back:{de:x[1],fa:f.terms?.[i]?.[1]||x[1]},type:'term'}));entries.push({front:{de:d.cardPrompt||'Was ist '+d.title+'?',fa:f.cardPrompt||'«'+f.title+'» چیست؟'},back:{de:d.definition,fa:f.definition},type:'concept'});if(d.q)entries.push({front:{de:d.q,fa:f.q},back:{de:d.options[d.answer]+' — '+d.feedback,fa:f.options[f.answer]+' — '+f.feedback},type:'practice'});for(let i=0;i<entries.length;i++){let x=entries[i],identity=c.id+'/'+x.front.de.trim().toLowerCase();if(seen.has(identity))continue;seen.add(identity);out.push({...x,id:c.id+'/'+k+'/'+i,course:c.id,grade:String(c.grade),lesson:c.id+'/'+k})}}}return out}
const escapeText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const esc=escapeText;
// The same account, course records and study history are used in each layout.
LernovaOSI.install(REVISED);
LernovaPractice.updatePersian(REVISED);
installGrade11Workbook();
installSchool10();
const overviews=new Map();
for(const c of CATALOG)for(const k of c.order){
 const entry=LernovaLocale.overview(c,k);
 if(entry?.definition)overviews.set(c.id+'/'+k,entry);
}
const cards = buildCardBank();
const bankFor = (g, subject = 'all') => cards.filter(c => c.grade === g && (subject === 'all' || c.course === subject));
const courses = CATALOG.map(c => ({
 id:c.id, grade:String(c.grade), subject:c.subject, desc:info(c).desc, keys:c.order.map(k => c.id + '/' + k)
}));
const lessons = Object.create(null);
for (const c of courses) for (const id of c.keys) {
 lessons[id] = {...REVISED[id], course:c.id, video:LESSON_VIDEOS[id] || (id==='it-systeme/osi' ? LESSON_VIDEOS['osi-modell'] : null)};
}
const currentKeys = new Set(Object.keys(lessons));
const cleanList = value => Array.isArray(value) ? [...new Set(value.filter(id=>currentKeys.has(id)))] : [];
const last = read('last-lesson', {});
const validGrade = g => ['10','11','12'].includes(g);
const state = {
 grade:read('grade-v2','10'), lang:read('lang','de'), dark:read('theme','light')==='dark',
 done:cleanList(read('done',[])), saved:cleanList(read('saved-lessons',[])), textSize:read('reader-size',0),
 last:{10:'k10-fuit/osi',11:'it-systeme/subnet',12:'k12-server/virtualisierung'}
};
if(!validGrade(state.grade))state.grade='10';
if(![0,1,2].includes(state.textSize))state.textSize=0;
for(const g of ['10','11','12']){
 if(courses.some(c=>c.grade===g && c.keys.includes(last?.[g])))state.last[g]=last[g];
}
const stage=new URLSearchParams(location.search);
const layouts=['garten','fokus','bibliothek'];
const requestedLayout=stage.get('ansicht');
const preferredLayout=read('start-view','garten');
const variant=layouts.includes(requestedLayout)?requestedLayout:layouts.includes(preferredLayout)?preferredLayout:'garten';
if(layouts.includes(requestedLayout)) save('start-view',variant);
if(LernovaLocale.valid(stage.get('lang')))state.lang=stage.get('lang');
if(!LernovaLocale.valid(state.lang))state.lang='de';
const profileName=String(account.name||account.username||'').trim();
const initials=Array.from(profileName)[0]?.toLocaleUpperCase()||'L';
const tr=(de,fa)=>LernovaLocale.translate(state.lang,de,fa);
const contentFor=record=>record[state.lang]??record.de;
const localName=record=>LernovaLocale.translate(state.lang,record.de,record.fa,record.en);
const t=tr;
let lang=state.lang;
const lesson=(c,k)=>{
 const id=c.id+'/'+k, item=contentFor(lessons[id]);
 return state.lang==='en'?{...item,title:title(id)}:item;
};
function persist(){
 save('grade-v2',state.grade);
 save('last-lesson',state.last);
 save('reader-size',state.textSize);
 save('saved-lessons',state.saved);
 save('done',state.done);
}
function mergeActivity(){
 if(account.role==='guest')return;
 try {
  const activity=JSON.parse(localStorage.getItem('fisi-activity')||'{}');
  const done=new Set(state.done);
  for(const id of currentKeys){
   const [course,key]=id.split('/');
   const row=activity[course+'.html']?.[key];
   if(row?.checked===true)done.add(id);
   else if(row?.checked===false && row.updated)done.delete(id);
  }
  state.done=[...done];
 }catch{}
}
mergeActivity();
function recordActivity(id){
 if(account.role==='guest'||!currentKeys.has(id))return;
 try{
  const a=JSON.parse(localStorage.getItem('fisi-activity')||'{}');
  const [course,k]=id.split('/'),page=course+'.html';
  a[page]??={};
  a[page][k]={...a[page][k],title:title(id),opened:true,checked:state.done.includes(id),updated:Date.now()};
  localStorage.setItem('fisi-activity',JSON.stringify(a));
 }catch{}
}
let memory=read('study-memory',{});
if(!memory || typeof memory!=='object' || Array.isArray(memory))memory={};
function rate(card,correct){
 const level=correct?Math.min(5,(Number(memory[card.id]?.level)||0)+1):0;
 const last=Date.now();
 memory[card.id]={level,last,due:last+(correct?[1,1,3,7,14,30][level]*86400000:60000)};
 save('study-memory',memory);
}
const due=c=>!memory[c.id]?.due||memory[c.id].due<=Date.now();
const num=x=>new Intl.NumberFormat(tr('de-DE','fa-IR')).format(x);
const titles={'k10-fuit/osi':['Das OSI-Modell','مدل OSI'],'it-systeme/subnet':['Subnetting verstehen','تقسیم شبکه به زیرشبکه‌ها'],'k12-server/virtualisierung':['Virtualisierung und Container','مجازی‌سازی و کانتینرها']};
function lessonTitle(id,locale){
 const custom=window.CatalogEditor?.heading(id,locale);if(custom)return custom;
 const l=lessons[id];
 return titles[id]?LernovaLocale.translate(locale,...titles[id]):LernovaLocale.translate(locale,l.de.title,l.fa.title,l.en?.title);
}
const title=id=>lessonTitle(id,state.lang);
for(const card of cards){
 const reading=overviews.get(card.lesson);
 const locale=LESSON_LOCALES[card.lesson];
 if(card.type==='term'){
  const [en,fa,description]=locale.terms[card.front.de];
  Object.assign(card.front,{en,fa});
  card.back.en=description;
 }
 if(card.type==='practice'){
  const [prompt,options,feedback]=locale.start;
  card.front.en=prompt;
  card.back.en=options[lessons[card.lesson].de.answer]+' — '+feedback;
 }
 if(card.type==='concept'&&reading){
  card.front.en='Explain “'+lessonTitle(card.lesson,'en')+'” in your own words.';
  card.back.en=reading.definition;
 }
}
const shortcuts={'k10-fuit':['Netzwerktechnik','شبکه‌های کامپیوتری'],'k10-aeup':['Programmieren','برنامه‌نویسی'],'k10-bgwp':['Wirtschaft','اقتصاد'],'aeup':['Datenbanken','پایگاه داده'],'bgwp':['IT-Servicemanagement','مدیریت خدمات IT'],'k12-server':['Server & Automation','سرور و خودکارسازی'],'k12-security':['IT-Sicherheit','امنیت IT'],'k12-projekt':['IT-Projekt','پروژهٔ IT']};
// The narrow reader breadcrumb and cover use the official abbreviation.
const label=c=>SCHOOL11[c.id]?.match(/\(([^)]+)\)$/)?.[1] || (shortcuts[c.id]?tr(...shortcuts[c.id]):localName(c.subject));
const byId=id=>courses.find(c=>c.id===id);
const courseOf=id=>byId(lessons[id].course);
const order=['k10-fuit','k10-aeup','k10-ittechnik','k10-bgwp',...Object.keys(SCHOOL11),'k12-server','k12-security'];
const coursesIn=grade=>courses.filter(c=>c.grade===grade).sort((a,b)=>(order.indexOf(a.id)+1||50)-(order.indexOf(b.id)+1||50));
const visible=()=>coursesIn(state.grade);
const archiveCards=archiveBank();
const cardById=new Map([...cards,...archiveCards].map(c=>[c.id,c]));
const unit=()=>state.last[state.grade];
const complete=c=>c.keys.filter(k=>state.done.includes(k)).length;
const views=()=>[['garten',tr('Lernraum','فضای یادگیری'),'home'],['fokus',tr('Fokus','تمرکز'),'book'],['bibliothek',tr('Bibliothek','کتابخانه'),'layers']];
function pathNow(){
 const [first,...rest]=location.hash.slice(1).split('/');
 if(first==='studio')return byId(rest[0])?'course/'+rest[0]:'courses';
 const aliases={subjects:'courses',flashcards:'cards','ap-training':'ap',review:'resources'};
 const page=Object.hasOwn(aliases,first)?aliases[first]:first;
 return [page,...rest].join('/')||'home';
}
const minutes=id=>LernovaOSI.keys.includes(id)?lessons[id].minutes:Math.max(3,Math.ceil(JSON.stringify(lessons[id].de).split(/\s+/).length/120)+2);
const link=(to,inner,cl='')=>`<a href="#${to}" class="${cl}">${inner}</a>`;
const button=(act,inner,cl='',attrs='')=>`<button type="button" class="${cl}" data-act="${act}" ${attrs}>${inner}</button>`;
const ib=(act,symbol,name,cl='')=>button(act,icon(symbol,21),'plain '+cl,`aria-label="${name}" title="${name}"`);
function pickerOption([key,text],value){
 const option=`<option value="${key}" ${value===key?'selected':''}>${esc(text)}</option>`;
 return key==='ihk-methoden'?`<optgroup label="${LernovaLocale.translate(state.lang,'Zusatzmodul','بخش تکمیلی','Extra module')}">${option}</optgroup>`:option;
}
const inputs=(options,value,name,id)=>`<label class="picker">${name} <select id="${id}" aria-label="${id==='grade'?tr('Klasse wählen','انتخاب صنف'):tr('Fach wählen','انتخاب مضمون')}">${options.map(option=>pickerOption(option,value)).join('')}</select>${icon('down',16)}</label>`;
const grades=()=>inputs(['10','11','12'].map(g=>[g,tr('Klasse ','صنف ')+num(g)]),state.grade,icon('grad',22),'grade');
const head=(text,desc='',side='')=>`<section class="intro"><div><h1>${text}</h1>${desc?`<p>${desc}</p>`:''}</div>${side}</section>`;
const progress=(n,total)=>`<progress value="${n}" max="${total}" aria-label="${tr('Fortschritt','پیشرفت')}"></progress>`;
function chrome(page){
 lang=state.lang;
 document.documentElement.lang=state.lang;
 document.querySelector('meta[name=theme-color]').content=state.dark?'#101b19':'#f8faf9';
 document.documentElement.dir=tr('ltr','rtl');
 document.documentElement.dataset.size=state.textSize;
 document.body.className=variant+(state.dark?' dark':'');
 document.body.dataset.page=page;
 $('#return-bar').hidden=page==='home';
 $('#back-label').textContent=tr('Zurück','برگشت');
 const pages=[['home','home',tr('Übersicht','خانه')],['courses','book',tr('Fächer','درس‌ها')],['practice','training',tr('Üben','تمرین')],['ap','ap',tr('AP-Training','آزمون AP')]];
 const current=({decks:'practice',archive:'practice',lessons:'courses',cards:'practice',quiz:'practice',course:'courses',lesson:'courses',videos:'courses'})[page]||page;
 $('#skip').textContent=tr('Zum Inhalt','رفتن به محتوا');
 $('#bar').innerHTML=`<div class="top wrap"><a class="brand" dir="ltr" href="#home"><img src="assets/mark.svg" width="39" height="38" alt="">Lernova</a>
 <nav aria-label="${tr('Hauptmenü','منوی اصلی')}">${pages.map(([r,i,t])=>`<a href="#${r}" ${current===r?'aria-current="page"':''}>${icon(i)}<span>${t}</span></a>`).join('')}</nav>
 <div class="tools">${ib('search','search',tr('Suche','جستجو'))}<span class="sep"></span>${LernovaLocale.languageMenu(state.lang)}${ib('theme',state.dark?'sun':'moon',tr('Farbschema wechseln','تغییر حالت روشن و تاریک'))}${button('profile',esc(initials),'avatar',`aria-label="${tr('Profil und Einstellungen','حساب و تنظیمات')}"`)}</div></div>`;
 $('#variants').innerHTML=`<div class="wrap foot"><span>${link('resources',tr('Materialien & Videos','منابع و ویدیوها'),'textlink')+' · '+link('ihk',tr('IHK-Prüfungsweg','راهنمای آزمون IHK'),'textlink')}</span><div class="seg">${variantLinks()}</div></div>`;
}
const variantLinks=()=>views().map(([v,n,i])=>`<a href="?ansicht=${v}" ${v===variant?'aria-current="true"':''}>${icon(i,16)}${n}</a>`).join('');
function subjectIcon(c){
 const [sym,color]=/fuit|systeme|praxis|server/.test(c.id)?['network','green']:/aeup|methoden/.test(c.id)?['code','violet']:/technik/.test(c.id)?['chip','blue']:/pug|security/.test(c.id)?['shield','red']:['brief','gold'];
 return `<span class="subject-icon ${color}">${icon(sym,23)}</span>`;
}
// Keep the home preview short. The complete introduction is in the reader.
function englishPreview(id, lesson){
 const text=overviews.get(id)?.definition||lesson.definition;
 const first=text.match(/^.*?[.!?](?=\s|$)/)?.[0]||text;
 return first.length<=120 ? first : tr(...courseOf(id).desc);
}
function gameMenuButton(style='meet-lumo'){
 const label=state.lang==='en'?'Break with Luma':tr('Pause mit Luma','استراحت با لوما');
 return button('lumo',icon('play',16)+'<span>'+esc(label)+'</span>',style,'aria-haspopup="dialog"');
}
function hero(id){
 const c=courseOf(id), l=contentFor(lessons[id]);
 const description=id==='k10-fuit/osi'?tr('Wie gelangen Daten von deinem Browser bis zum Netzwerkkabel?','داده‌ها چطور از مرورگر تو به کابل شبکه می‌رسند؟'):id==='it-systeme/subnet'?tr('Teile ein Netzwerk auf und berechne, wie viele Geräte hineinpassen.','شبکه را تقسیم کن و حساب کن هر بخش برای چند دستگاه جا دارد.'):state.lang==='en'?englishPreview(id,l):l.goal||l.definition;
 return `<section class="hero"><div class="landscape" aria-hidden="true"></div>${gameMenuButton()}<div class="hero-copy"><div class="over">${icon('book',19)} ${esc(label(c))} <i></i> ${tr('Lektion','درس')} ${num(c.keys.indexOf(id)+1)} ${tr('von','از')} ${num(c.keys.length)}</div><h2>${esc(title(id))}</h2><p>${esc(description)}</p>
 <div class="actions">${link('lesson/'+id,icon('play',17)+(state.done.length||last?.[state.grade]?tr('Weiterlernen','ادامهٔ درس'):tr('Lektion starten','شروع درس')),'primary')}<span class="time">${icon('clock',17)} ${num(minutes(id))} ${tr('Min.','دقیقه')}</span></div></div></section>`;
}
function quick(){
 return `<div class="quick">${[['cards',tr('Karteikarten','فلش‌کارت‌ها'),tr('Begriffe wiederholen','مرور اصطلاحات')],['quiz',tr('Kurzquiz','آزمون کوتاه'),LernovaLocale.translate(state.lang,'5, 10 oder 20 Fragen','۵، ۱۰ یا ۲۰ سؤال','5, 10 or 20 questions')],['ap',tr('AP-Training','تمرین AP'),tr('AP1 und AP2 üben','تمرین AP1 و AP2')]].map(([k,h,p])=>link(k,artwork(k)+`<div><h3>${h}</h3><span>${p}</span></div>`+icon('right',19),'quicklink')).join('')}</div>`;
}
function subjectList(cs){
 const rows=list=>`<div class="rows">${list.map(subjectRow).join('')}</div>`;
 const extra=cs.filter(c=>c.id==='ihk-methoden');
 const caption=LernovaLocale.translate(state.lang,'Zusatzmodul','بخش تکمیلی','Extra module');
 return rows(cs.filter(c=>!extra.includes(c)))+(extra.length?`<section class="block supplement">${sectionHead(caption)}${rows(extra)}</section>`:'');
}
function subjectRow(c){
 const n=complete(c), count=bankFor(c.grade,c.id).length;
 return link('course/'+c.id,subjectIcon(c)+`<div class="bodycol"><h3>${courseMarkup(c)}</h3><span>${num(n)}/${num(c.keys.length)} ${tr('Lektionen','درس')} · ${tally(count,'Karten','کارت')}</span></div>${progress(n,c.keys.length)}${icon('right',18)}`,'row');
}
const sectionHead=(name,action='')=>`<div class="section-head"><h2>${name}</h2>${action}</div>`;
function home(){
 if(!unit())return library();
 if(variant==='fokus')return focusHome();
 if(variant==='bibliothek')return library();
 const cs=visible();
 return head((profileName?tr('Hallo, ','سلام، ')+'<bdi>'+esc(profileName)+'</bdi>!':tr('Hallo!','سلام!'))+sunny, esc(tr(...MOTIVATION[motivationIndex])),grades())+
 hero(unit())+libraryNav()+`<section class="block">${sectionHead(tr('Schnell üben','تمرین سریع'))}${quick()}</section>
 <section class="block">${sectionHead(tr('Meine Fächer','درس‌های من'),link('courses',tr('Alle Fächer','همهٔ درس‌ها'),'textlink'))}${subjectList(cs)}</section>`;
}
function focusHome(){
 const id=unit(),c=courseOf(id),l=contentFor(lessons[id]);
 return `<div class="focus-top"><span>${icon('book')}${tr('Deine nächste Lektion','درس بعدی تو')}</span>${grades()}</div>
 <div class="focus-sheet"><div class="cover">${gameMenuButton()}</div><div class="focus-copy"><span class="over">${esc(label(c))} <i></i> ${num(minutes(id))} ${tr('Min.','دقیقه')}</span><h1>${esc(title(id))}</h1><p>${esc(state.lang==='en'?overviews.get(id)?.definition||l.definition:l.definition)}</p>
 <div class="actions">${link('lesson/'+id,icon('book')+tr('Lektion lesen','مطالعهٔ درس'),'primary')}${link('quiz/'+c.id, tr('Wissen testen','خودآزمایی'),'secondary')}</div></div></div>
 ${libraryNav()}
 <section class="block">${sectionHead(esc(label(c)),link('course/'+c.id,tr('Zum Fach','فهرست درس‌ها'),'textlink'))}<div class="rows">${c.keys.map(lessonRow).join('')}</div></section>`;
}
function searchbox(placeholder=tr('Thema oder Fach suchen','جستجوی موضوع یا مضمون')){
 return `<label class="searchbox">${icon('search',21)}<input type="search" id="find" autocomplete="off" placeholder="${esc(placeholder)}" aria-label="${tr('Suchen','جستجو')}"></label>`;
}
function library(){
 const cs=visible();
 return `<div class="libhead">${head(tr('Was möchtest du lernen?','چه می‌خواهی یاد بگیری؟'),classStats(state.grade),grades())}${libraryNav()}${searchbox()}</div>
 <div id="matches"><div class="library-layout"><div><h2>${tr('Meine Fächer','درس‌های من')}</h2>${subjectList(cs)}</div>
 <aside><h2>${tr('Weiterlernen','ادامهٔ درس')}</h2>${!unit()?'':link('lesson/'+unit(),`<div class="cover"></div><div><h3>${esc(title(unit()))}</h3><span>${esc(label(courseOf(unit())))} · ${num(minutes(unit()))} ${tr('Min.','دقیقه')}</span></div>`,'mini-lesson')}${gameMenuButton('aside-link')}${link('saved',icon('save')+tr('Gemerkt','ذخیره‌شده‌ها'),'aside-link')}${link('videos',icon('video')+tr('Lernvideos','ویدیوهای درسی'),'aside-link')}${moreLinks()}</aside></div></div>`;
}
function lessonRow(id){
 const checked=state.done.includes(id);
 return link('lesson/'+id,`<span class="done ${checked?'on':''}">${checked?icon('yes',16):icon('book',17)}</span><div class="bodycol"><h3>${esc(title(id))}</h3><span>${className(courseOf(id).grade)} · ${courseMarkup(courseOf(id))} · ${num(minutes(id))} ${tr('Min.','دقیقه')}${checked?' · '+tr('Gelesen','خوانده شده'):''}</span></div>${lessons[id].video?icon('video',19):''}${icon('right',18)}`,'row');
}
const filterResults=(q,ids)=>ids.filter(id=>normalized(lessonKeywords(id)).includes(normalized(q)));
function showResults(q,all=false){
 const ids=filterResults(q,all?[...currentKeys]:visible().flatMap(c=>c.keys));
 return `<div class="rows">${ids.map(lessonRow).join('')||`<p class="empty">${tr('Kein Treffer. Versuche ein anderes Stichwort.','نتیجه‌ای نبود. واژهٔ دیگری را امتحان کن.')}</p>`}</div>`;
}
function course(c){
 const materials=c.grade!=='12'&&c.id!=='ihk-methoden'
  ?'<a class="textlink" href="'+c.id+'.html">'+icon('layers',18)+tr('Unterrichtsmaterial','مطالب تکمیلی درس')+'</a>':'';
 return head(courseMarkup(c),esc(tr(...c.desc)),grades())+`<div class="actions gap">${link('cards/'+c.id,icon('cards')+tally(bankFor(c.grade,c.id).length,'Karteikarten','فلش‌کارت'),'secondary')}${link('quiz/'+c.id,icon('training')+tr('Quiz starten','شروع آزمون'),'secondary')}${materials}</div>
 ${window.LessonStudio?.block(c)||''}
 ${c.id==='k10-fuit'?fu10Index():'<div class="rows">'+c.keys.map(lessonRow).join('')+'</div>'}`;
}
function moreLinks(){
 return `<div class="more-links">
  ${link('progress',icon('chart')+tr('Mein Fortschritt','پیشرفت من'),'aside-link')}
  ${link('ihk',icon('grad')+tr('IHK-Prüfungsweg','راهنمای آزمون IHK'),'aside-link')}
  ${link('resources',icon('layers')+tr('Materialien & Videos','منابع و ویدیوها'),'aside-link')}
 </div>`;
}
function resourcesPage(){
 const entries=[
  ['#lessons','book','Alle Lektionen','همهٔ درس‌ها'],
  ['#decks','cards','Alle Karteikarten','همهٔ فلش‌کارت‌ها'],
  ['#archive','layers','Kartenarchiv','آرشیو فلش‌کارت‌ها'],
  ['#videos','video','Lernvideos','ویدیوهای درسی'],
  ['#saved','save','Gemerkt','ذخیره‌شده‌ها'],
  ['materials.html?grade='+state.grade,'layers','Materialsammlung','مجموعهٔ منابع'],
  ['flashcards.html','cards','Klassischer Kartenstapel','مرور کارت‌ها به روش قدیمی'],
  ['quiz.html','training','Weitere Quizfragen','سؤال‌های بیشتر'],
  ['explainers.html','light','Kurzerklärungen','توضیح‌های کوتاه'],
  ['progress.html','chart','Lernverlauf','سابقهٔ مطالعه']
 ];
 return head(tr('Materialien & Videos','منابع و ویدیوها'))+
  `<div class="rows">${entries.map(([url,sym,de,fa])=>`<a class="row" href="${url}">${icon(sym)}<span class="bodycol">${tr(de,fa)}</span>${icon('right',18)}</a>`).join('')}</div>`;
}
function progressPage(){
 const ids=visible().flatMap(c=>c.keys);
 const completed=ids.filter(id=>state.done.includes(id));
 const pool=bankFor(state.grade);
 const counts=[
  [tr('Gelesene Lektionen','درس‌های خوانده شده'),completed.length,ids.length],
  [tr('Geübte Karten','کارت‌های تمرین شده'),pool.filter(c=>memory[c.id]?.last).length,pool.length],
  [tr('Sichere Karten','کارت‌های آموخته شده'),pool.filter(c=>memory[c.id]?.level>=3).length,pool.length]
 ];
 return head(tr('Mein Fortschritt','پیشرفت من'),tr('Nach drei erfolgreichen Wiederholungen zählt eine Karte als sicher.','پس از سه مرور موفق، کارت آموخته‌شده حساب می‌شود.'),grades())+
 `<div class="quick">${counts.map(([label,n,max])=>`<section class="summary-tile"><h3>${label}</h3><strong>${num(n)} / ${num(max)}</strong>${progress(n,max)}</section>`).join('')}</div>
 <section class="block">${sectionHead(tr('Meine Fächer','درس‌های من'),link('cards',tr('Karten üben','تمرین کارت‌ها'),'textlink'))}
 ${subjectList(visible())}</section>
 <section class="block">${sectionHead(tr('Gelesen','خوانده‌شده‌ها'),link('saved',tr('Gemerkt','ذخیره‌شده‌ها'),'textlink'))}
 <div class="rows">${completed.map(lessonRow).join('')||link('courses',tr('Erste Lektion auswählen','اولین درس را انتخاب کن'),'textlink')}</div></section>`;
}
function accountPanel(){
 return `<p class="member" dir="auto">${esc(profileName)}</p><div class="profilelinks">
  <a href="profile.html">${icon('grad')}${tr('Mein Profil','پروفایل من')}</a>
  ${link('saved',icon('save')+tr('Gemerkt','ذخیره‌شده‌ها'))}
  ${moreLinks()}
  <a href="settings.html">${icon('settings')}${tr('Einstellungen','تنظیمات')}</a>
  ${account.role==='admin'?`<a href="admin.html">${icon('shield')}${tr('Benutzer verwalten','مدیریت کاربران')}</a>`:''}
  ${button('size','Aa '+tr('Schriftgröße','اندازهٔ نوشته')+' · '+['100%','110%','120%'][state.textSize])}
 </div><h3>${tr('Startansicht','طرح صفحهٔ خانه')}</h3>
 <div class="seg">${variantLinks()}</div>
 ${button('logout',tr('Abmelden','خروج از حساب'),'secondary','id="logoutBtn"')}`;
}
function launchNetwork(){
 if(!modal.open)modal.showModal();
 window.LumoNetwork.mount(modal,state.lang,userStorage,showLumo);
}
function launchAdventure(){
 if(!modal.open)modal.showModal();
 window.LumoAdventure.mount(modal,state.lang,userStorage,showLumo);
}
function showLumo(){
 modal.dataset.panel='lumo';
 modal.innerHTML=`<div class="panel-return">${button('close',$('#return-bar svg').outerHTML+tr('Zurück','برگشت'),'back-button')}</div>
 <div class="pause-scene"><h2 id="modalTitle">${state.lang==='en'?'Break with Luma':tr('Pause mit Luma','استراحت با لوما')}</h2>
 <div class="lumo-games"><button type="button" class="la-launch" data-act="adventure" dir="ltr">▶ Lumo Adventure</button><button type="button" class="la-launch network-launch" data-act="network" dir="ltr">◈ Lumo Network</button></div>
 <div id="lumoHello">${window.LernovaCat.html({preload:'auto'})}</div>
 <p id="greeting" role="status">${tr('Schön, dass du da bist!','خوش آمدی!')}</p>
 <div class="actions">${[['wave','Hallo','سلام'],['dance','Tanzen','رقص'],['hop','Hüpfen','پرش'],['twist','Schritte','قدم‌ها']].map(([m,de,fa])=>button('move',tr(de,fa),'secondary',`data-move="${m}"`)).join('')}</div></div>`;
 if(!modal.open)modal.showModal();
 window.LernovaCat.bind(modal);
}
function playMove(move){
 const scene=$('#lumoHello');
 if(!scene)return;
 const lines={wave:tr('Hallo! Schön, dich zu sehen.','سلام! چه خوب که اینجایی.'),dance:tr('Eine kleine Tanzpause!','کمی با هم برقصیم!'),hop:tr('Ein kleiner Freudensprung!','یک پرش کوچک از خوشحالی!'),twist:tr('Schritt für Schritt.','قدم به قدم.')};
 $('#greeting').textContent=lines[move];
 scene.removeAttribute('data-move');
 void scene.offsetWidth;
 scene.dataset.move=move;
 window.LernovaCat.replay(scene);
}
function media(id){
 const v=lessons[id].video;
 if(!v)return '';
 const osi=v.endsWith('osi-modell');
 return `<details class="movie"><summary><span>${icon('video')}${tr('Lernvideo ansehen','دیدن ویدیوی درس')}</span>${icon('down',18)}</summary>
 <video controls playsinline preload="none" poster="${v}.webp"><source src="${v}.mp4" type="video/mp4">
 <track kind="captions" src="${v}${osi?'.de':''}.vtt" srclang="de" label="Deutsch" default></video>
 <details class="lesson-transcript"><summary>${tr('Transkript · Deutsch','رونوشت آلمانی')}${icon('down',18)}</summary>
 <pre lang="de" dir="ltr" data-transcript="${v}${osi?'.de.vtt':'.srt'}">${tr('Wird geladen …','در حال بارگذاری …')}</pre></details></details>`;
}
function sources(id){
 const record=lessons[id];
 return [record.source,...(record.additionalSources||[])].filter(x=>Array.isArray(x)&&/^https:\/\//.test(x[1]))
 .map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join(' · ');
}
function paragraphs(value){
 const formatter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(state.lang,{granularity:'sentence'}) : null;
 const out=[];
 for (const para of value.split(/\n\n+/)){
  let block='';
  for(const sentence of (formatter?[...formatter.segment(para)].map(x=>x.segment):[para])){
   if(block.length>155 && (block.length+sentence.length>300 || /^(Beim |Reale |Das Modell |هنگام |پروتکل)/.test(sentence))){out.push(block);block=''}
   block+=sentence
  }
  if(block.trim())out.push(block)
 }
 return out.map(p=>'<p dir="auto">'+esc(p.trim())+'</p>').join('')
}
function subnetExample(){
 return '<figure class="subnet-example"><div dir="ltr"><span>0–63</span><strong>64–127<br>↑ .77</strong><span>128–191</span><span>192–255</span></div>'+
  '<figcaption>'+tr('Die Adresse <bdi>192.168.10.77/26</bdi> liegt im zweiten Block.','آدرس <bdi dir="ltr">192.168.10.77/26</bdi> در بازهٔ دوم قرار می‌گیرد.')+'</figcaption></figure>';
}
function englishOverview(id){
 if(state.lang!=='en'||lessons[id].en)return '';
 const reading=overviews.get(id);
 const body=reading?.explanation?`<details class="english-reading"><summary>Explanation and example${icon('down',18)}</summary>
  ${paragraphs(reading.explanation)}${reading.example?'<p><strong>Example</strong> · '+esc(reading.example)+'</p>':''}</details>`:'';
 return (reading?'<p class="lead">'+esc(reading.definition)+'</p>'+body:'')+
  '<p class="source">Full lesson in German · <span lang="de">'+esc(lessons[id].de.title)+'</span></p>';
}
function sectionExample(s){
 if(s.code)return '<pre class="worked" dir="ltr"><code>'+esc(s.code)+'</code></pre>';
 if(!s.table)return '';
 const [headers,...rows]=s.table;
 const head=headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('');
 const body=rows.map(row=>'<tr>'+row.map((cell,i)=>i?'<td dir="auto">'+esc(cell)+'</td>':'<th scope="row" dir="auto">'+esc(cell)+'</th>').join('')+'</tr>').join('');
 return '<div class="worksheet" role="region" tabindex="0" aria-label="'+esc(s.title)+'"><table><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table></div>';
}
function workedExample(l){
 const w=l.worked;
 if(!w)return '';
 return '<section class="workbook"><small>'+esc(w.source)+'</small><h2>'+esc(w.title)+'</h2><ol>'+
  w.steps.map(step=>'<li><strong>'+esc(step.title)+'</strong><p>'+esc(step.body)+'</p>'+sectionExample(step)+'</li>').join('')+'</ol></section>';
}
function lessonView(id){
 const l=contentFor(lessons[id]),c=courseOf(id),k=id.split('/')[1],done=state.done.includes(id),saved=state.saved.includes(id);
 const next=c.keys[c.keys.indexOf(id)+1];
 const glossary=l.readerTerms||l.terms;
 const textSection=(h,t,cl='')=>t?`<section class="${cl}"><h2>${h}</h2>${paragraphs(t)}</section>`:'';
 return `<article class="reader"><div class="trail">${link('course/'+c.id,icon('book',18)+esc(label(c)),'textlink')}<div>${button('size','Aa','plain',`aria-label="${tr('Schriftgröße ändern','اندازهٔ نوشته')}"`)}${button('save',icon('save',22),'plain save-btn',`aria-pressed="${saved}" aria-label="${tr('Lektion merken','ذخیرهٔ درس')}"`)}</div></div>
 ${c.id==='k10-fuit'?fu10Note(k):''}<h1>${esc(title(id))}</h1>
 ${englishOverview(id)}
 ${id==='k10-fuit/nic'?fu10Visual(k):''}
 ${LernovaOSI.keys.includes(id)&&!l.englishLayers?LernovaOSI.blocks(l,state.lang==='en'&&!lessons[id].en?'de':state.lang,id).map(([,html],i)=>'<section>'+html+(i===1&&c.id==='k10-fuit'?fu10Gallery('osi-stack'):'')+'</section>').join(''):`<p class="lead"${state.lang==='en'&&!lessons[id].en?' lang="de"':''}>${esc(l.definition)}</p>
 ${l.goal?`<p class="goal"><strong>${tr('Lernziel','هدف درس')}</strong> · ${esc(l.goal)}</p>`:''}
 ${c.id==='k10-fuit'?(k==='nic'?'':fu10Visual(k)):lessonVisual(c,k)}
 ${textSection(tr('So funktioniert es','چطور کار می‌کند؟'),l.sections?.length&&l.sections.every(x=>l.explanation.includes(x.body))?'':l.explanation)}
 ${l.sections?.length?`<div class="parts">${l.sections.map((s,i)=>`<details open><summary>${esc(s.title)}${icon('down',18)}</summary><p dir="auto">${esc(s.body)}</p>${sectionExample(s)}${c.id==='k10-fuit'?fu10StepVisual(k,i,s.pictures):''}</details>`).join('')}</div>`:''}
 ${textSection(tr('Ein Beispiel','یک مثال'),l.example,'example')}${id==='it-systeme/subnet'?subnetExample():''}`}
 ${c.id==='k10-fuit'?fu10After(k):''}
 ${workedExample(l.worked?l:{worked:lessons[id].schoolWork?.[state.lang]})}
 ${media(id)}
 ${textSection(tr('Häufiger Fehler','اشتباه رایج'),LernovaOSI.keys.includes(id)?'':l.mistake)}
 ${glossary?.length&&!LernovaOSI.keys.includes(id)?`<details open><summary>${tr('Fachbegriffe','واژه‌های تخصصی')}${icon('down',18)}</summary><dl>${glossary.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></details>` : ''}
 ${l.remember?.length&&!LernovaOSI.keys.includes(id)?`<section><h2>${tr('Zum Mitnehmen','نکات کلیدی')}</h2><ul>${l.remember.map(x=>`<li dir="auto">${esc(x)}</li>`).join('')}</ul></section>`:''}
 ${l.summary&&!l.remember?.includes(l.summary)?textSection(tr('Kurz zusammengefasst','خلاصهٔ درس'),l.summary):''}
 ${lessonExamContext(c,k)}
 ${window.LessonStudio?.block(c,k)||''}
 <div class="actions">${button('done',icon('yes',19)+tr(done?'Gelesen':'Als gelesen markieren',done?'خوانده شد':'خواندم'),'primary',`aria-pressed="${done}"`)}${link('test/'+id,tr('Verständnis prüfen','تمرین درس')+' · '+tally(LernovaPractice.size(id),'Fragen','سؤال'),'secondary')}${link('cards/'+c.id,icon('cards')+tr('Karteikarten','فلش‌کارت‌ها'),'textlink')}${next?link('lesson/'+next,tr('Nächste Lektion','درس بعدی'),'textlink'):''}</div>
 <p class="source">${tr('Quelle','منبع')} · ${sources(id)||esc(lessons[id].source?.[0]||"")}</p></article>`;
}
function listPage(type){
 if(type==='videos')return collectionPage('videos');
 return head(tr('Gemerkt','ذخیره‌شده‌ها'))+'<div class="rows">'+(state.saved.filter(id=>currentKeys.has(id)).map(lessonRow).join('')||
  '<div class="empty">'+tr('Tippe in einer Lektion auf das Lesezeichen, um sie hier zu speichern.','برای ذخیرهٔ درس، نشانهٔ بالای آن را بزن.')+' '+link('courses',tr('Fächer öffnen','مشاهدهٔ درس‌ها'),'textlink')+'</div>')+'</div>';
}
function studyPage(){
 const supplements='<div class="actions"><a class="secondary" href="quiz.html">'+icon('training',18)+tr('Weitere Quizfragen','سؤال‌های بیشتر')+'</a>'+
  '<a class="textlink" href="explainers.html">'+icon('light',18)+tr('Kurzerklärungen','توضیح‌های کوتاه')+'</a></div>';
 return head(tr('Was möchtest du üben?','چه تمرین می‌کنی؟'),tr('Wähle eine Übungsform und dann dein Fach.','نوع تمرین و بعد مضمون را انتخاب کن.'),grades())+quick()+libraryNav()+supplements+`<section class="block">${sectionHead(tr('Dein Fortschritt','پیشرفت تو'))}${subjectList(visible())}</section>${moreLinks()}`;
}
const choose=(arr,n)=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
let run=null;
const study={mode:'flip',limit:'all',dueOnly:false,quizLimit:'5'};
function setup(mode,id,first){
 const cs=visible().filter(c=>!id||id===c.id);
 const pool=mode==='cards'?cardSelection(id).available:bankFor(state.grade,id||'all');
 const available=study.dueOnly?pool.filter(due):pool;
 let items;
 if(mode==='test') items=LernovaPractice.build(id);
 else if(mode==='quiz') items=LernovaPractice.mixed(cs.flatMap(c=>c.keys),Number(study.quizLimit));
 else {
  const size=study.limit==='all'?available.length:Number(study.limit);
  items=first&&available.includes(first)?[first,...choose(available.filter(c=>c!==first),size-1)]:choose(available,size);
 }
 run={mode,id,items,index:0,correct:0,flip:false,hints:0,pick:-1,checked:false,reveal:false,wrong:[],solved:false,written:'',pool:pool.length,available:available.length};
 if(mode==='cards'&&study.mode==='match'){
  const unique=new Set();
  const pairs=choose(available.filter(c=>{
   const term=contentFor(c.front),definition=contentFor(c.back);
   if(c.type!=='term'||unique.has(term)||unique.has(definition))return false;
   unique.add(term);unique.add(definition);
   return true;
  }),5);
  run.tiles=choose(pairs.flatMap(c=>['front','back'].map(side=>({c,side}))),pairs.length*2);
  run.solvedIds=[];run.first=-1;run.second=-1;run.moves=0;
 }
}
function selectLimit(id,options,value,title){
 return `<label class="picker">${title}<select id="${id}" aria-label="${title}">
 ${options.map(n=>`<option value="${n}" ${String(n)===value?'selected':''}>${n==='all'?tr('Alle','همه'):num(n)}</option>`).join('')}</select>${icon('down',16)}</label>`;
}
function optionsBar(){
 if(run.mode==='cards')return cardPickers(run.id);
 if(run.mode==='test')return link('lesson/'+run.id,tr('Zur Lektion','بازگشت به درس'),'textlink');
 return `<div class="filters">${grades()}${inputs([['',tr('Alle Fächer','همهٔ مضمون‌ها')],...visible().map(c=>[c.id,courseName(c)])],run.id||'','','subject')}
 ${run.mode==='quiz'?selectLimit('quizLimit',[5,10,20],study.quizLimit,tr('Fragen','سؤال')):''}</div>`;
}
function cardControls(){
 return `<div class="card-options"><div class="seg">${[['flip',tr('Umdrehen','مرور')],['write',tr('Schreiben','نوشتن')],['match',tr('Zuordnen','جفت‌سازی')]].map(([m,title])=>button('mode',title,'mode',`data-mode="${m}" aria-pressed="${m===study.mode}"`)).join('')}</div>
 ${study.mode==='match'?'':selectLimit('cardLimit',[10,20,50,'all'],study.limit,tr('Karten','کارت'))}
 <label class="due"><input type="checkbox" id="dueOnly" ${study.dueOnly?'checked':''}>${tr('Nur fällige','فقط موعد مرور')}</label></div>`;
}
function pairExercise(){
 const finished=run.solvedIds.length===run.tiles.length/2;
 const both=run.second!==-1;
 if(run.tiles.length<4)return `<div class="empty">${tr('Zum Zuordnen brauchst du zwei Fachbegriffe. Wähle ein anderes Fach oder drehe Karten um.','برای جفت‌سازی دو اصطلاح لازم است. مضمون دیگری انتخاب کن یا کارت‌ها را مرور کن.')}</div>`;
 return `<section class="exercise"><h2>${finished?tr('Alle Paare gefunden!','همهٔ جفت‌ها پیدا شد!'):tr('Was gehört zusammen?','کدام دو مورد با هم جورند؟')}</h2>
 <p role="status">${both?tr('Noch kein Paar. Versuch es erneut.','این دو جفت نیستند. دوباره تلاش کن.'):tr('Paare','جفت‌ها')+' '+num(run.solvedIds.length)+' / '+num(run.tiles.length/2)} · ${tr('Versuche','تلاش‌ها')} ${num(run.moves)}</p>
 <div class="pairs">${run.tiles.map(({c,side},i)=>{
  const solved=run.solvedIds.includes(c.id),picked=[run.first,run.second].includes(i);
  return button('pair',esc(contentFor(c[side])),'pair'+(picked&&both?' miss':''),`data-i="${i}" aria-pressed="${picked}" dir="auto" ${solved?'disabled':''}`);
 }).join('')}</div>
 <div class="actions">${button('restart',tr('Neue Runde','دور جدید'),'secondary')}</div></section>`;
}
function pickPair(i){
 if(run.solvedIds.includes(run.tiles[i].c.id))return;
 if(run.second!==-1)run.first=run.second=-1;
 if(run.first===-1) run.first=i;
 else if(run.first===i)run.first=-1;
 else{
  run.moves++;
  if(run.tiles[i].c.id===run.tiles[run.first].c.id){
   run.solvedIds.push(run.tiles[i].c.id);
   if(run.solvedIds.length===run.tiles.length/2)practiceReward();
   run.first=-1;
  }else run.second=i;
 }
 root.querySelector('.exercise').outerHTML=pairExercise();
 root.querySelector('.pair[data-i="'+i+'"]:not(:disabled)')?.focus({preventScroll:true});
}
function round(){
 const mode=run.mode,flash=mode==='cards',count=run.items.length,item=run.items[run.index];
 const name=flash?tr('Karteikarten','فلش‌کارت‌ها'):mode==='test'?tr('Verständnis prüfen','تمرین درس'):tr('Kurzquiz','آزمون کوتاه');
 const archive=flash&&cardSelection(run.id).archive;
 const heading=head(archive?tr('Kartenarchiv','آرشیو فلش‌کارت‌ها'):name,flash?tally(run.pool,'Karten in deiner Auswahl','کارت در انتخاب تو'):mode==='test'?esc(title(run.id)):'',optionsBar())+(flash?bankLinks(archive)+cardControls():'');
 if(flash&&!count)return heading+`<p class="empty">${tr('Für jetzt bist du fertig. Deaktiviere „Nur fällige“, um alle Karten zu üben.','فعلاً کارتی برای مرور نمانده. گزینهٔ «فقط موعد مرور» را بردار تا همه را تمرین کنی.')}</p>`;
 if(flash&&study.mode==='match')return heading+pairExercise();
 const top=`<div class="round-top"><span>${flash?tr('Karte','کارت'):tr('Frage','سؤال')} ${num(run.index+1)} / ${num(count)}</span>${progress(run.index,count)}</div>`;
 if(!item)return heading+`<div class="exercise finish"><h2>${tr('Runde geschafft','دور تمام شد')}</h2><p>${num(run.correct)} / ${num(count)} ${flash?tr('gewusst','بلد بودی'):tr('beim ersten Versuch richtig','در تلاش اول درست بود')}</p><div class="actions">${run.wrong.length?button('mistakes',tr('Unsicheres wiederholen','مرور اشتباه‌ها'),'primary'):''}${button('restart',tr('Neue Runde','دور جدید'),'secondary')}</div></div>`;
 if(flash){
  const write=study.mode==='write';
  const face=`<small>${courseMarkup(byId(item.course))}</small><strong dir="auto">${esc(contentFor(run.flip?item.back:item.front))}</strong>`;
  const panel=write?`<div class="flip writing">${face}</div><label class="draft">${tr('Deine Antwort','پاسخ تو')}<textarea id="draft" dir="auto" rows="3" ${run.flip?'readonly':''}>${esc(run.written)}</textarea></label>`:
    `<button type="button" class="flip" data-act="flip">${face}<span>${tr('Zum Umdrehen tippen','برای برگرداندن کارت بزن')}</span></button>`;
  return heading+`<section class="exercise">${top}${panel}<div class="actions">${run.flip?button('again',tr('Noch üben','مرور دوباره'),'secondary')+button('known',tr('Gewusst','بلد بودم'),'primary'):button('flip',write?tr('Antwort vergleichen','مقایسهٔ پاسخ'):tr('Karte umdrehen','برگرداندن کارت'),'primary')}${link('lesson/'+item.lesson,icon('book',17)+tr('Zur Lektion','رفتن به درس'),'textlink')}</div></section>`;
 }
 return heading+`<section class="exercise">${top}${question()}</section>`;
}
const currentQuestion=()=>run.items[run.index][state.lang];
const practiceKinds={
 start:['Einstieg','شروع','Warm-up'],case:['Praxisfall','مثال عملی','Case study'],
 task:['Aufgabe','مسئله','Problem'],concept:['Fachwissen','مفاهیم','Concepts']
};
function question(){
 const item=run.items[run.index];
 const q=currentQuestion(),show=run.reveal||run.solved;
 const choice=q.options.map((o,i)=>button('pick',`<b>${String.fromCharCode(i+65)}</b><span dir="auto">${esc(o)}</span>`,'choice'+(show&&i===q.answer?' good':show&&run.pick===i?' incorrect':''),`data-i="${i}" aria-pressed="${run.pick===i}" ${show?'disabled':''}`)).join('');
 const kind=LernovaLocale.translate(state.lang,...practiceKinds[item.kind]);
 const context=run.mode==='quiz'?` · ${esc(title(item.lesson))}`:'';
 const note=q.notes?.[run.missed];
 const contrast=note?`<p dir="auto">${LernovaLocale.translate(state.lang,'Zum Vergleich','برای مقایسه','Compare')} · ${esc(note)}</p>`:'';
 return `<div class="question-kind">${kind}${context}</div><h2 dir="${state.lang==='fa'?'rtl':'ltr'}" lang="${state.lang}">${esc(q.q)}</h2><div class="answers">${choice}</div>
 ${show?`<div role="status" class="help"><strong>${run.solved?tr('Richtig!','درست است!'):tr('Lösung','پاسخ درست')} · ${esc(q.options[q.answer])}</strong><p dir="auto">${esc(q.feedback)}</p>${contrast}</div>`:
 (run.checked?`<p role="status" class="try">${tr('Noch nicht richtig. Versuche es erneut oder nutze einen Hinweis.','هنوز درست نیست. دوباره تلاش کن یا راهنمایی بگیر.')}</p>`:'')+q.hints.slice(0,run.hints).map((h,i)=>`<div class="help"><strong>${tr('Hinweis','راهنمایی')} ${num(i+1)}</strong><p dir="auto">${esc(h)}</p></div>`).join('')}
 <div class="actions">${show?button('next',run.index===run.items.length-1?tr('Ergebnis ansehen','دیدن نتیجه'):tr('Nächste Frage','سؤال بعدی'),'primary'):
 button('check',tr('Antwort prüfen','بررسی پاسخ'),'primary',run.pick===-1?'disabled':'')+(run.hints<2?button('hint',icon('light',18)+tr(run.hints?'Zweiter Hinweis':'Hinweis',run.hints?'راهنمایی دوم':'راهنمایی'),'secondary'):button('reveal',tr('Lösung anzeigen','نمایش پاسخ'),'secondary'))}</div>`;
}
function openPanel(type){
 const search=type==='search';
 modal.dataset.panel=type;
 const close=button('close',$('#return-bar svg').outerHTML+tr('Zurück','برگشت'),'back-button');
 modal.innerHTML=`<div class="panel-return">${close}</div><div class="section-head"><h2 id="modalTitle">${search?tr('Alle Klassen durchsuchen','جستجو در همهٔ صنف‌ها'):tr('Mein Lernraum','فضای یادگیری من')}</h2></div>${search?searchbox().replace('id="find"','id="findAll" autofocus')+`<div class="matches">${showResults('',true)}</div>`:accountPanel()}`;
 if(!modal.open)modal.showModal();
 if(search)$('#findAll').oninput=e=>modal.querySelector('.matches').innerHTML=showResults(e.target.value,true);
}
function refreshRound(){
 root.innerHTML=round();
 const notices=root.querySelectorAll('.help,.try');
 const notice=notices[notices.length-1];
 const target=notice||root.querySelector('.exercise');
 if(notice)notice.scrollIntoView({block:'nearest'});
 else if(target&&target.getBoundingClientRect().top<0)target.scrollIntoView({block:'start'});
}
function resetQuestion(){Object.assign(run,{flip:false,hints:0,pick:-1,checked:false,reveal:false,solved:false,tried:false,missed:-1});refreshRound()}
function practiceReward(){
 if(account.role==='guest')return;
 const selection=[run.mode,run.mode==='cards'?study.mode:'',state.grade,run.id||'all'].join('/');
 const coins=window.LumoNetwork?.reward(userStorage,'practice',selection);
 if(!coins)return;
 const note=$('#status');note.textContent='Lumo Network  +'+coins+' 🪙';
 clearTimeout(window.noteTimer);window.noteTimer=setTimeout(()=>note.textContent='',2600);
}
function record(correct){
 if(run.mode==='cards')rate(run.items[run.index],correct);
 run.written='';
 if(correct)run.correct++;else run.wrong.push(run.items[run.index]);
 run.index++;if(run.index===run.items.length&&run.correct>0)practiceReward();resetQuestion();
}
function render(scroll=false){
 if(!activeVisit)startNavigation();
 window.LernovaAP?.unmount();
 mergeActivity();
 const [page,...parts]=pathNow().split('/'),id=parts.join('/');
 if(modal.open)modal.close();
 if(['lesson','test'].includes(page)&&lessons[id]&&!currentKeys.has(id)){navigate('course/'+courseOf(id).id,true);return}
 if(['lesson','test'].includes(page)&&lessons[id]){state.grade=courseOf(id).grade;state.last[state.grade]=id;persist()}
 const first=page==='cards'?cardById.get(id):null;
 const scope=first?(first.id.startsWith('archive/')?'archive/':'')+first.course:id;
 const selected=page==='cards'?cardSelection(scope):null;
 if(selected&&validGrade(selected.grade)){state.grade=selected.grade;persist()}
 if(['course','quiz'].includes(page)&&byId(id)){state.grade=byId(id).grade;persist()}
 chrome(page);
 const exercise=['quiz','test','cards'].includes(page);
 if(!exercise)run=null;
 if(page==='lesson'&&lessons[id])root.innerHTML=lessonView(id);
 else if(page==='course'&&byId(id))root.innerHTML=course(byId(id));
 else if(page==='courses')root.innerHTML=library();
 else if(['lessons','decks','archive'].includes(page))root.innerHTML=collectionPage(page);
 else if(page==='practice')root.innerHTML=studyPage();
 else if(page==='ihk')root.innerHTML=examCenter();
 else if(page==='progress')root.innerHTML=progressPage();
 else if(page==='resources')root.innerHTML=resourcesPage();
 else if(page==='ap'){
  root.innerHTML='<div id="ap-root"></div>';
  window.LernovaAP.mount($('#ap-root'),{lang:state.lang});
 }
 else if(['saved','videos'].includes(page))root.innerHTML=listPage(page);
 else if(exercise&&(page!=='test'||lessons[id])){
   const field=page==='cards'?scope:page==='test'||byId(id)?id:'';
   if(!run||run.mode!==page||run.id!==field){
    if(first){study.mode='flip';study.dueOnly=false}
    setup(page,field,first);
   }
   refreshRound()
 }else root.innerHTML=home();
 document.title=(page==='ap'?tr('AP-Training','تمرین AP'):root.querySelector('h1')?.textContent||tr('Lernraum','فضای یادگیری'))+' · Lernova';
 if(['course','lesson'].includes(page)&&window.LessonStudio&&root.querySelectorAll)LessonStudio.mount(id);
 window.CatalogEditor?.mount(page,id);
 if($('#find')){
  const was=$('#matches').innerHTML;
  const directory=['lessons','decks','archive','videos'].includes(page);
  $('#find').oninput=e=>{
   const q=e.target.value.trim();
   $('#matches').innerHTML=!q?was:directory?collectionResults(page,q):showResults(q,true);
  };
 }
 if(scroll){window.scrollTo(0,0);root.focus({preventScroll:true})}
}
// Track only visits within this dashboard. A direct lesson link has no in-app predecessor.
const visits=new Map();
let activeVisit;
function ownVisit(){
 const entry=history.state?.lernovaVisit;
 return entry?.route===pathNow() && entry.variant===variant ? entry : null;
}
function setVisit(route,previous,push){
 const previousId=previous===activeVisit?.route?activeVisit.id:activeVisit?.previousId;
 activeVisit={id:crypto.randomUUID(),route,previous,previousId,variant};
 history[push?'pushState':'replaceState']({lernovaVisit:activeVisit},'', '#'+route);
}
function rememberVisit(){
 const search=modal.open?$('#findAll'):null;
 visits.set(activeVisit.id,{
  y:window.scrollY,grade:state.grade,run,study:{...study},
  filter:$('#find')?.value, panel:modal.open?modal.dataset.panel:null,
  query:search?.value,resultsY:modal.querySelector('.matches')?.scrollTop,
  expanded:[...root.querySelectorAll('details:not(.english-reading)')].map(d=>d.open),
  englishOpen:root.querySelector('.english-reading')?.open
 });
 if(visits.size>60)visits.delete(visits.keys().next().value);
}
function restoreVisit(){
 const snapshot=visits.get(activeVisit.id);
 if(snapshot){
  state.grade=snapshot.grade;
  save('grade-v2',state.grade);
  Object.assign(study,snapshot.study);
 }
 run=snapshot?.run||null;
 render(true);
 if(!snapshot)return;
 const restoreSearch=(input,value)=>{
  if(input&&value){input.value=value;input.dispatchEvent(new Event('input'))}
 };
 restoreSearch($('#find'),snapshot.filter);
 root.querySelectorAll('details:not(.english-reading)').forEach((d,i)=>d.open=!!snapshot.expanded[i]);
 const overview=root.querySelector('.english-reading');
 if(overview)overview.open=!!snapshot.englishOpen;
 window.scrollTo(0,snapshot.y);
 if(snapshot.panel==='profile')openPanel('profile');
 if(snapshot.query!==undefined){
  openPanel('search');
  restoreSearch($('#findAll'),snapshot.query);
  modal.querySelector('.matches').scrollTop=snapshot.resultsY||0;
 }
}
function navigate(route,replace=false){
 if(route===pathNow()){if(modal.open)modal.close();return}
 if(!replace)rememberVisit();
 if((route==='cards/all'||route==='cards/archive')&&!replace){
  study.limit='all';study.mode='flip';study.dueOnly=false;
 }
 setVisit(route,replace?activeVisit.previous:activeVisit.route,!replace);
 run=null;
 render(true);
}
function parentRoute(route){
 const [page,...parts]=route.split('/'),id=parts.join('/');
 if(page==='test'&&lessons[id])return 'lesson/'+id;
 if(page==='lesson'&&lessons[id])return 'course/'+courseOf(id).id;
 if(page==='course'||page==='lessons')return 'courses';
 if(page==='decks'||page==='archive')return 'practice';
 if(page==='cards'&&cardById.has(id))return id.startsWith('archive/')?'archive':'decks';
 if(page==='cards'&&id.startsWith('archive'))return 'archive';
 if(['cards','quiz'].includes(page))return byId(id)?'course/'+id:'practice';
 return 'home';
}
function backOne(){
 if(activeVisit.previous&&history.length>1){history.back();return}
 navigate(parentRoute(pathNow()),true);
}
function syncVisit(){
 const entry=ownVisit();
 if(entry&&entry.id===activeVisit.id)return;
 rememberVisit();
 if(entry)activeVisit=entry;
 else setVisit(pathNow(),activeVisit.route,false);
 restoreVisit();
}
function switchLanguage(code,fromPicker=true){
 if(!LernovaLocale.valid(code)||code===state.lang)return;
 if($('#studioForm')?.canLeave?.()===false)return;
 if(fromPicker){
  save('lang',code);
  if(stage.has('lang')){
   stage.delete('lang');
   const url=new URL(location.href);
   url.searchParams.delete('lang');
   history.replaceState(history.state,'',url);
  }
 }
 state.lang=code;
 // Keep the AP frame alive so that drafts, the timer and the current set survive.
 const frame=$('#ap-root iframe');
 if(frame){
  chrome('ap');
  document.title=tr('AP-Training','تمرین AP')+' · Lernova';
  window.LernovaAP.setLanguage(code);
 }else{
  rememberVisit();
  restoreVisit();
 }
 if(fromPicker)$('#displayLanguage').focus({preventScroll:true});
}
function startNavigation(){
 history.scrollRestoration='manual';
 activeVisit=ownVisit();
 if(!activeVisit)setVisit(pathNow(),null,false);
 window.addEventListener('popstate',syncVisit);
 window.addEventListener('hashchange',syncVisit);
 window.addEventListener('pageshow',e=>{
  if(e.persisted&&!stage.has('lang'))switchLanguage(read('lang','de'),false);
 });
}
function toggle(arr,id){if(arr.includes(id))arr.splice(arr.indexOf(id),1);else arr.push(id)}
document.addEventListener('input',e=>{if(e.target.id==='draft'&&run)run.written=e.target.value});
document.addEventListener('error',event=>{if(event.target?.dataset?.hd)fu10Fallback(event.target)},true);
window.addEventListener('resize',()=>{if(modal.open&&modal.dataset.panel==='fu-image')fu10Zoom(0)});
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()});
document.addEventListener('change',e=>{
 const el=e.target,page=pathNow().split('/')[0];

 if(['cardLimit','quizLimit','dueOnly'].includes(el.id)&&run){
  study[el.id==='cardLimit'?'limit':el.id]=el.id==='dueOnly'?el.checked:el.value;
  setup(run.mode,run.id);refreshRound();return;
 }
 if(page==='cards'&&run&&(el.id==='grade'||el.id==='subject')){
  selectCardScope(el.value||cardSelection(run.id).grade);
  return;
 }
 if(el.id==='grade'){
  state.grade=el.value;persist();run=null;
  if(page==='course'){
   if(activeVisit.previous==='courses'){
    visits.delete(activeVisit.previousId);
    backOne();
   }else navigate('courses',true);
   return
  }
  if((page==='cards'||page==='quiz')&&pathNow().includes('/')){navigate(page,true);return}
  render();
 }else if(el.id==='subject')navigate(page+(el.value?'/'+el.value:''),true);
});
function showLanguages(open,restore=false){
 const trigger=$('#displayLanguage'),panel=$('#languageChoices');
 if(!panel)return;
 panel.hidden=!open;
 trigger.setAttribute('aria-expanded',String(open));
 if(open)panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
 else if(restore)trigger.focus({preventScroll:true});
}
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.lang')&&$('#languageChoices:not([hidden])'))showLanguages(false);
});
document.addEventListener('keydown',e=>{
 if(!e.target.closest('.lang'))return;
 const panel=$('#languageChoices');
 if(e.key==='Escape'&&!panel.hidden){e.preventDefault();showLanguages(false,true);return}
 if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
 e.preventDefault();
 if(panel.hidden){showLanguages(true);return}
 const items=Array.from(panel.querySelectorAll('button'));
 const i=items.indexOf(e.target);
 const next=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
 items[next].focus({preventScroll:true});
});
document.addEventListener('click',e=>{
 if(e.target.closest('#displayLanguage')){showLanguages($('#languageChoices').hidden);return}
 const choice=e.target.closest('#languageChoices button');
 if(choice){
  showLanguages(false,true);
  switchLanguage(choice.dataset.language);
  return;
 }
 if($('#languageChoices:not([hidden])'))showLanguages(false);
 if(e.target.closest('#skip')){e.preventDefault();root.focus();return}
 if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)modal.close()}
 const anchor=e.target.closest('a[href^="#"]');
 if(anchor&&!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();
  const to=anchor.getAttribute('href').slice(1);
  if(pathNow().startsWith('test/')&&to===activeVisit.previous&&to.startsWith('lesson/'))backOne();
  else navigate(to);
  return;
 }
 const b=e.target.closest('button[data-act]');if(!b)return;
 const act=b.dataset.act;
 if(act==='fu-picture'){fu10Open(b.dataset.picture);return}
 if(act==='fu-source'){
  if(b.getAttribute('aria-pressed')!=='true')fu10Open(b.closest('.fu-viewer').dataset.key,b.dataset.version==='original');
  return;
 }
 if(act==='fu-zoom'){fu10Zoom(Number(b.dataset.step));return}
 if(act==='back'){backOne();return}
 if(act==='close')modal.close();
 if(act==='logout'){
  sessionStorage.removeItem(userStorage+'motivation');
  sessionStorage.removeItem('fisi-auth');
  location.replace('login.html');return;
 }
 if(act==='lumo')showLumo();
 if(act==='adventure')launchAdventure();
 if(act==='network')launchNetwork();
 if(act==='move')playMove(b.dataset.move);
 if(act==='profile'||act==='search')openPanel(act);
 if(act==='theme'){state.dark=!state.dark;save('theme',state.dark?'dark':'light');chrome(pathNow().split('/')[0]);if(pathNow()==='ap')render()}
 if(act==='size'){state.textSize=(state.textSize+1)%3;persist();document.documentElement.dataset.size=state.textSize;if(modal.open)openPanel('profile')}
 if(act==='save'||act==='done'){
   const id=pathNow().slice(7);toggle(act==='save'?state.saved:state.done,id);if(act==='done')recordActivity(id);
   persist();const active=act==='save'?state.saved.includes(id):state.done.includes(id);
   b.setAttribute('aria-pressed',String(active));if(act==='done')b.innerHTML=icon('yes',19)+tr(active?'Gelesen':'Als gelesen markieren',active?'خوانده شد':'خواندم');
   const note=$('#status');note.textContent=act==='save'?tr(active?'Lektion gemerkt':'Lesezeichen entfernt',active?'درس ذخیره شد':'نشان برداشته شد'):tr(active?'Als gelesen markiert':'Markierung entfernt',active?'درس خوانده شد':'علامت برداشته شد');
   if(act==='done'&&active&&account.role!=='guest'&&window.LumoNetwork.reward(userStorage,'lesson',id))note.textContent+=' · +3 🪙';
   clearTimeout(window.noteTimer);window.noteTimer=setTimeout(()=>note.textContent='',2100)
 }
 if(!run)return;
 if(act==='mode'){study.mode=b.dataset.mode;setup(run.mode,run.id);refreshRound();return}
 if(act==='pair'){pickPair(+b.dataset.i);return}
 if(act==='flip'){run.flip=!run.flip;refreshRound()}
 if(act==='known'||act==='again')record(act==='known');
 if(act==='pick'&&!run.solved&&!run.reveal){
  run.pick=+b.dataset.i;run.checked=false;
  root.querySelectorAll('.choice').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  root.querySelector('[data-act=check]').disabled=false;root.querySelector('.try')?.remove()
 }
 if(act==='check'&&run.pick>=0){run.checked=true;run.solved=run.pick===currentQuestion().answer;if(!run.solved){run.tried=true;run.missed=run.pick}refreshRound()}
 if(act==='hint'&&run.hints<2){run.hints++;refreshRound()}
 if(act==='reveal'&&run.hints===2){run.reveal=true;refreshRound()}
 if(act==='next'&&(run.solved||run.reveal))record(run.solved&&!run.tried);
 if(act==='restart'){setup(run.mode,run.id);refreshRound()}
 if(act==='mistakes'){run.items=run.wrong;run.wrong=[];run.index=run.correct=0;resetQuestion()}
});
document.addEventListener('toggle',async e=>{if(!e.target.matches?.('.lesson-transcript')||!e.target.open)return;const pre=e.target.querySelector('[data-transcript]');if(!pre||pre.dataset.loaded)return;try{const res=await fetch(pre.dataset.transcript);if(!res.ok)throw Error();pre.textContent=(await res.text()).replace(/\r/g,'').split(/\n\n+/).map(b=>b.split('\n').filter(l=>l.trim()&&!/^WEBVTT|^\d+$|-->/i.test(l)).join('\n')).join('\n\n');pre.dataset.loaded='1'}catch{pre.textContent=t('Transkript konnte nicht geladen werden.','رونوشت بارگذاری نشد.')}},true);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
window.addEventListener('pageshow',event=>{
 if(event.persisted && !sessionStorage.getItem('fisi-auth')) location.replace('login.html');
});
// auth.js handles redirects and restoring a saved Supabase session.
if (account.id || account.username || account.role || account.name) {
 window.LessonTrash.start().then(()=>{
  render();
  if(['lumo','network'].includes(stage.get('play'))&&pathNow()==='home'){
   const url=new URL(location.href);url.searchParams.delete('play');history.replaceState(history.state,'',url);
   if(stage.get('play')==='network')launchNetwork();else launchAdventure();
  }
 });
 if(window.LernovaSB?.getSession?.())window.LernovaSB.establish().then(rec=>{
  if(!rec)return;
  if(!rec.approved&&rec.role!=='admin'){window.LernovaSB.signOutLocal();location.replace('login.html');return}
  if(rec.id===account.id&&rec.role!==account.role){account.role=rec.role;render()}
 }).catch(()=>{});
}

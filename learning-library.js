'use strict';
// Catalog and study views share the same records, stable IDs and saved review dates.
function archiveBank(){
 return window.LernovaArchive.map(({de,def,lesson})=>{
  const c=courseOf(lesson);
  return {id:'archive/'+c.id+'/'+encodeURIComponent(de),lesson,grade:c.grade,course:c.id,
   type:'term',front:{de,en:ARCHIVE_LABELS[de][0],fa:ARCHIVE_LABELS[de][1]},back:{de:def.de,fa:def.fa,en:def.en}};
 });
}
function className(g){return tr('Klasse ','صنف ')+num(g)}
const SCHOOL11 = Object.freeze({
  "it-systeme": "IT-Systeme (FU-IT)",
  "it-technik": "IT-Technik (IT-Tec)",
  "fachpraxis": "Fachpraxis IT Plusprogramm (Fp-Plus)",
  "bgwp": "Betriebs- und Gesamtwirtschaftliche Prozesse (BGWP)",
  "aeup": "Anwendungsentwicklung und Programmierung (AEuP)",
  "pug": "Politik und Gesellschaft (PuG)"
});
function courseName(c){
 if(SCHOOL11[c.id])return SCHOOL11[c.id];
 const code=({'k10-aeup':'AEuP','k10-fuit':'FU-IT','k10-bgwp':'BGWP','k10-pug':'PuG'})[c.id];
 return (code?code+' · ':'')+label(c);
}
function courseMarkup(c){
 const name=esc(courseName(c));
 return SCHOOL11[c.id]?`<bdi lang="de" dir="ltr" class="school-name">${name}</bdi>`:name;
}
function tally(n,de,fa){return num(n)+' '+tr(de,fa)}
function classStats(g){
 const cs=courses.filter(c=>c.grade===g);
 return [tally(cs.filter(c=>c.id!=='ihk-methoden').length,'Fächer','مضمون'),tally(cs.reduce((n,c)=>n+c.keys.length,0),'Lektionen','درس'),tally(bankFor(g).length,'Karten','کارت')].join(' · ');
}
function libraryNav(page){
 const tabs=[
  ['lessons','book',tally(currentKeys.size,'Lektionen','درس')],
  ['decks','cards',tally(cards.length,'Karten','کارت')],
  ['videos','video',tally([...currentKeys].filter(k=>lessons[k].video).length,'Videos','ویدیو')]
 ];
 return '<div role="group" class="collection" aria-label="'+tr('Alle Klassen','همهٔ صنف‌ها')+'">'+
 tabs.map(([route,symbol,text])=>`<a href="#${route}" ${page===route?'aria-current="page"':''}>${icon(symbol,20)}<span>${text}</span></a>`).join('')+'</div>';
}
function bankLinks(archive){
 return '<div class="bank-links">'+link('decks',icon('cards',18)+tally(cards.length,'Karten durchsuchen','کارت در فهرست اصلی'),'textlink'+(!archive?' selected':''))+
 link('archive',icon('layers',18)+tr('Archiv','آرشیو')+' · '+num(archiveCards.length),'textlink'+(archive?' selected':''))+'</div>';
}
const normalized=s=>String(s).toLowerCase().normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\u200e\u200f·\-‐–_]+/g,'');
function courseKeywords(c){return [c.subject.de,c.subject.fa,courseName(c),c.id,...(shortcuts[c.id]||[])].join(' ')}
function lessonKeywords(id){
 const l=lessons[id];
 const chapter=l.course==='k10-fuit'?FU10.chapters.find(g=>g.keys.includes(id.split('/')[1])):null;
 return [title(id),l.de.title,l.fa.title,overviews.get(id)?.title,chapter?.de,chapter?.fa,courseKeywords(courseOf(id)),...(l.de.terms||[]).flat(),...(l.fa.terms||[]).flat()].join(' ');
}
function collectionResults(page,query=''){
 const archive=page==='archive',cardList=archive||page==='decks',videos=page==='videos';
 const bank=archive?archiveCards:cards;
 const needle=normalized(query);
 let html='';
 for(const grade of ['10','11','12']){
  let count=0,groups='';
  for(const c of coursesIn(grade)){
   const all=cardList?bank.filter(x=>x.course===c.id):c.keys.filter(id=>!videos||lessons[id].video);
   const items=!needle?all:all.filter(item=>normalized(cardList?
    [item.front.de,item.front.fa,item.front.en,title(item.lesson),courseKeywords(c),lessons[item.lesson].de.title,lessons[item.lesson].fa.title].join(' '):
    lessonKeywords(item)).includes(needle));
   if(!items.length)continue;
   count+=items.length;
   const route=cardList?'cards/'+(archive?'archive/':'')+c.id:'course/'+c.id;
   const list=items.map((item,i)=>cardList?
     link('cards/'+item.id,`<span>${num(i+1)}</span><bdi>${esc(contentFor(item.front))}</bdi>${icon('right',16)}`,'index-item'):
     link('lesson/'+item,`${icon(videos?'video':state.done.includes(item)?'yes':'book',17)}<bdi>${esc(title(item))}</bdi>${icon('right',16)}`,'index-item')).join('');
   groups+=`<details class="index-group" ${needle?'open':''}><summary>${subjectIcon(c)}<span>${courseMarkup(c)}</span><b>${num(items.length)}</b>${icon('down',18)}</summary>
    <div class="index-list">${link(route,(cardList?tr('Fach üben','تمرین مضمون'):tr('Zum Fach','مشاهدهٔ مضمون'))+icon('right',16),'textlink')}${list}</div></details>`;
  }
  if(count)html+=`<section class="index-class"><div class="section-head"><h2>${className(grade)}</h2><span>${num(count)} ${cardList?tr('Karten','کارت'):videos?tr('Videos','ویدیو'):tr('Lektionen','درس')}</span></div><div class="rows">${groups}</div></section>`;
 }
 return html||'<p class="empty">'+tr('Kein Treffer. Versuche ein anderes Stichwort.','نتیجه‌ای نبود. واژهٔ دیگری را امتحان کن.')+'</p>';
}
function collectionPage(page){
 const archive=page==='archive',cardList=archive||page==='decks',videos=page==='videos';
 const title=archive?tr('Kartenarchiv','آرشیو فلش‌کارت‌ها'):cardList?tr('Alle Karteikarten','همهٔ فلش‌کارت‌ها'):videos?tr('Lernvideos','ویدیوهای درسی'):tr('Alle Lektionen','همهٔ درس‌ها');
 const play=cardList?link(archive?'cards/archive':'cards/all',icon('play',16)+tr('Alle üben','تمرین همه'),'primary'):'';
 return head(title,videos?tr('Öffne eine Lektion und wähle „Lernvideo ansehen“.','در درس مورد نظر، «دیدن ویدیوی درس» را باز کن.'):tr('Alle Klassen nach Fach geordnet','همهٔ صنف‌ها به تفکیک مضمون'),play)+
  (cardList?bankLinks(archive):libraryNav(page))+
  searchbox(cardList?tr('Karte oder Fach suchen','جستجوی فلش‌کارت یا مضمون'):undefined)+
  '<div id="matches" class="catalog-list">'+collectionResults(page)+'</div>';
}
// Scope is either a course, all grades or a grade in the original glossary.
function cardSelection(id){
 const archive=id==='archive'||id.startsWith('archive/');
 const key=archive?id.split('/')[1]||'all':id;
 const course=byId(key);
 const grade=course?.grade||(key==='all'?'all':validGrade(key)?key:state.grade);
 const source=archive?archiveCards:cards;
 const available=source.filter(x=>(grade==='all'||x.grade===grade)&&(!course||course.id===x.course));
 return {archive,course,grade,available};
}
function cardPickers(id){
 const {archive,course,grade}=cardSelection(id);
 const source=archive?archiveCards:cards;
 const gradesInBank=['10','11','12'].filter(g=>source.some(x=>x.grade===g));
 const options=gradesInBank.flatMap(g=>grade==='all'||grade===g?coursesIn(g).filter(c=>source.some(x=>x.course===c.id)).map(c=>[c.id,(grade==='all'?className(g)+' · ':'')+courseName(c)]):[]);
 return '<div class="filters">'+inputs([['all',tr('Alle Klassen','همهٔ صنف‌ها')],...gradesInBank.map(g=>[g,className(g)])],grade,icon('grad',22),'grade')+
 inputs([['',tr('Alle Fächer','همهٔ مضمون‌ها')],...options],course?.id||'','','subject')+'</div>';
}
function selectCardScope(key){
 const {archive}=cardSelection(run.id);
 if(validGrade(key)){state.grade=key;persist()}
 const route=archive?'archive'+(key==='all'?'':'/'+key):validGrade(key)?'':key;
 run=null;
 if(pathNow()==='cards'+(route?'/'+route:''))render();
 else navigate('cards'+(route?'/'+route:''),true);
}

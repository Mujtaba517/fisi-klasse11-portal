// Run against the same deferred scripts and course records as the dashboard.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const ctx=require('./dashboard-fixture.cjs')({assert});
vm.runInContext(String.raw`
 assert.equal(study.limit,'all');
 assert.equal(cardById.size,1080);
 assert.equal(archiveCards.length,101);
 for(const [grade,subjects,n,m,a] of [['10',6,68,437,30],['11',7,63,398,71],['12',3,18,144,0]]){
  state.grade=grade;
  assert.equal(visible().length,subjects);
  assert.equal(visible().flatMap(c=>c.keys).length,n);
  assert.equal(cardSelection('').available.length,m);
  assert.equal(cardSelection('archive/'+grade).available.length,a);
  const dashboard=home();
  for(const c of visible()){
   assert.ok(dashboard.includes('#course/'+c.id),c.id);
   assert.ok(dashboard.includes(esc(courseName(c))));
   setup('cards',c.id);
   assert.equal(run.items.length,bankFor(grade,c.id).length);
   assert.ok(run.items.every(x=>x.course===c.id));
   if(a&&c.id!=='ihk-methoden'){
    setup('cards','archive/'+c.id);
    assert.ok(run.items.length&&run.items.every(x=>x.course===c.id&&x.grade===grade));
   }
  }
 }
 for(const language of ['de','fa']){
  state.lang=lang=language;
  for(const [page,list] of [['lessons',Object.keys(lessons)],['videos',Object.keys(lessons).filter(k=>lessons[k].video)],['decks',cards],['archive',archiveCards]]){
   const html=collectionPage(page);
   assert.equal(html.split('class="index-item"').length-1,list.length);
   for(const entry of list){
    const target=typeof entry==='string'?'lesson/'+entry:'cards/'+entry.id;
    assert.ok(html.includes('href="#'+target+'"'),target);
   }
   assert.doesNotMatch(html,/>undefined<|\[object Object\]|>NaN</);
  }
  for(const id of currentKeys){
   const html=lessonView(id);
   if(id==='it-systeme/subnet')assert.ok(html.includes('64–127'));
   if(!LernovaOSI.keys.includes(id)){
    for(const section of lessons[id][language].sections||[]){
     assert.ok(html.includes('<details open><summary>'+esc(section.title)));
     assert.ok(html.includes(esc(section.body)));
    }
   }
  }
  for(const card of cardById.values()){
   const scope=(card.id.startsWith('archive/')?'archive/':'')+card.course;
   assert.ok(lessons[card.lesson]&&courseOf(card.lesson).id===card.course);
   assert.ok(card.front[language]&&card.back[language]);
   setup('cards',scope,card);
   assert.equal(run.items[0].id,card.id);
   assert.ok(round().includes(esc(card.front[language])));
   run.flip=true;
   assert.ok(round().includes(esc(card.back[language])));
  }
 }
 assert.ok(collectionResults('lessons','FU IT').includes('#lesson/k10-fuit/osi'));
 for(const [locale,term] of Object.entries({de:'Präfix',fa:'پیشوند',en:'Prefix'})){state.lang=lang=locale;assert.ok(collectionResults('decks','Präfix').includes(term));} state.lang=lang='fa';
 assert.ok(collectionResults('lessons','پایگاه داده').includes('#lesson/aeup/er'));
 for(const [id,n] of [['all',979],['archive',101]]){
  study.limit='all';
  setup('cards',id);
  assert.equal(new Set(run.items.map(x=>x.id)).size,n);
  study.limit='10';
  setup('cards',id);
  assert.equal(run.items.length,10);
  const item=run.items[0];
  memory[item.id]={due:Date.now()+100000};
  study.dueOnly=true;
  setup('cards',id);
  assert.equal(run.available,n-1);
  study.dueOnly=false;
 }
`,ctx);
const materials=read('materials.html');
for(const id of ['ihk-methoden','k12-server','k12-security','k12-projekt']){
 assert.ok(materials.includes('index.html#course/'+id));
}
assert.doesNotMatch(materials,/grade12Empty/);
const login=read('login.html');
for(const view of ['studio','lessons','decks','archive','videos','flashcards','course/k10-fuit','lesson/k10-fuit/nic','test/it-technik/baud','quiz/bgwp','course/pug','unrecognized']){
 const location={pathname:'/index.html',hash:'#'+view};
 vm.runInNewContext(read('auth.js'),{window:{location},sessionStorage:{getItem(){}},localStorage:{getItem(){}}});
 const target=new URL(location.href,'https://example.test/');
 const fragment=login.slice(login.indexOf('const libraryView ='),login.indexOf('async function doLogin'));
 const result=vm.runInNewContext(fragment+'dashboard',{URLSearchParams,window:{location:target}});
 assert.equal(result,'index.html'+(view==='unrecognized'?'':'#'+view));
}
console.log('Verified the complete library, course filters, all 1080 card routes in both languages and sign-in destinations.');


// Run with node scripts/check-language.cjs. Exercise the real dashboard catalogue.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fixture=require('./dashboard-fixture.cjs');
const storage=new Map([['fisi-lang','en']]);
function open(search=''){
 return fixture({assert,location:{hash:'#home',search},
  localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}});
}
const ctx=open();
vm.runInContext(String.raw`
 assert.equal(state.lang,'en');
 const elements=new Map();
 document.querySelector=k=>{
  if(!elements.has(k))elements.set(k,{dataset:{}});
  return elements.get(k);
 };
 document.documentElement={dataset:{}};
 document.body={dataset:{}};
 for(const [code,dir,label,nav] of [
  ['de','ltr','Sprache wählen','Übersicht'],['fa','rtl','انتخاب زبان','خانه'],['en','ltr','Choose language','Home']
 ]){
  state.lang=code;
  chrome('home');
  assert.equal(document.documentElement.lang,code);
  assert.equal(document.documentElement.dir,dir);
  const bar=$('#bar').innerHTML;
  assert.ok(bar.includes(nav));
  const picker=LernovaLocale.languageMenu(code);
  assert.ok(bar.includes(picker));
  assert.ok(picker.includes('aria-label="'+label+'"'));
  assert.ok(picker.includes('data-language="'+code+'" aria-pressed="true"'));
  assert.equal((picker.match(/aria-pressed="true"/g)||[]).length,1);
  assert.equal((picker.match(/data-language=/g)||[]).length,3);
  assert.ok(picker.includes('aria-expanded="false"'));
  assert.ok(picker.includes(' hidden>'));
  for(const name of ['Deutsch','English','فارسی'])assert.ok(picker.includes('>'+name+'</bdi>'));
  const closed=picker.split('<div id="languageChoices"')[0];
  assert.match(closed,/icon globe/);
  assert.equal(closed.replace(/<[^>]+>/g,'').trim(),'');
 }
 assert.ok(home().includes('Start lesson'));
 assert.ok(home().includes('The OSI model'));
 assert.ok(accountPanel().includes('Sign out'));
 assert.ok(filterResults('network adapter',[...currentKeys]).includes('k10-fuit/nic'));
 function check(html){
  assert.doesNotMatch(html,/>undefined<|\[object Object\]|>NaN</);
 }
 for(const g of ['10','11','12']){
  state.grade=g;
  for(const html of [home(),focusHome(),library(),studyPage(),examCenter(),progressPage(),resourcesPage()])check(html);
  for(const c of visible()){
   assert.doesNotMatch(c.id,/englisch|english/);
   check(course(c));
   for(const id of c.keys){
    const overview=overviews.get(id);
    assert.ok(overview?.definition,id);
    const html=lessonView(id);
    check(html);
    assert.ok(html.includes(esc(overview.definition)),id);
    assert.ok(html.includes(esc(title(id))),id);
    setup('test',id);
    const q=currentQuestion();
    assert.ok(q.q&&q.options[q.answer]&&q.feedback,id);
    assert.ok(round().includes(esc(q.q)),id);
    assert.ok(!round().includes(esc(q.feedback)),id);
    run.reveal=true;
    assert.ok(round().includes(esc(q.feedback)),id);
   }
  }
 }
 for(const page of ['lessons','decks','archive','videos'])check(collectionPage(page));
 for(const item of cardById.values()){
  assert.ok(contentFor(item.front)&&contentFor(item.back));
  if(item.id.startsWith('archive/')||item.type==='concept')assert.ok(item.back.en);
 }
 for(const mode of ['flip','match','write']){
  study.mode=mode;setup('cards','');
  check(round());
  assert.ok(round().includes('cards in your selection'));
 }
 save('lang','fa');
`,ctx);
assert.equal(vm.runInContext('state.lang',open()),'fa');
assert.equal(vm.runInContext('state.lang',open('?lang=en')),'en');
storage.set('fisi-lang','invalid');
assert.equal(vm.runInContext('state.lang',open('?lang=other')),'de');
console.log('Validated the globe picker, language preferences, direction, English overviews, course search, cards and quizzes.');

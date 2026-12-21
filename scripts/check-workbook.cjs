const assert = require('node:assert/strict');
const vm = require('node:vm');
const ctx = require('./dashboard-fixture.cjs')({assert});
vm.runInContext(String.raw`{
 const ids = courses.filter(c => c.grade === '11').flatMap(c => c.keys);
 assert.equal(ids.length,63);
 assert.equal(ids.filter(id => lessons[id].de.worked).length,52);
 assert.equal(cards.filter(card=>card.grade==='11').length,398);
 for (const id of currentKeys) {
  const item = lessons[id];
  if (!ids.includes(id)) {
   if(!id.startsWith('k10-'))assert.ok(!item.de.worked,id);
   continue;
  }
  state.grade='11';
  for (const language of ['de','fa','en']) {
   state.lang=lang=language;
   const l=item[language],html=lessonView(id);
   assert.ok(l.definition && l.explanation && html.replaceAll('<bdi dir="ltr">','').replaceAll('</bdi>','').includes(esc(l.definition)),id);
   assert.doesNotMatch(html,/Full lesson in German|undefined|NaN|Admin1pa55|Ciscoenpa55|\[object Object\]/);
   if(l.worked){
    assert.equal(l.worked.steps.length,3,id);
    assert.ok(html.includes(esc(l.worked.title)));
    for(const step of l.worked.steps){
     assert.ok(step.body && html.includes(esc(step.body)),id);
     if(step.code)assert.ok(html.includes(esc(step.code)),id);
    }
   } else assert.ok(l.sections.length>=4,id);
   if(id==='it-systeme/osi')assert.equal(l.sections.length,7);
   assert.ok(html.includes('#test/'+id));
  }
 }
}`,ctx);
console.log('63 grade 11 lessons rendered in 3 languages, 52 worked cases, existing card count and practice routes verified.');

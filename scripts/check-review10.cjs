const assert=require('node:assert/strict');
const ctx=require('./dashboard-fixture.cjs')({assert});
require('node:vm').runInContext(`
state.grade='10';
for(const [i,language] of ['de','fa','en'].entries()){
 state.lang=lang=language;
 const covered=new Set();
 for(const u of schoolUnits10){
  const id=u.course+'/'+u.key, c=courseOf(id), l=lessons[id][language];
  assert.ok(course(c).includes('#lesson/'+id));
  const html=lessonView(id);
  assert.ok(html.includes('class="reader"') && html.includes('data-act="done"'));
  for(const key of ['definition','goal','example','mistake','summary'])assert.ok(l[key]&&html.includes(esc(l[key])),id+' '+key);
  assert.ok(LernovaPractice.size(id)>=12);
  assert.ok(cards.filter(card=>card.lesson===id).length>=4);
  for(const term of u.glossary)assert.ok(cards.some(card=>card.course===u.course&&card.front.de===term[0]));
  for(const k of u.ids){
   const row=reviewTopics10[u.course][k][i].split('|');
   for(const pos of [0,1,2,4])assert.ok(html.includes(esc(row[pos].trim())),id+' '+row[pos]);
   assert.ok(!covered.has(u.course+k));covered.add(u.course+k);
  }
 }
 assert.equal(covered.size,50);
 for(const [n,k] of ['pt','ip-praxis'].entries()){
  const html=lessonView('k10-fuit/'+k);
  assert.ok(html.includes(esc(reviewTopics10['k10-fuit'][n][i].split('|')[4])));
 }
}
`,ctx);
console.log('All 52 school topics verified in the standard reader in three languages.');

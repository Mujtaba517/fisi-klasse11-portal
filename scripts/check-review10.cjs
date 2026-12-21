const assert=require('node:assert/strict');
const ctx=require('./dashboard-fixture.cjs')({assert});
require('node:vm').runInContext(`
for(const langCode of ['de','fa','en']){
 state.lang=langCode;
 for(const c of courses){
  const block=schoolReview10(c.id,langCode);
  if(c.grade!=='10'){assert.equal(block,'');continue}
  assert.ok(block && course(c).includes(block));
  assert.doesNotMatch(block,/undefined|sharepoint|<script/);
  for(const row of reviewTopics10[c.id]){
   assert.equal(row.length,3);
   for(const line of row)assert.equal(line.split('|').filter(Boolean).length,5);
  }
 }
}
console.log(Object.values(reviewTopics10).flat().length,'topics verified');
`,ctx);

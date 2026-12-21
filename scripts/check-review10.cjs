const assert=require('node:assert/strict');
const ctx=require('./dashboard-fixture.cjs')({assert});
require('node:vm').runInContext(`
const names=new Set(Object.values(reviewTopics10).flat().map(x=>x[0].split('|')[0]));
for(const name of Object.keys(reviewSources10))assert.ok(names.has(name),name);
for(const langCode of ['de','fa','en']){
 state.lang=langCode;
 for(const c of courses){
  const block=schoolReview10(c.id,langCode);
  if(c.grade!=='10'){assert.equal(block,'');continue}
  assert.ok(block && course(c).includes(block));
  assert.doesNotMatch(block,/undefined|sharepoint|<script/);
  for(const row of reviewTopics10[c.id]){
   assert.equal(row.length,3);
   const fields=row[['de','fa','en'].indexOf(langCode)].split('|');
   for(const field of fields)assert.ok(block.includes(esc(field.trim())),field);
   assert.ok(block.includes('<details><summary>'+({de:'Hinweis',en:'Hint',fa:'راهنمایی'})[langCode]+'</summary>'));
   for(const line of row)assert.equal(line.split('|').filter(Boolean).length,5);
  }
 }
}
console.log(Object.values(reviewTopics10).flat().length,'topics verified');
`,ctx);

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const ctx = vm.createContext({});
for (const script of ['learning-catalog.js','learning-revised.js','learning-expanded.js','learning-osi.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,script),'utf8'),ctx);
}
const { osi, records } = vm.runInContext('({osi:LernovaOSI,records:REVISED})',ctx);
const original = osi.keys.map(k => records[k].de.terms.map(t => t[0]));
osi.install(records);
for (const [i,key] of osi.keys.entries()) {
  const item = records[key];
  assert.deepEqual(item.de.terms.map(t => t[0]), original[i]);
  for (const language of ['de','fa']) {
    const l = item[language];
    assert.equal(l.sections.map(x => x.n).join(','),'7,6,5,4,3,2,1');
    assert.ok(l.sections.every(x => x.name && x.question && x.body && x.example));
    assert.ok(l.options[l.answer] && l.feedback && l.hints.length === 2);
    const blocks = osi.blocks(l,language,key);
    assert.ok(blocks[0][1].includes(l.definition.replace('OSI','<bdi dir="ltr">OSI</bdi>')));
    const html = blocks.map(b => b[1]).join('');
    assert.equal((html.match(/class="osi-case"/g) || []).length,7);
    assert.equal(html.includes('class="osi-packet"'),i === 1);
    assert.ok(!/undefined|\[object Object\]/.test(html));
    assert.ok(!html.includes(l.feedback));
  }
  assert.equal(item.de.answer,item.fa.answer);
}
console.log('OSI lessons, examples, diagrams, card ordering and practice checked in both languages.');

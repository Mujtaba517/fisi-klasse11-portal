// Check the catalog that ships in index.html, including the older study tools.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const retired = ['englisch', 'k10-englisch'];
const hidden = /englisch|card(?:K10)?En\b|Materialsammlung \/ English/i;
const activity = {
  'englisch.html': {noten: {checked: true, updated: 9}},
  'k10-englisch.html': {mails: {checked: true, updated: 8}},
  'it-systeme.html': {osi: {checked: true, updated: 1}}
};
const store = new Map([
  ['fisi-activity', JSON.stringify(activity)],
  ['lernova-learning-guest-done', JSON.stringify(['englisch/noten', 'k10-englisch/mails', 'it-systeme/osi'])]
]);
const context = require('./dashboard-fixture.cjs')({
  localStorage: {getItem: k => store.get(k) ?? null, setItem: (k,v) => store.set(k,v)},
  sessionStorage: {getItem: () => null}, document: {addEventListener() {}},
  QUIZ_PARTS: {}, LernovaCat: {html: () => ''}, assert, hidden
});
context.window = context;
const run = (src, filename) => vm.runInContext(src, context, {filename});
const load = file => run(read(file), file);
run(String.raw`
  assert.equal(CATALOG.length,16);
  assert.equal(Object.keys(REVISED).length,139);
  assert.equal(cards.length,915);
  assert.equal(state.done.join(','),'it-systeme/osi');
  assert.doesNotMatch(JSON.stringify([CATALOG,REVISED,subjectInfo,cards]),hidden);
  for (const language of ['de','fa']) {
    lang = state.lang = language;
    for (const [g,n] of [['10',58],['11',63],['12',18]]) {
      state.grade = g;
      assert.equal(visible().flatMap(c => c.keys).length,n);
      const pages = [home(),library(),studyPage(),resourcesPage(),progressPage(),listPage('videos'),listPage('saved'),accountPanel()];
      for (const id of ['',...visible().map(c => c.id)]) {
        for (const mode of ['cards','quiz']) {
          setup(mode,id);
          assert.ok(run.items.length);
          assert.ok(run.items.every(x=>!id||x.course===id));
          pages.push(round());
        }
      }
      for(const html of pages){
        assert.doesNotMatch(html,hidden);
        assert.doesNotMatch(html,/>undefined<|\[object Object\]|>NaN</);
      }
    }
  }
`, 'catalog tests');

load('quiz-index.js');
for (const f of Object.values(context.QUIZ_FILES)) load(f);
for (const item of [context.QUIZ_SUBJECTS,context.QUIZ_COUNTS,context.QUIZ_FILES,context.QUIZ_PARTS]) {
  assert.doesNotMatch(JSON.stringify(item), hidden);
}
const questions = new Set(Object.values(context.QUIZ_PARTS).flat().map(x => x.id));
assert.equal(questions.size,150);
assert.match(read('flashcards.html'), /src="learning-archive.js"/);
const cards = context.LernovaArchive;
assert.equal(cards.length,101);
for (const file of fs.readdirSync(root).filter(f => f.endsWith('.html')).concat(['grades.js','guide.js','lesson.js','sw.js'])) {
  assert.doesNotMatch(read(file),hidden,file);
}
for (const id of retired) {
  for (const file of [id+'.html','quiz/'+id+'.js','lessons/'+id.replace('k10-','grade-10/')+'.js']) {
    assert.ok(!fs.existsSync(path.join(root,file)),file);
  }
}
const activityCode = read('script.js');
const legacy = vm.createContext({localStorage:context.localStorage});
vm.runInContext(activityCode.slice(activityCode.indexOf('var ACTIVITY_KEY'),activityCode.indexOf('function applySavedPreferences')), legacy);
assert.equal(legacy.latestActivity().page,'it-systeme.html');
assert.equal(Object.keys(legacy.readActivity()).length,1);
legacy.recordActivity('it-systeme.html','ip',{checked:true});
assert.ok(JSON.parse(store.get('fisi-activity'))['englisch.html'].noten.checked);
console.log('Catalog, both study modes, extra quizzes, navigation, cache list and saved progress verified.');

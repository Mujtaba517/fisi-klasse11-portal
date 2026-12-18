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
const context = vm.createContext({
  localStorage: {getItem: k => store.get(k) ?? null, setItem: (k,v) => store.set(k,v)},
  sessionStorage: {getItem: () => null}, document: {addEventListener() {}},
  QUIZ_PARTS: {}, LernovaCat: {html: () => ''}, assert, hidden
});
context.window = context;
const run = (src, filename) => vm.runInContext(src, context, {filename});
const load = file => run(read(file), file);
for (const [,file] of read('index.html').matchAll(/<script src="([^"?]+)/g)) {
  if (/^(lessons\/|learning-(?!app)|lumo-template)/.test(file)) load(file);
}
run(read('learning-app-v3.js').split("$('#langBtn').onclick=")[0], 'dashboard');
run(String.raw`
  assert.equal(CATALOG.length,16);
  assert.equal(Object.keys(REVISED).length,102);
  assert.equal(CARD_BANK.length,665);
  assert.equal(done.join(','),'it-systeme/osi');
  assert.doesNotMatch(JSON.stringify([CATALOG,REVISED,subjectInfo,CARD_BANK]),hidden);
  for (const language of ['de','fa']) {
    lang = language;
    for (const [g,n] of [['10',30],['11',54],['12',18]]) {
      grade = cardGrade = quizGrade = g;
      assert.equal(courses().flatMap(c => c.order).length,n);
      for (const id of ['all',...courses().map(c => c.id)]) {
        cardSubject = quizSubject = id;
        resetStudy();
        resetQuiz();
        assert.ok(studyDeck.length && quizDeck.length);
        for (const view of [catalog(),flashcards(),quizPage(),resourcesPage(),progressPage()]) {
          assert.doesNotMatch(view,hidden);
        }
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
const cards = JSON.parse(read('flashcards.html').match(/const cards = (\[.*\]);/)[1]);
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
run(activityCode.slice(activityCode.indexOf('var ACTIVITY_KEY'),activityCode.indexOf('function applySavedPreferences')), 'activity');
assert.equal(context.latestActivity().page,'it-systeme.html');
assert.equal(Object.keys(context.readActivity()).length,1);
context.recordActivity('it-systeme.html','ip',{checked:true});
assert.ok(JSON.parse(store.get('fisi-activity'))['englisch.html'].noten.checked);
console.log('Catalog, both study modes, extra quizzes, navigation, cache list and saved progress verified.');

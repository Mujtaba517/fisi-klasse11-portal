'use strict';
// A lesson round shares the same assessment items with the short subject quiz.
// Build both languages at once so switching language preserves the selected option.
const LernovaPractice = (() => {
 const shuffle = values => choose(values, values.length);
 const size = id => {
  const data = LESSON_PRACTICE[id];
  return data ? 1 + Object.keys(data.cases).length * 2 + data.tasks.length : 1;
 };
 function build(id) {
  const lesson = lessons[id], data = LESSON_PRACTICE[id];
  function item(kind, key, buildText) {
   const de = buildText('de'), fa = buildText('fa');
   const order = shuffle(de.options.map((_, i) => i));
   const arrange = q => ({
    ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer),
    notes: q.notes && order.map(i => q.notes[i])
   });
   return {id: id+'/'+kind+'/'+key, lesson:id, course:lesson.course, kind, de:arrange(de), fa:arrange(fa)};
  }
  const first = item('start', 0, lang => {
   const q = lesson[lang], persian = lang === 'fa';
   const answer = lesson.answer ?? q.answer, options = q.options || lesson.de.options;
   let hints = q.hints;
   if (id === 'it-systeme/subnet') hints = persian
    ? ['در پیشوند /26 چند بیت برای میزبان باقی می‌ماند؟ با آن تعداد آدرس‌های هر بلوک را حساب کن.','بلوکی را پیدا کن که ۷۷ در آن است. آخرین آدرس پیش از بلوک بعدی، آدرس پخش است.']
    : ['Wie viele Hostbits bleiben bei /26? Berechne damit die Anzahl der Adressen pro Block.','Finde den Block, in dem die 77 liegt. Die letzte Adresse vor dem nächsten Block ist der Broadcast.'];
   if (id === 'it-technik/baud') hints = persian
    ? ['دو عدد ابتدا و انتهای 8N1 تعداد بیت‌های داده و توقف را نشان می‌دهند.','به تفاوت 8E1 و 8N1 فکر کن. حرف وسط برای بررسی خطا چه نقشی دارد؟']
    : ['Die Zahlen geben Datenbits und Stoppbits an. Welche Angabe fehlt noch?','Vergleiche 8E1 mit 8N1. Der Buchstabe betrifft die Fehlererkennung.'];
   return {q:q.q, options, answer, feedback:q.feedback, hints:hints || [
    persian ? 'به شرط اصلی سؤال دقت کن. کدام گزینه آن را برآورده می‌کند؟' : 'Suche die entscheidende Bedingung in der Frage. Welche Antwort erfüllt sie?',
    exclude(options.find((_, i) => i !== answer), persian)
   ]};
  });
  if (!data) return [first];

  const terms = shuffle(Object.keys(data.cases));
  const glossary = {};
  for (const lang of ['de','fa']) {
   const entries = new Map(lesson[lang].terms || []);
   for (const [key, pair] of Object.entries({...data.extra, ...data.definitions})) {
    entries.set(key, pair[lang === 'fa' ? 1 : 0]);
   }
   if (id.endsWith('/osi')) {
    // Layer number and English name in the reader would give away the answer.
    for (const [key, text] of entries) entries.set(key, text.replace(/^\d+\s*·[^·]+·\s*/, ''));
   }
   glossary[lang] = entries;
  }
  function termItem(term, example) {
   const keys = [term, ...choose(terms.filter(k => k !== term), 3)];
   const scene = data.cases[term];
   return item(example ? 'case' : 'concept', term, lang => {
    const fa = lang === 'fa', definitions = keys.map(k => glossary[lang].get(k));
    const notes = keys.map((k,i) => k+' · '+definitions[i]);
    const compare = i => (fa ? 'برای مقایسه، ' : 'Zum Vergleich: ')+notes[i];
    if (example) return {
     q: scene.endsWith('?') ? scene : scene+' Welche Antwort passt?', promptLang:'de',
     options:keys, answer:0, hints:[compare(1),compare(2)], feedback:definitions[0], notes
    };
    return {
     q:fa ? `کدام توضیح برای «${term}» درست است؟` : `Welche Beschreibung passt zu „${term}“?`,
     options:definitions, answer:0, notes,
     hints:[(fa ? 'به این مثال فکر کن. ' : 'Denk an diesen Fall: ')+scene,compare(1)],
     feedback:scene.endsWith('?') ? scene+' → '+term : term+' · '+scene
    };
   });
  }
  const tasks = shuffle(data.tasks.map(({prompt, choices, hint, explain}, i) =>
   item('task', i, lang => ({
    q:prompt, promptLang:'de', options:choices, answer:0, feedback:explain,
    hints:[hint, exclude(choices[choices.length-1], lang==='fa')]
   }))
  ));
  // Space the application of each term several questions away from its definition.
  const pairs = terms.flatMap((term,i) => [
   termItem(term, true), termItem(terms[(i+Math.ceil(terms.length/2))%terms.length], false)
  ]);
  tasks.forEach((task,i) => pairs.splice(Math.floor((i+1)*2*terms.length/(tasks.length+1))+i,0,task));
  return [first, ...pairs];
 }
 function exclude(option, fa) {
  return fa ? `می‌توانی گزینهٔ «${option}» را کنار بگذاری. گزینه‌های باقی‌مانده را مقایسه کن.`
   : `„${option}“ kannst du ausschließen. Vergleiche die übrigen Möglichkeiten.`;
 }
 function mixed(ids, limit) {
  const result = [], decks = new Map();
  let active = shuffle(ids);
  while (active.length && result.length < limit) {
   for (const id of active) {
    if (!decks.has(id)) decks.set(id, shuffle(build(id)));
    result.push(decks.get(id).pop());
    if (result.length === limit) return result;
   }
   active = shuffle(active.filter(id => decks.get(id).length));
  }
  return result;
 }
 return {size, build, mixed};
})();

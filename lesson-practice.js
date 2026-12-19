'use strict';
// A lesson round shares the same assessment items with the short subject quiz.
// Build all three languages at once so switching language preserves the selected option.
const LernovaPractice = (() => {
 const langs=['de','fa','en'];
 function updatePersian(lessons) {
  lessons['k10-bgwp/marktformen'].fa.options=['رقابت بین عرضه‌کنندگان بسیار (Polypol)','انحصار چندجانبه (Oligopol)','انحصار کامل (Monopol)'];
  lessons['k10-bgwp/vollmacht'].fa.options[0]='اختیار نمایندگی گستردهٔ تجاری (Prokura)';
  lessons['k10-fuit/verkabelung'].fa.options=['سطح اول، بین ساختمان‌ها (Primär)','سطح دوم، بین طبقات (Sekundär)','سطح سوم، درون طبقه (Tertiär)'];
  lessons['k10-pug/vertrag'].fa.options[1]='به شکل متنی (Textform)';
  lessons['k10-pug/jugend'].fa.q='برای کارگر زیر ۱۸ سال که بیش از شش ساعت کار می‌کند، حداقل زمان استراحت چقدر است؟';
  lessons['it-technik/baud'].fa.options[0]='بدون بیت توازن (Parity)';
  lessons['it-technik/baud'].fa.feedback='در 8N1 هشت بیت داده و یک بیت توقف داریم و بیت توازن ارسال نمی‌شود.';
  const mqtt=lessons['it-technik/mqtt'].fa;
  Object.assign(mqtt,{
   q:'کدام عبارت دربارهٔ QoS 1 در MQTT درست است؟',
   options:['ممکن است همان پیام بیش از یک بار برسد','هر عملگر حتماً فقط یک بار فرمان را اجرا می‌کند','پیام‌ها خودکار رمزگذاری می‌شوند'],
   feedback:'در QoS 1 پیام دست‌کم یک بار تحویل داده می‌شود. اگر تأیید دریافت به فرستنده نرسد، ممکن است پیام دوباره ارسال شود.',
   hints:['به تفاوت «حداقل یک بار» و «دقیقاً یک بار» فکر کن.','اگر پیام برسد ولی تأیید دریافت گم شود، فرستنده چه خواهد کرد؟']
  });
  const definitions={
   Broker:'واسطه‌ای که پیام را می‌گیرد و به مشترکان موضوع مربوط می‌رساند.',
   Publisher:'دستگاهی یا برنامه‌ای که پیامی را در یک موضوع منتشر می‌کند.',
   Subscriber:'دستگاهی یا برنامه‌ای که برای دریافت پیام‌های یک یا چند موضوع ثبت‌نام می‌کند.',
   Topic:'نام یا مسیری که پیام بر اساس آن به گیرندگان می‌رسد.',
   QoS:'سطح تضمین تحویل پیام بین فرستنده و گیرنده در پروتکل MQTT.',
   Retained:'آخرین پیامی که کارگزار برای یک موضوع نگه می‌دارد تا به مشترک جدید بدهد.'
  };
  mqtt.terms=mqtt.terms.map(([key])=>[key,definitions[key]]);
 }
 const shuffle = values => choose(values, values.length);
 const size = id => {
  const data = LESSON_PRACTICE[id];
  return data ? 1 + Object.keys(data.cases).length * 2 + data.tasks.length : 1;
 };
 function build(id) {
  const lesson = lessons[id], data = LESSON_PRACTICE[id];
  function item(kind, key, buildText) {
   const [de,fa,en] = langs.map(buildText);
   const order = shuffle(de.options.map((_, i) => i));
   const arrange = q => ({
    ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer),
    notes: q.notes && order.map(i => q.notes[i])
   });
   return {id: id+'/'+kind+'/'+key, lesson:id, course:lesson.course, kind, de:arrange(de), fa:arrange(fa), en:arrange(en)};
  }
  const first = item('start', 0, lang => {
   if(lang==='en'){
    const [q,options,feedback]=LESSON_LOCALES[id].start;
    const answer=lesson.answer ?? lesson.de.answer;
    const hints={
     'it-systeme/subnet':['How many host bits remain with /26? Find the block size.','Find the block containing 77. The last address before the next block is the broadcast.'],
     'it-technik/baud':['The two numbers give the data and stop bits. What is missing?','Compare 8E1 with 8N1. The letter concerns error detection.'],
     'it-technik/mqtt':['Compare “at least once” with “exactly once”.','What might the sender do if the message arrives but the acknowledgement is lost?']
    }[id] || ['Which condition in the question must the correct option satisfy?',exclude(options.find((_,i)=>i!==answer),lang)];
    return {q,options,feedback,answer,hints};
   }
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
    exclude(options.find((_, i) => i !== answer), lang)
   ]};
  });
  if (!data) return [first];

  const terms = shuffle(Object.keys(data.cases));
  const locale=LESSON_LOCALES[id];
  const glossary = {en:new Map(terms.map(k=>[k,locale.terms[k][2]]))};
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
   return item(example ? 'case' : 'concept', term, lang => {
    const fa=lang==='fa',en=lang==='en';
    const labels=keys.map(k=>en?locale.terms[k][0]:fa?locale.terms[k][1]:k);
    const scene=en?locale.terms[term][3]:fa?locale.terms[term][4]:data.cases[term];
    const definitions=keys.map(k=>glossary[lang].get(k));
    const notes=labels.map((label,i)=>label+' · '+definitions[i]);
    const compare=i=>(fa?'برای مقایسه، ':en?'Compare: ':'Zum Vergleich: ')+notes[i];
    const asks=/[?؟]$/.test(scene);
    if(example) return {
     q:asks?scene:scene+(fa?' کدام گزینه مناسب است؟':en?' Which answer fits?':' Welche Antwort passt?'),
     options:labels,answer:0,hints:[compare(1),compare(2)],feedback:definitions[0],notes
    };
    return {
     q:fa?`کدام توضیح برای «${labels[0]}» درست است؟`:en?`Which description matches “${labels[0]}”?`:`Welche Beschreibung passt zu „${term}“?`,
     options:definitions,answer:0,notes,
     hints:[(fa?'به این مثال فکر کن. ':en?'Consider this example. ':'Denk an diesen Fall: ')+scene,compare(1)],
     feedback:asks?scene+' → '+labels[0]:labels[0]+' · '+scene
    };
   });
  }
  const tasks = shuffle(data.tasks.map(({prompt, choices, hint, explain}, i) =>
   item('task', i, lang => {
    const [q,options,tip,feedback]=lang==='de'?[prompt,choices,hint,explain]:locale.tasks[i][lang==='en'?0:1];
    return {q,options,answer:0,feedback,hints:[tip,exclude(options.at(-1),lang)]};
   })
  ));
  // Space the application of each term several questions away from its definition.
  const pairs = terms.flatMap((term,i) => [
   termItem(term, true), termItem(terms[(i+Math.ceil(terms.length/2))%terms.length], false)
  ]);
  tasks.forEach((task,i) => pairs.splice(Math.floor((i+1)*2*terms.length/(tasks.length+1))+i,0,task));
  return [first, ...pairs];
 }
 function exclude(option, lang) {
  if(lang==='en')return `You can rule out “${option}”. Compare the remaining options.`;
  return lang==='fa' ? `می‌توانی گزینهٔ «${option}» را کنار بگذاری. گزینه‌های باقی‌مانده را مقایسه کن.`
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
 return {size, build, mixed, updatePersian};
})();

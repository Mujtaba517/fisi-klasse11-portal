// Run with node scripts/check-practice.cjs against the production dashboard bundle.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const ctx=require('./dashboard-fixture.cjs')({assert});
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
vm.runInContext(String.raw`
 const expected=[
  'IT-Systeme (FU-IT)','IT-Technik (IT-Tec)','Fachpraxis IT Plusprogramm (Fp-Plus)',
  'Betriebs- und Gesamtwirtschaftliche Prozesse (BGWP)',
  'Anwendungsentwicklung und Programmierung (AEuP)','Politik und Gesellschaft (PuG)'
 ];
 state.grade='11';
 for (const language of ['de','fa','en']) {
  state.lang=lang=language;
  assert.deepEqual(visible().filter(c=>c.id!=='ihk-methoden').map(courseName),expected);
  const html=library();
  const split=html.indexOf('class="block supplement"');
  assert.ok(split>0 && html.indexOf('#course/ihk-methoden')>split);
  assert.ok(expected.every((name,i)=>html.indexOf(name)>=(i?html.indexOf(expected[i-1])+1:0)));
 }
 assert.deepEqual(Object.keys(LESSON_PRACTICE).sort(),[...currentKeys].sort());
 assert.deepEqual(Object.keys(LESSON_LOCALES).sort(),[...currentKeys].sort());
 for(const card of [...cards,...archiveCards]){
  for(const side of ['front','back'])for(const locale of ['de','fa','en']){
   const text=card[side][locale];
   assert.ok(text && !text.includes('undefined'),card.id+' '+side+' '+locale);
  }
 }
 const sizes=[];
 for(const id of currentKeys){
  const lesson=lessons[id], data=LESSON_PRACTICE[id], locale=LESSON_LOCALES[id];
  assert.deepEqual(Object.keys(locale.terms).sort(),Object.keys(data.cases).sort());
  assert.equal(locale.tasks.length,data.tasks.length);
  state.grade=lesson.course.startsWith('k10-')?'10':courseOf(id).grade;
  setup('test',id);
  const n=run.items.length;sizes.push(n);
  assert.ok(n>=12,id);
  assert.equal(n,LernovaPractice.size(id));
  assert.equal(n,1+Object.keys(data.cases).length*2+data.tasks.length);
  assert.equal(new Set(run.items.map(i=>i.id)).size,n,id);
  assert.equal(new Set(run.items.map(i=>i.de.q)).size,n,id);
  assert.equal(new Set(run.items.map(i=>i.fa.q)).size,n,id);
  assert.ok(run.items.every(i=>i.lesson===id && i.course===lesson.course));
  assert.equal(run.items[0].de.q,lesson.de.q);
  for(const language of ['de','fa','en']){
   state.lang=lang=language;
   assert.equal(new Set(run.items.map(i=>i[language].q)).size,n,id+' '+language);
   assert.ok(lessonView(id).includes('#test/'+id));
   for(const [index,item] of run.items.entries()){
    run.index=index;run.hints=0;run.reveal=false;
    const q=currentQuestion();
    assert.equal(q,item[language]);
    assert.equal(q.answer,item.de.answer,item.id);
    assert.match(item.fa.q,/[آ-ی]/,item.id);
    assert.notEqual(item.en.q,item.de.q,item.id);
    if(language!=='de')assert.doesNotMatch([q.q,...q.options,...q.hints,q.feedback].join(' '),/\b(der|die|den|Gerät|ist|bei|das|zu|mit|eine|oder|wird|einer|einen|wie|dem|und|sind|keine|ein)\b/i,item.id);
    assert.ok(q.q && q.feedback && q.hints.length===2 && q.hints.every(Boolean),item.id);
    assert.ok(q.options.length>=3&&q.options.length<=4&&q.options.every(Boolean),item.id);
    assert.equal(new Set(q.options).size,q.options.length,item.id);
    const correct=q.options[q.answer];
    assert.ok(correct,item.id);
    const key=item.id.split('/').slice(3).join('/');
    const row=locale.terms[key], en=language==='en', fa=language==='fa';
    const name=row && (en?row[0]:fa?row[1]:key);
    if(item.kind==='start'){
     const original=en?locale.start[1]:lesson[language].options;
     assert.equal(correct,original[lesson.de.answer]);
    }else if(item.kind==='task'){
     const task=data.tasks[key], translated=locale.tasks[key][en?0:1];
     assert.equal(correct,language==='de'?task.choices[0]:translated[1][0]);
     assert.equal(q.q,language==='de'?task.prompt:translated[0]);
    }else if(item.kind==='case'){
     assert.equal(correct,name);
     assert.ok(q.q.startsWith(en?row[3]:fa?row[4]:data.cases[key]));
    }else{
     assert.equal(q.notes[q.answer],name+' · '+correct);
    }
    const before=question();
    assert.ok(before.includes('lang="'+language+'"') && before.includes(esc(q.q)));
    assert.doesNotMatch(before,/data-act="reveal"|class="choice good"|class="help"|>undefined<|NaN/);
    run.hints=1;
    assert.ok(!question().includes('data-act="reveal"'));
    run.hints=2;
    assert.ok(question().includes('data-act="reveal"'));
    run.reveal=true;
    const after=question();
    assert.ok(after.includes(esc(q.feedback)) && after.includes('data-act="next"'));
    assert.equal(after.split('class="choice good"').length-1,1);
   }
  }
 }
 assert.equal(LernovaPractice.size('it-technik/baud'),18);
 const mqtt=LernovaPractice.build('it-technik/mqtt');
 assert.equal(mqtt.length,15);
 const sensor=mqtt.find(item=>item.id.endsWith('/case/Publisher'));
 assert.match(sensor.fa.q,/حسگر/);
 assert.equal(sensor.fa.options[sensor.de.answer],'منتشرکننده (Publisher)');
 assert.equal(sensor.en.options[sensor.de.answer],'Publisher');
 for(const grade of ['10','11','12']){
  state.grade=grade;
  for(const courseId of ['',...visible().map(c=>c.id)]){
   for(const n of [5,10,20]){
    study.quizLimit=String(n);setup('quiz',courseId);
    assert.equal(run.items.length,n);
    assert.equal(new Set(run.items.map(i=>i.id)).size,n);
    assert.ok(run.items.every(i=>courseOf(i.lesson).grade===grade && (!courseId||i.course===courseId)));
    const topics=visible().filter(c=>!courseId||c.id===courseId).flatMap(c=>c.keys);
    assert.equal(new Set(run.items.map(i=>i.lesson)).size,Math.min(topics.length,n));
   }
  }
 }
 console.log(sizes.length+' lessons / '+sizes.reduce((a,b)=>a+b,0)+' items / '+Math.min(...sizes)+'–'+Math.max(...sizes)+' per lesson');
`,ctx);

// Old bookmarks must lead to the very same question sets.
const legacy={};
legacy.window=legacy;
vm.createContext(legacy);
const keys=new Set(vm.runInContext('[...currentKeys]',ctx));
for(const file of ['it-systeme','it-technik','aeup','fachpraxis','bgwp','pug','grade-10/aeup','grade-10/fuit','grade-10/ittechnik','grade-10/bgwp','grade-10/pug','grade-10/projekt']){
 vm.runInContext(read('lessons/'+file+'.js'),legacy);
 if(file==='fachpraxis')vm.runInContext(read('lessons/fachpraxis-ios.js'),legacy);
 for(const [page,pack] of Object.entries(legacy.LESSON_PACKS)){
  const id=page.slice(0,-5);
  for(const topic of pack.order)assert.ok(keys.has(id+'/'+topic),id+'/'+topic);
 }
}


// Check the supplementary quiz separately, including ordered and free-text tasks.
const quiz={QUIZ_PARTS:{}};
vm.createContext(quiz);
for(const file of fs.readdirSync(path.join(__dirname,'..','quiz')).filter(file=>file.endsWith('.js'))){
 vm.runInContext(read('quiz/'+file),quiz);
}
const extra=Object.values(quiz.QUIZ_PARTS).flat();
assert.equal(new Set(extra.map(q=>q.id)).size,150);
for(const q of extra){
 for(const lang of ['fa','en','de']){
  for(const field of ['q','explain','worked','guidance']){
   if(field==='worked'||field==='guidance')if(!q[field])continue;
   assert.ok(q[field][lang]?.trim(),q.id);
  }
  if(q.type==='short')continue;
  const keys=q.choices[lang].map(c=>c.key).sort();
  assert.ok(q.choices[lang].every(c=>c.text.trim()),q.id);
  assert.deepEqual(keys,q.choices.de.map(c=>c.key).sort());
  assert.ok(q.answer.every(key=>keys.includes(key)),q.id);
 }
}
console.log(new Set(extra.map(q=>q.id)).size+' additional quizzes in de/fa/en');

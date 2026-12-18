// node scripts/check-fuit10.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const ctx=require('./dashboard-fixture.cjs')({assert});
const result=vm.runInContext(`(()=>{
 const id='k10-fuit',c=byId(id),keys=c.keys;
 assert.equal(FU10.chapters.length,11);
 assert.equal(FU10.chapters.filter(g=>g.extra).length,4);
 assert.equal(new Set(keys).size,33);
 assert.equal(bankFor('10',id).length,221);
 for(const [k,n] of Object.entries({geraete:7,netzarten:7,osi:9,kopplung:6,verkabelung:6})){
  for(let i=0;i<n;i++)assert.equal(cardById.get(id+'/'+k+'/'+i)?.lesson,id+'/'+k);
 }
 const valid=x=>assert.ok(typeof x==='string'&&x.trim().length);
 const used=new Set();
 for(const language of ['de','fa']){
  state.grade='10';state.lang=lang=language;
  const html=course(c);
  assert.equal(html.split('class="fu-group"').length-1,11);
  for(const key of keys){
   const record=lessons[key],l=record[lang],k=key.split('/')[1];
   assert.ok(html.includes('#lesson/'+key+'"'),key);
   const reader=lessonView(key);
   assert.doesNotMatch(reader,/undefined|NaN|sharepoint[.]com|graph[.]microsoft|data:image/);
   assert.ok(reader.includes('#test/'+key+'"'));
   assert.ok(reader.includes('#course/k10-fuit'));
   if(k==='nic')assert.ok(reader.includes('/nic.png')&&reader.includes('/nic2.png'));
   for(const a of reader.matchAll(/data-picture="([^"]+)"/g)){
    const pic=FU10.images[a[1]];valid(pic[lang]);assert.ok(reader.includes(pic.src));used.add(pic.src);
   }
   if(!l.cardPrompt)continue;
   for(const x of [l.title,l.goal,l.definition,l.explanation,l.example,l.mistake,l.summary,l.q,l.feedback,l.cardPrompt])valid(x);
   assert.ok(record.source[1].startsWith('https://'),key);
   assert.equal(new Set(l.options).size,4,key);assert.equal(l.hints.length,2);
   assert.equal(record.de.answer,record.fa.answer);assert.equal(record.answer,l.answer);
   valid(l.options[l.answer]);
   for(const x of l.sections){valid(x.title);valid(x.body);assert.ok(l.explanation.includes(x.body))}
   for(const x of [...l.hints,...l.options,...l.terms.flat()])valid(x);
   setup('test',key);
   const renderQuiz=()=>question(record);
   for(const n of [0,1,2]){
    run.hints=n;
    const view=renderQuiz();
    assert.equal(view.includes('data-act="reveal"'),n===2);
    assert.ok(!view.includes(esc(l.feedback)));
    assert.equal(view.includes(esc(l.hints[0])),n>0);
    assert.equal(view.includes(esc(l.hints[1])),n>1);
   }
   run.reveal=true;assert.ok(renderQuiz().includes(esc(l.feedback)));
  }
  for(const card of bankFor('10',id)){valid(card.front[lang]);valid(card.back[lang])}
  for(const query of ['Netzwerkadapter','Übungen IPv4','Spear Phishing','WLAN','Schichtenmodell','Packet Tracer','Verkabelung']){
   assert.ok(filterResults(query,keys).length,query)
  }
  for(const [k,questions] of Object.entries(fu10Recall)){
   const markup=fu10RecallView(k);
   assert.ok(!markup.includes('details open'));
   for(const line of questions)for(const part of line){assert.equal(part.split('|').length,2);part.split('|').forEach(valid)}
  }
 }
 assert.equal(used.size,48);
 assert.equal(fu10Recall.zuordnung.length,10);
 assert.equal(fu10Recall.dienste.length,6);
 return [...used];
})()`,ctx);
for(const file of result){
 const src=path.join(__dirname,'..',file);
 assert.ok(fs.statSync(src).size>500,file);
 assert.ok(read('sw.js').includes("'./"+file+"'"),file);
}
console.log('FU-IT 10, both languages, 11 chapters, 33 lessons, 221 cards, 48 images and 16 review prompts verified.');

const precache=read('sw.js'), entry=read('index.html');
for(const file of ['auth.js','learning-library.js','lernraum.js','lernraum.css']){
 const src=file+'?v=fuit14';
 assert.ok(entry.includes('"'+src+'"'),src);
 assert.ok(precache.includes("'./"+src+"'"),src);
}

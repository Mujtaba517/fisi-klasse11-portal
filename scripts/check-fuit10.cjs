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
 const used=new Set(),shown=new Set();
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
   if(k==='nic'){
    const photos=reader.slice(reader.indexOf('</h1>'),reader.indexOf('<p class="lead">'));
    for(const src of ['/nic.png','/nic2.png']){
     assert.ok(photos.includes(src));
     assert.equal(reader.split(src).length,2);
    }
    for(const file of ['nic-copper.webp','nic-fiber.webp'])assert.ok(photos.includes('src="assets/fu10/'+file+'"'));
    assert.equal(photos.split('loading="eager"').length,3);
    assert.ok(!photos.includes('<details'));
   }
   assert.ok(reader.includes('data-picture="'),key);
   for(const a of reader.matchAll(/data-picture="([^"]+)"/g)){
    const pic=FU10.images[a[1]];valid(pic[lang]);shown.add(a[1]);
    if(pic.src){assert.ok(reader.includes(pic.src));used.add(pic.src)}
    else assert.ok(pic.vector&&reader.includes(fu10Diagram(a[1],esc(pic[lang]))));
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
   const renderQuiz=()=>question();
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
   for(const line of questions)for(const part of line){assert.equal(part.split('|').length,3);part.split('|').forEach(valid)}
  }
 }
 assert.equal(used.size,58);
 assert.equal(shown.size,Object.keys(FU10.images).length);
 const artKeys=Object.keys(FU10.images);
 assert.equal(artKeys.filter(k=>fu10Diagram(k,'')).length,44);
 for(const k of artKeys){
  const pic=FU10.images[k],art=fu10Art(k),original=fu10Art(k,true);
  if(pic.src)assert.ok(original.includes('src="'+pic.src+'"'));
  assert.ok(art.includes(esc(pic[lang])));
  assert.doesNotMatch(art,/undefined|NaN|<script/);
  if(art.includes('<svg'))assert.match(art,/viewBox="0 0 [0-9]+ [0-9]+"/);
 }
 for(const [key,expected] of Object.entries({
  'dom-a':{hub:3,pc:3}, 'dom-b':{hub:2,pc:6,switch:1,router:1},
  'dom-c':{pc:4,switch:3,router:1}, dom:{pc:8,hub:1,switch:4,router:2},
  pt:{pc:4,switch:3,router:1,server:1}, autohaus:{pc:8,printer:4,switch:2},
  router:{pc:4,switch:2,router:1}, switch:{pc:6,switch:3,server:1}
 })){
  const drawing=fu10Art(key);
  for(const [type,count] of Object.entries(expected))assert.equal(drawing.split('data-node="'+type+'"').length-1,count,key+' '+type);
 }
 for(const k of ['nic','nic2','rj45']){
  fu10Failed.add(k);
  assert.ok(fu10Art(k).includes(FU10.images[k].src));
  fu10Failed.delete(k);
 }
 assert.equal(fu10Recall.zuordnung.length,10);
 assert.equal(fu10Recall.dienste.length,6);
 return [...used];
})()`,ctx);
for(const file of [...result,'assets/fu10/nic-copper.webp','assets/fu10/nic-fiber.webp','assets/fu10/rj45-detail.webp','assets/fu10/dom-print.jpg']){
 const src=path.join(__dirname,'..',file);
 assert.ok(fs.statSync(src).size>500,file);
 assert.ok(read('sw.js').includes("'./"+file+"'"),file);
}
console.log('FU-IT 10, both languages, 11 chapters, 33 lessons, 221 cards, gallery coverage for all lessons and 16 review prompts verified.');

const precache=read('sw.js'), entry=read('index.html');
const translatedAssets=['lesson-practice.js', 'lesson-practice-i18n.js', 'lernraum.js', 'learning-library.js', 'learning-fuit10.js'];
const practiceAssets=['lesson-practice-i18n.js','lesson-practice-data.js', 'lesson-practice.js', 'lernraum.js', 'lernraum.css', 'learning-library.js'];
for(const file of ['auth.js',...practiceAssets,'ap-training.js','lernraum-languages.js','fu10-diagrams.js','learning-fuit10.js']){
 const src=file+'?v='+(file==='lernraum.js'?'schule40':file==='lernraum.css'?'pause38':['learning-library.js','learning-fuit10.js'].includes(file)?'trash34':file==='lernraum-languages.js'?'menu26':translatedAssets.includes(file)?'tri21':practiceAssets.includes(file)?'practice20':file==='auth.js'?'net37':file==='fu10-diagrams.js'?'fu18':'lang19');
 assert.ok(entry.includes('"'+src+'"'),src);
 assert.ok(precache.includes("'./"+src+"'"),src);
}

// Simulate an older cache during the first visit after deployment.
const sw={self:{addEventListener(){}},URL};
vm.runInNewContext(precache,sw);
for(const asset of ['lernraum-languages.js','ap-question-trainer.js','ap-question-trainer.css','ap-training.js',...practiceAssets,'fu10-diagrams.js','learning-fuit10.js']){
 const url='https://example.test/portal/'+asset+'?v=next';
 let options;
 sw.caches={open(){return{then(fn){return fn({match(_,opts){options=opts;return{then(){}}}})}}}};
 sw.staleWhileRevalidate({url});
 assert.equal(options.ignoreSearch,false,asset);
}
const guard=entry.match(/<script>\s*\/\* An older offline worker[\s\S]*?<\/script>/)[0].slice(8,-9);
for(const [hash,images,dialog,expected] of [
 ['#lesson/k10-fuit/nic',false,false,1],
 ['#lesson/k10-fuit/nic',true,false,0],
 ['#lesson/k10-fuit/nic',false,true,0],
 ['#test/k10-fuit/nic',false,false,0],
 ['#course/k10-fuit',false,false,0]
]){
 let reloads=0,onMessage;
 vm.runInNewContext(guard,{
  navigator:{serviceWorker:{addEventListener(type,fn){assert.equal(type,'message');onMessage=fn}}},
  location:{hash,reload(){reloads++}},
  document:{querySelector:s=>s==='#content .reader'||(s==='.fu-adapters .fu-stage img'?images:dialog)}
 });
 onMessage({data:{type:'lernova-sw-active',cache:sw.CACHE}});
 assert.equal(reloads,expected);
}

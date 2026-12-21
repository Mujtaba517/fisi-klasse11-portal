// Production entry point and the three start views use a single live catalog.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const fixture=require('./dashboard-fixture.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const index=read('index.html');
assert.ok(index.includes('src="auth.js?v=net37"') && index.indexOf('auth.js')<index.indexOf('lernraum.js'));
assert.ok(index.includes('src="ap-training.js') && read('lernraum.js').includes('window.LernovaAP.mount('));
assert.doesNotMatch(index,/sidebar|learning-app-v3|catalog\.js["']><\/script><script src="icons/);
assert.doesNotMatch(read('lernraum.js'),/Beispielprofil|examItems|Hallo, Mujtaba|lernova-design-3/);
const sw={self:{addEventListener(){}}};
vm.runInNewContext(read('sw.js'),sw);
const cache=new Set(sw.PRECACHE.map(src=>src.split('?')[0]));
for(const [,file] of index.matchAll(/(?:src|href)="([^"#?]+)/g)){
 assert.ok(cache.has('./'+file),'Missing offline file '+file);
}
for (const variant of ['garten','fokus','bibliothek']){
 const storage=new Map();
 const ctx=fixture({
  assert,location:{search:'?ansicht='+variant,hash:'#ap-training'},
  sessionStorage:{getItem:k=>k==='fisi-auth'?JSON.stringify({name:'Sam <test>',id:'sam',role:'student'}):null,setItem(){}},
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}
 });
 vm.runInContext(`
  assert.equal(pathNow(),'ap');
  assert.equal(state.grade,'10');
  assert.equal(state.done.length,0);
  assert.doesNotMatch(accountPanel(),/admin\\.html/);
  assert.match(accountPanel(),/settings\\.html/);
  assert.match(accountPanel(),/Sam &lt;test&gt;/);
  document.querySelector=()=>({outerHTML:'<svg></svg>'});
  window.LernovaCat={html:()=>'',bind(){}};
  modal.dataset={};
  modal.showModal=()=>{modal.open=true};
  assert.ok(!accountPanel().includes('data-act="lumo"'));
  for(const [language,label] of [['de','Pause mit Luma'],['fa','استراحت با لوما'],['en','Break with Luma']]){
    state.lang=lang=language;
    const start=home();
    modal.open=false;
    showLumo();
    assert.ok(modal.open && modal.innerHTML.includes('>'+label+'</h2>'));
    for(const game of ['adventure','network'])assert.ok(modal.innerHTML.includes('data-act="'+game+'"'));
    assert.equal(start.split('data-act="lumo"').length,2);
    assert.ok(start.includes('aria-haspopup="dialog"') && start.includes('<span>'+label+'</span>'));
  }
  for (const language of ['de','fa']){
    state.lang=lang=language;
    let videos=0;
    for (const grade of ['10','11','12']){
      state.grade=grade;
      assert.ok(visible().some(c=>c.keys.includes(unit())));
      for(const html of [home(),studyPage(),library(),showResults(''),listPage('videos'),progressPage(),examCenter()]){
        assert.doesNotMatch(html,/<test>|>undefined<|\\[object Object\\]|>NaN</);
      }
      for(const c of visible()){
        assert.ok(course(c).includes('#cards/'+c.id));
        for(const id of c.keys){
          const record=lessons[id],html=lessonView(id);
          if(record.video){
            videos++;
            const v=record.video;
            assert.ok(html.includes(v+'.mp4') && html.includes(v+'.webp'));
            assert.ok(html.includes(v+(v.endsWith('osi-modell')?'.de.vtt':'.vtt')));
            assert.ok(html.includes('data-transcript='));
          }
          setup('test',id);
          const initial=round();
          assert.ok(!initial.includes(esc(record[language].feedback)));
          run.reveal=true;
          assert.ok(round().includes(esc(record[language].feedback)));
        }
        for(const mode of ['flip','write','match']){
          study.mode=mode;
          setup('cards',c.id);
          assert.ok(run.items.length>0);
          assert.ok(run.items.every(x=>x.grade===grade && x.course===c.id));
          assert.doesNotMatch(round(),/>undefined<|\\[object Object\\]/);
        }
      }
    }
    assert.equal(videos,71);
  }
  state.done.push('it-systeme/osi');
  recordActivity('it-systeme/osi');
  persist();
  assert.ok(JSON.parse(localStorage.getItem('fisi-activity'))['it-systeme.html'].osi.checked);
  assert.equal(JSON.parse(localStorage.getItem('lernova-learning-sam-done'))[0],'it-systeme/osi');
 `,ctx);
}
console.log('Verified all three layouts, study modes, account progress, 71 video references, offline files and answer gating.');

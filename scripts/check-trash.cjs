const assert=require('node:assert/strict'),vm=require('node:vm');
const storage=new Map();
const ctx=require('./dashboard-fixture.cjs')({assert,crypto:require('node:crypto').webcrypto,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}});
const run=code=>vm.runInContext(code,ctx);
run(`
state.saved=['k10-fuit/osi'];state.last['10']='k10-fuit/osi';
LessonTrash.filter(['k10-fuit/osi','it-systeme/subnet','k12-server/virtualisierung','bad/key']);
assert.equal(currentKeys.size,136);
assert(!course(byId('k10-fuit')).includes('#lesson/k10-fuit/osi"'));
assert(!listPage('saved').includes('#lesson/k10-fuit/osi"'));
assert(!collectionPage('lessons').includes('#lesson/it-systeme/subnet"'));
assert(!showResults('',true).includes('#lesson/it-systeme/subnet"'));
assert(cards.concat(archiveCards).every(x=>currentKeys.has(x.lesson)));
for(const grade of ['10','11','12']){
 state.grade=grade;assert(currentKeys.has(unit()));home();library();
}
LessonTrash.filter([...currentKeys]);
home();library();focusHomeCheck();
function focusHomeCheck(){for(const c of courses)course(c)}
`);
let approved=false,submitted=null,nav=null;
ctx.confirm=()=>approved;ctx.history={replaceState:(s,t,url)=>nav=url};ctx.location.reload=()=>{};
ctx.LernovaSB={rest:async(method,url,data)=>{submitted={method,url,data};return [{id:data.id||'demo'}]}};
(async()=>{
 run("account.role='admin'");
 await run("LessonTrash.change(null,'k10-fuit/nic')");assert.equal(submitted,null);
 approved=true;await run("LessonTrash.change(null,'k10-fuit/nic')");
 assert.equal(submitted.method,'POST');assert(submitted.data.deleted_at);assert.equal(nav,'#course/k10-fuit');
 await run("LessonTrash.change({course:'aeup',id:'demo',revision:'r',title:'Demo'},null)");
 assert.equal(submitted.method,'PATCH');assert(submitted.data.deleted_at);assert.match(submitted.url,/revision=eq.r/);
 await run("LessonTrash.change({course:'aeup',id:'demo',revision:'r2',title:'Demo'},null,true)");
 assert.equal(submitted.data.deleted_at,null);
 submitted=null;run("account.role='student'");
 await run("LessonTrash.change(null,'k10-fuit/nic')");assert.equal(submitted,null);
 console.log('Trash visibility, empty catalogs, cancellation, permissions, delete and restore passed.');
})().catch(err=>{console.error(err);process.exitCode=1});

const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const ctx=require('./dashboard-fixture.cjs')();
const run=s=>vm.runInContext(s,ctx);
assert(!run('LessonStudio.template(courses[0])').includes('studioForm'));
run("account.role='admin'");
for(const lang of ['fa','de','en']){
 run("state.lang='"+lang+"'");
 assert(run('LessonStudio.template(courses[0])').includes('studioForm'));
 assert.equal(run("courses.filter(c=>course(c).includes('lesson-feed')).length"),run("courses.length"));
 assert(run("lessonView('k10-fuit/nic')").includes('data-parent="nic"'));
}
const map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
const key='lernova-sb-session',user={id:'a'};
const put=()=>storage.setItem(key,JSON.stringify({access_token:'old',refresh_token:'r',expires_at:4000000000,user}));
let refreshes=0,offline=false;
const window={LERNOVA_SUPABASE:{url:'https://test.invalid',key:'public'}};
vm.runInNewContext(fs.readFileSync('supabase-lite.js','utf8'),{localStorage:storage,sessionStorage:storage,window,document:{addEventListener(){}},fetch:async(url,o)=>{
 if(url.includes('refresh_token')){
  if(offline)throw TypeError('offline');
  refreshes++;
  return Response.json({user,access_token:'new',refresh_token:'new-r',expires_in:3600});
 }
 return o.headers.Authorization==='Bearer new'?Response.json([{id:'a',role:'admin',approved:true}]):Response.json({}, {status:401});
}});
(async()=>{
 const sb=window.LernovaSB;put();
 const [profile,list]=await Promise.all([sb.establish(),sb.rest('GET','profiles')]);
 assert.equal(refreshes,1);assert.equal(profile.role,'admin');assert.equal(list.length,1);
 put();offline=true;await assert.rejects(sb.establish(),/offline/);assert(sb.getSession());
 offline=false;assert.equal((await sb.establish()).role,'admin');
 await assert.rejects(sb.authorized('/rest/v1/profiles',{},'b'),e=>e.status===401);
 console.log('All courses, session renewal, network recovery and account isolation passed.');
})().catch(err=>{console.error(err);process.exitCode=1});
(async()=>{
 const nodes={},node=id=>nodes[id]??=make();
 function make(){return {value:'',files:[],elements:[],children:[],dataset:{},classList:{add(){}},isConnected:true,append(...x){this.children.push(...x)},closest(){return null},replaceChildren(){this.children=[]},querySelector(id){return node(id)},setAttribute(){},addEventListener(){},scrollIntoView(){},remove(){}}}
 const host=make(),anchor=make(),list=make();
 host.dataset={course:'k10-fuit',parent:''};host.nextElementSibling={querySelectorAll:()=>[anchor]};
 anchor.parentElement=list;anchor.before=x=>list.append(x);anchor.querySelector=()=>({textContent:'NIC'});
 const saved=[],media=[];
 ctx.document.querySelectorAll=()=>[host];ctx.document.createElement=make;
 ctx.crypto=require('node:crypto').webcrypto;
 ctx.LernovaSB={authorized:async(path,opts)=>{media.push(path);return Response.json({signedURL:'/object/sign/lernova-media/test'})},
 rest:async(method,path,row)=>{if(method==='GET')return saved;if(method==='POST')saved.push(row);else Object.assign(saved[0],row);return saved}};
 ctx.LERNOVA_SUPABASE={url:'https://test.invalid'};
 ctx.location.hash='#studio/k10-fuit';assert.equal(run('pathNow()'),'course/k10-fuit');
 ctx.location.hash='#course/k10-fuit';
 run("LessonStudio.mount()");
 await new Promise(resolve=>setImmediate(resolve));
 assert.match(host.innerHTML,/id="sAdd"/);
 assert.equal(node('#sAdd').disabled,false);
 node('#sAdd').onclick();
 assert.equal(node('#studioForm').hidden,false);assert.equal(run('pathNow()'),'course/k10-fuit');
 node('#sp').value='nic';
 for(const code of ['de','fa','en']){
  node('#st-'+code).value='Title '+code;node('#sb-'+code).value='Body '+code;
 }
 const submit=value=>node('#studioForm').onsubmit({preventDefault(){},submitter:{value}});
 const upload=(...files)=>{node('#sf').files=files;node('#sf').onchange()};
 upload({type:'text/html',size:10,name:'a.html'});await submit('draft');assert.equal(saved.length,0);
 node('#sFiles').children[0].children[1].children[2].onclick();
 upload({type:'image/png',size:10,name:'a.png'});upload({type:'video/mp4',size:100,name:'b.mp4'});
 node('#sFiles').children[1].children[1].children[0].onclick();
 await submit('publish');
 assert.equal(saved[0].published,true);assert.equal(saved[0].parent_key,'nic');
 assert.equal(saved[0].translations.fa.body,'Body fa');
 assert.equal(saved[0].media.length,2);assert.match(saved[0].media[0],/mp4$/);assert.equal(media.filter(x=>x.startsWith('/storage/v1/object/lernova-media/')).length,2);
 const latest=()=>list.children.at(-1).children;
 assert.match(latest()[0].innerHTML,/Title en/);assert.equal(saved[0].position,2);
 await latest()[1].children[2].onclick();assert.equal(saved[0].position,0);
 latest()[1].children[0].onclick();assert.equal(node('#st-fa').value,'Title fa');
 node('#st-fa').value='شبکه';await submit('publish');assert.equal(saved[0].translations.fa.title,'شبکه');
 assert.equal(saved[0].media.length,2);
 run("state.lang='fa';account.role='student';LessonStudio.mount()");
 await new Promise(resolve=>setImmediate(resolve));
 assert.match(latest()[0].innerHTML,/شبکه/);assert.equal(latest().length,1);assert(!host.innerHTML.includes('sAdd'));
 const admin=fs.readFileSync('admin.html','utf8');
 assert.match(admin,/id="eRole".*value="admin"/);assert.doesNotMatch(admin,/roleForm|data-act="role"|#studio/);
 console.log('Inline creation, languages, media, ordering, editing and student view passed.');
})().catch(err=>{console.error(err);process.exitCode=1});

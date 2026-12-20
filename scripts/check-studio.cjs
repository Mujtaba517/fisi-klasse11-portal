const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const ctx=require('./dashboard-fixture.cjs')();
const run=s=>vm.runInContext(s,ctx);
assert(!run('LessonStudio.template()').includes('studioForm'));
run("account.role='admin'");
for(const lang of ['fa','de','en']){
 run("state.lang='"+lang+"'");
 assert(run('LessonStudio.template()').includes('studioForm'));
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
 const nodes={},node=id=>nodes[id]??={value:'',files:[],elements:[],isConnected:true,append(){},closest(){return null},replaceChildren(){},querySelector(){return node('button')}};
 const saved=[],media=[];
 ctx.document.getElementById=node;ctx.document.querySelectorAll=()=>[];ctx.document.querySelector=()=>node('studioForm');ctx.document.createElement=()=>node('test');
 ctx.crypto=require('node:crypto').webcrypto;
 ctx.LernovaSB={authorized:async(path,opts)=>{media.push(path);return Response.json({signedURL:'/object/sign/lernova-media/test'})},
 rest:async(method,path,row)=>{if(method==='GET')return [];saved.push(row);return [row]}};
 ctx.LERNOVA_SUPABASE={url:'https://test.invalid'};
 run("LessonStudio.mount('k10-fuit/nic')");
 assert.equal(node('sg').value,'10');assert.equal(node('sp').value,'nic');
 node('st').value='Adapter';node('sbText').value='Lesson';
 const submit=value=>node('studioForm').onsubmit({preventDefault(){},submitter:{value}});
 node('sf').files=[{type:'text/html',size:10}];await submit('draft');assert.equal(saved.length,0);
 node('sf').files=[{type:'image/png',size:10,name:'a.png'},{type:'video/mp4',size:100,name:'b.mp4'}];await submit('publish');
 assert.equal(saved[0].published,true);assert.equal(saved[0].parent_key,'nic');
 assert.match(node('sMsg').textContent,/Published/);
 assert.equal(saved[0].media.length,2);assert.equal(media.filter(x=>x.startsWith('/storage/v1/object/lernova-media/')).length,2);
 console.log('Mock studio upload and placement passed.');
})().catch(err=>{console.error(err);process.exitCode=1});

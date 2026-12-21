const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
for (const f of ['login','profile','admin']) {
 const html=read(f+'.html');
 assert.ok(html.includes('supabase-lite.js?v=accounts31'));
 for(const [,s] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(s);
}
assert.doesNotMatch(read('admin-panel.js'),/fisi-users/);
const storage=()=>{let m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
const localStorage=storage(),sessionStorage=storage(),window={LERNOVA_SUPABASE:{url:'https://test.invalid',key:'public'}};
const response=(body,status=200)=>Response.json(body,{status});
let handler,role='student',approved=false,created,updated;
const account={id:'a',email:'abc@accounts.invalid'};
const session={user:account,access_token:'test',refresh_token:'refresh',expires_in:3600};
const target='bbbbbbbb-1111-2222-3333-444444444444';
async function fetch(url,opts){
 const {pathname:path}=new URL(url);
 const body=opts.body&&JSON.parse(opts.body);
 if(path.startsWith('/functions/')) return handler(new Request(url,opts));
 if(path.endsWith('/signup'))return response(body.email==='old@example.org'?{id:'masked',identities:[]}:
   body.email==='new@example.org'?{id:'new',identities:[{provider:'email'}]}:session);
 if(path.endsWith('/lernova_identity')) {
   assert.equal(opts.headers.apikey,'secret');
   return response(body.handle==='testuser'?account.email:null);
 }
 if(path.endsWith('/token')) return body.email===account.email&&body.password==='current'?response(session):response({},400);
 if(path.endsWith('/user')){
   if(opts.method==='PUT'){updated=body;return response(account)}
   return opts.headers.Authorization==='Bearer test'?response(account):response({},401);
 }
 if(path.endsWith('/profiles'))return response(url.includes('id=eq.b')?[{role:'student',approved:true,username:created.user_metadata.username}]:[{id:'a',username:'testuser',role,approved}]);
 if(path.endsWith('/admin/users/'+target)){
   if(opts.method==='DELETE'){assert.deepEqual(body,{should_soft_delete:false});return response({id:target})}
   assert.equal(opts.method,'PUT');assert.equal(opts.headers.apikey,'secret');
   updated=body;return response({id:target});
 }
 if(path.endsWith('/admin/users')){
   assert.equal(opts.headers.apikey,'secret');created=body;return response({id:'b'});
 }
 throw Error(path);
}
const Deno={env:{get:k=>k.endsWith('URL')?'https://test.invalid':k.includes('SERVICE')?'secret':'anon'},serve:fn=>handler=fn};
const edge=read('supabase/functions/lernova-accounts/index.ts');
vm.runInNewContext(require('node:module').stripTypeScriptTypes(edge),{Deno,fetch,Response,crypto});
vm.runInNewContext(read('supabase-lite.js'),{window,localStorage,sessionStorage,document:{addEventListener(){}},fetch});
const sb=window.LernovaSB;
(async()=>{
 assert.equal((await sb.signUp('old@example.org','example')).created,false);
 const registered=await sb.signUp('new@example.org','example');
 assert.equal(registered.created,true);assert.equal(registered.needsConfirm,true);
 assert.equal((await sb.signUp('immediate@example.org','example')).needsConfirm,false);
 assert.equal(await sb.accountsReady(),true);
 await assert.rejects(sb.signIn('missing','current'),e=>e.code==='invalid_credentials');
 await assert.rejects(sb.signIn('testuser','bad'),e=>e.code==='invalid_credentials');
 await sb.signIn('testuser','current');
 assert.equal((await sb.establish()).approved,false);
 assert.equal(sessionStorage.getItem('fisi-auth'),undefined);
 await assert.rejects(sb.createStudent('newuser','long-password',''),e=>e.status===403);
 assert.equal(created,undefined);
 approved=true;
 assert.equal((await sb.establish()).email,'');
 await assert.rejects(sb.changePassword('bad','another-password'),/wrong_password/);
 assert.equal(updated,undefined);
 await sb.changePassword('current','another-password');
 assert.equal(updated.password,'another-password');
 role='admin';
 await sb.signIn(account.email,'current');
 await assert.rejects(sb.createStudent('testuser','long-password',''),e=>e.status===409);
 await sb.createStudent('newuser','long-password','');
 assert.match(created.email,/@accounts\.invalid$/);
 assert.equal(created.app_metadata.lernova_provisioned,true);
 assert.equal(sb.getSession().user.id,'a');
 await sb.createStudent('newuser','long-password','user@example.org');
 assert.equal(created.email,'user@example.org');
 assert.equal(sb.getSession().user.id,'a');
 const send=body=>handler(new Request('https://test.invalid/functions/v1/lernova-accounts',{method:'POST',headers:{Authorization:'Bearer test'},body:JSON.stringify({target,...body})}));
 assert.equal((await send({action:'reset',password:'short'})).status,422);
 assert.equal((await send({action:'reset',password:'replacement-123'})).status,200);
 assert.deepEqual(updated,{password:'replacement-123'});
 assert.equal((await send({action:'email',email:''})).status,200);
 assert.match(updated.email,/@accounts\.invalid$/);
 assert.equal((await send({action:'reset',target:'aaaaaaaa-1111-2222-3333-444444444444',password:'replacement-123'})).status,403);
 assert.equal((await send({action:'delete',username:'wrong'})).status,409);
 assert.equal((await send({action:'delete',username:'newuser',target:'aaaaaaaa-1111-2222-3333-444444444444'})).status,403);
 assert.deepEqual(await (await send({action:'delete',username:'newuser'})).json(),{deleted:true});
 role='student';
 assert.equal((await send({action:'delete',username:'newuser'})).status,403);
 assert.equal((await send({action:'reset',password:'replacement-123'})).status,403);
 assert.equal((await send({action:'email',email:'another@example.org'})).status,403);
 const settings=read('settings.html');
 assert.deepEqual([...settings.matchAll(/data-tab="([^"]+)"/g)].map(m=>m[1]),['general','design']);
 assert.doesNotMatch(settings+read('theme-init.js')+read('sw.js'),/users-tab\.js|panel-users|tab-users/);
 assert.match(read('shell.js'),/user\.role === 'admin' \? navItem\('admin\.html', 'navUsers'/);
 assert.match(read('admin.html'),/<details id="new"[^>]*am-create[^>]* open>/);
 assert.doesNotMatch(read('admin.html'),/am-create" hidden/);
 console.log('Account flows passed with simulated Auth and database.');
})().catch(err=>{console.error(err);process.exitCode=1});

// Exercise the actual refresh handler, including a stale filter and a failed reload.
(async()=>{
 const elements={}, getElementById=id=>elements[id]??={hidden:false,addEventListener(k,f){this[k]=f}};
 const me={id:'a',role:'admin',username:'Admin'}, data=[me];
 let offline=false;
 const mock={getSession:()=>({access_token:'mock'}),establish:async()=>me,authorized:async()=>{if(offline)throw Error();return response(data)}};
 const src=[...read('admin.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
 vm.runInNewContext(src,{window:{LernovaSB:mock},location:{hash:''},document:{getElementById,addEventListener(){}},
  fetch:async(_,opts)=>{assert.equal(opts.cache,'no-store');if(offline)throw Error();return response(data)}});
 await new Promise(resolve=>setImmediate(resolve));
 assert.match(elements.refreshResult.textContent,/Insgesamt 1/);
 elements.amSearch.value='missing';
 elements.amSearch.input({target:elements.amSearch});
 elements.filters.click({target:{closest:()=>({getAttribute:()=>'approved'})}});
 data.unshift({id:'b',username:'NewAccount',role:'student',approved:false});
 await elements.refreshUsers.onclick();
 assert.match(elements.userList.innerHTML,/NewAccount/);
 assert.equal(elements.amSearch.value,'');
 assert.match(elements.refreshResult.textContent,/1 neu.*Insgesamt 2.*Ausstehend 1/);
 await elements.refreshUsers.onclick();
 assert.match(elements.refreshResult.textContent,/Keine neuen Konten/);
 offline=true;await elements.refreshUsers.onclick();
 assert.match(elements.refreshResult.textContent,/fehlgeschlagen/);
 assert.equal(elements.refreshUsers.disabled,false);
 console.log('Refresh, filters, pending registrations and retry passed.');
})().catch(err=>{console.error(err);process.exitCode=1});

const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const storage=new Map(),localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
const read=file=>fs.readFileSync(file,'utf8');
const env=vm.createContext({localStorage,clearTimeout,setTimeout,confirm:()=>true});env.window=env;
vm.runInContext(read('lumo-network.js'),env);
const game=env.LumoNetwork;
storage.set('alice-lumo-adventure-v1',JSON.stringify({coins:13,owned:[0,1],open:6,skin:1,best:{5:17},life:{lessons:{old:true}}}));
assert.equal(game.reward('alice-','lesson','old'),0);
assert.equal(game.reward('alice-','lesson','lesson'),3);
assert.equal(game.reward('alice-','lesson','lesson'),0);
assert.equal(game.reward('alice-','practice','quiz'),5);
assert.equal(game.reward('alice-','practice','quiz'),0);
const solution={...game.fresh(0),wire:'123'};
for(let i=0;i<10;i++){
 const c=game.fresh(i);assert(!game.inspect(c).won);
 for(const k of game.missions[i][4])c[k]=solution[k];
 assert(game.inspect(c).won,'Mission '+(i+1));
}
assert.equal(game.connect('123',0,'2'),'2-3');
assert.equal(game.connect('123',2,'3'),'12-');
assert.equal(game.restore(0,{wire:'222'}).wire,'---');
assert.equal(game.restore(2,{ip:'<img>'}).ip,'192.168.10.21');
assert.equal(game.inspect(game.fresh(1)).link,true);
assert.equal(game.inspect(game.fresh(1)).local,false);
assert.equal(game.inspect(game.fresh(4)).local,true);
assert.equal(game.inspect(game.fresh(4)).wan,false);
assert.equal(game.inspect(game.fresh(5)).ip,'169.254.8.4');
assert.equal(game.inspect(game.fresh(6)).wan,true);
assert.equal(game.inspect(game.fresh(6)).answer,null);
assert.equal(game.inspect(game.fresh(7)).answer,'203.0.113.80');
assert.equal(game.inspect({...solution,https:false}).wan,true);
assert.equal(game.inspect({...solution,https:false}).page,false);
function fake(){
 const node=()=>({dataset:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},addEventListener(){},removeEventListener(){},focus(){},scrollIntoView(){}});
 const modal=node(),nodes={};
 modal.querySelector=s=>nodes[s]??=node();
 const q=modal.querySelector;
 const each={};
 modal.querySelectorAll=s=>each[s]||[];
 Object.defineProperty(modal,'innerHTML',{set(html){
  each['[data-jack]']=Array.from(html.matchAll(/data-jack="(\d+)"/g),m=>({ ...node(),dataset:{jack:m[1]} }));
  each['[data-test]']=Array.from(html.matchAll(/data-test="(\d+)"/g),m=>({...node(),dataset:{test:m[1]}}));
  each['[data-set]']=Array.from(html.matchAll(/data-set="(\w+)"/g),m=>({...node(),dataset:{set:m[1]}}));
  q('.ln-select').options=Array.from({length:10},node);
 }});
 return {modal,q,each};
}
for(const lang of ['fa','de','en']){
 const key=lang==='fa'?'alice-':lang+'-', {modal,q,each}=fake();
 let closed=false;
 game.mount(modal,lang,key,()=>closed=true);
 for(let i=0;i<10;i++){
  const jacks=each['[data-jack]'];
  if(i===0){assert.equal(jacks.length,6);q('.ln-hint').onclick();q('.ln-check').onclick();assert.equal(q('.ln-report').className,'ln-report error')}
  if(jacks.length)for(const j of i===0?[0,1,2]:[1,2]){jacks[j].onclick();jacks[j+3].onclick()}
  const choices={vlan:1,ip:2,mask:2,gateway:1,dhcp:1,pool:2,resolver:2,record:2,https:1};
  for(const field of each['[data-set]']){field.value=choices[field.dataset.set];field.onchange()}
  for(const b of each['[data-test]'])b.onclick();
  assert.match(q('.ln-terminal').textContent,/HTTP 200 OK/);
  q('.ln-check').onclick();assert.equal(q('.ln-report').className,'ln-report good');
  assert.equal(game.state(key).best[i],i?3:2);
  if(i<9)q('.ln-check').onclick();
 }
 q('.ln-exit').onclick();assert(closed);
 assert.equal(game.finish(key,0,3).coins,0);
}
const d=JSON.parse(storage.get('alice-lumo-adventure-v1'));
assert.equal(d.coins,101);assert.equal(d.open,6);assert.equal(d.best[5],17);assert.deepEqual(d.owned,[0,1]);
const login=read('login.html'),fragment=login.slice(login.indexOf('const libraryView ='),login.indexOf('async function doLogin'));
for(const play of ['network','lumo','life','bad']){
 const location={pathname:'/index.html',hash:'',search:'?play='+play};
 vm.runInNewContext(read('auth.js'),{window:{location},URLSearchParams,sessionStorage:{getItem(){}},localStorage:{getItem(){}}});
 const target=new URL(location.href,'https://example.test/');
 const result=vm.runInNewContext(fragment+'dashboard',{URLSearchParams,window:{location:target}});
 assert.equal(result,'index.html'+(['network','lumo'].includes(play)?'?play='+play:''));
}
for(const file of ['index.html','sw.js','lernraum.js'])assert.doesNotMatch(read(file),/Lumo Life|lumo-life|LumoLife/);
console.log('All ten missions completed in FA, DE and EN with simulated controls. Diagnostics, account rewards, replay, login and Adventure state passed.');

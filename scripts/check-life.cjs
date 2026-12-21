const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const storage=new Map(),localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
const read=file=>fs.readFileSync(file,'utf8');
const env=vm.createContext({localStorage});env.window=env;
for(const f of ['lumo-adventure.js','lumo-life.js'])vm.runInContext(read(f),env);
const life=env.LumoLife;
storage.set('alice-lumo-adventure-v1',JSON.stringify({coins:13,owned:[0,1],open:6,skin:1,best:{5:17}}));
const now=new Date(2026,11,21),next=new Date(2026,11,22);
assert.equal(life.reward('alice-','lesson','k10-fuit/nic',now),3);
assert.equal(life.reward('alice-','lesson','k10-fuit/nic',next),0);
assert.equal(life.reward('alice-','practice','quiz/11',now),5);
assert.equal(life.reward('alice-','practice','quiz/11',now),0);
assert.equal(life.reward('alice-','practice','quiz/11',next),5);
assert.equal(life.read('bob-').coins,0);
const d=life.read('alice-',0),l=d.life;
assert.equal(d.coins,26);assert.equal(d.open,6);assert.equal(d.best[5],17);
life.care(l,'food',0);assert.equal(l.food,89);life.care(l,'pet',0);assert.equal(l.joy,87);
life.care(l,'sleep',0);life.advance(l,5000);assert.equal(l.energy,75);assert(l.sleep);
life.advance(l,17500);assert.equal(l.energy,100);assert(!l.sleep);
life.care(l,'sleep',17500);life.advance(l,19000);assert(l.sleep);life.care(l,'sleep',19000);assert(!l.sleep);
life.advance(l,1e9);assert.equal(l.energy,15);assert.equal(l.food,15);
assert(life.buy(d,'skin',1));assert.equal(d.coins,26);assert(life.buy(d,'skin',2));assert.equal(d.coins,16);
assert(life.buy(d,'item',0));assert.equal(d.coins,12);assert(l.on.includes(0));life.buy(d,'item',0);assert(!l.on.includes(0));assert.equal(d.coins,12);
assert(!life.buy(d,'room',3));assert(life.buy(d,'room',2));assert.equal(l.room,2);assert.equal(d.coins,0);
const login=read('login.html'),fragment=login.slice(login.indexOf('const libraryView ='),login.indexOf('async function doLogin'));
for(const play of ['life','lumo','bad']){
 const location={pathname:'/index.html',hash:'',search:'?play='+play};
 vm.runInNewContext(read('auth.js'),{window:{location},URLSearchParams,sessionStorage:{getItem(){}},localStorage:{getItem(){}}});
 const target=new URL(location.href,'https://example.test/');
 const result=vm.runInNewContext(fragment+'dashboard',{URLSearchParams,window:{location:target}});
 assert.equal(result,'index.html'+(play==='bad'?'':'?play='+play));
}
console.log('Lumo Life care, sleep, shop, rewards, account isolation and sign-in return passed.');
function node(){return {children:[],dataset:{},style:{},classList:{add(){},remove(){}},append(b){this.children.push(b)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(){},removeEventListener(){},focus(){},scrollIntoView(){},isConnected:true}}
for(const lang of ['fa','en','de']){
 const modal=node(),nodes={},q=s=>nodes[s]??=node(),key=lang+'-';
 modal.open=true;modal.querySelector=q;
 const buttons=(id,names)=>names.map(n=>{const b=q('[data-'+id+'='+n+']');b.dataset[id]=n;return b});
 const care=buttons('care',['food','pet','sleep']),tabs=buttons('tab',['item','skin','room']);
 modal.querySelectorAll=s=>s==='[data-care]'?care:tabs;
 q('canvas').getContext=()=>new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(obj,p)=>obj[p]??(()=>{})});
 let draw,back=false;
 Object.assign(env,{performance:{now:()=>1},Image:class{},matchMedia:()=>({matches:false}),addEventListener(){},removeEventListener(){},document:{createElement:node},cancelAnimationFrame(){},requestAnimationFrame:f=>{draw=f;return 1},confirm:()=>true});
 life.reward(key,'practice','test');life.mount(modal,lang,key,()=>back=true,()=>{});
 draw(100);care[0].onclick();assert(life.read(key).life.food>80);
 q('.ll-scene').onclick();assert(life.read(key).life.joy>80);
 care[2].onclick();assert(life.read(key).life.sleep);q('.ll-scene').onclick();assert(!life.read(key).life.sleep);
 tabs[0].onclick();q('.ll-shop').children[0].onclick();draw(600);
 assert.equal(life.read(key).coins,1);assert(life.read(key).life.on.includes(0));
 q('.ll-back').onclick();assert(back);
}
console.log('Simulated controls, drawing, shopping and exit passed in FA, EN and DE.');

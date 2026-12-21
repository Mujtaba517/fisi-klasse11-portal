const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('lumo-adventure.js','utf8');
const env={window:{}};
vm.runInNewContext(src,env);
const {build,tick}=env.window.LumoAdventure;
for(let level=0;level<12;level++){
 const g=build(level),gap=[25,45,15,10,5,-5,30,5,-5,10,10,0][level];
 assert.equal(g.loot.filter(o=>o.star).length,3);
 for(let i=0;i<3600&&!g.result;i++){
  const p=g.platforms.find(p=>g.x>=p.x-11&&g.x<p.x+p.w+11);
  if(g.ground&&p&&p.x+p.w-g.x<=gap&&p!==g.platforms.at(-1))g.buffer=.13;
  tick(g,1,1/120);
 }
 assert.equal(g.result,'won',String(level));
 assert.equal(g.stars,3);assert.equal(g.lives,3);assert(g.coins>0);
 const score=g.coins;tick(g,1,1/120);assert.equal(score,g.coins);
}
const g=build(0);
g.x=g.platforms.find(p=>p.check).x+70;tick(g,0,1/120);assert(g.spawn>100);
for(let n=2;n>=0;n--){g.y=520;tick(g,0,1/120);assert.equal(g.lives,n);if(n)assert.equal(g.x,g.spawn)}
assert.equal(g.result,'lost');
console.log('All 12 levels cleared with three stars. Checkpoint and loss passed.');
function node(){
 const listeners={};
 return {children:[],dataset:{},style:{},classList:{add(){},remove(){}},addEventListener(k,f){listeners[k]=f},emit(k,e){listeners[k]?.(e)},
  append(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){},setAttribute(){},setPointerCapture(){},querySelector(){return this.children[0]},querySelectorAll(){return this.children}};
}
for(const lang of ['fa','en','de']){
 const modal=node(),nodes={},q=s=>nodes[s]??=node(),keys=['left','right','jump'].map(key=>({...node(),dataset:{key}}));
 modal.querySelector=q;modal.open=true;q('.la-controls').children=keys;
 const canvas=q('canvas'),panel=q('.la-panel');
 canvas.isConnected=true;canvas.getBoundingClientRect=()=>({width:370,height:345});
 canvas.getContext=()=>new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(obj,p)=>obj[p]??(()=>{})});
 const storage=new Map(),win=node();let frame,returned=false;
 const mock={window:win,AbortController,document:{...node(),createElement:node},performance:{now:()=>0},devicePixelRatio:2,
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},Image:class{},ResizeObserver:class{observe(){}disconnect(){}},
  requestAnimationFrame:cb=>{frame=cb;return 1},cancelAnimationFrame(){}};
 vm.runInNewContext(src,mock);
 const key='user-lumo-adventure-v1';
 storage.set(key,JSON.stringify({coins:20,open:0,owned:[0]}));
 win.LumoAdventure.mount(modal,lang,'user-',()=>returned=true);
 frame(0);panel.children.at(-1).onclick();panel.children[1].children[1].onclick();
 assert.equal(JSON.parse(storage.get(key)).coins,15);
 assert.equal(JSON.parse(storage.get(key)).skin,1);
 panel.children.at(-1).onclick();panel.children.find(x=>x.className==='la-main').onclick();
 for(const [i,b] of keys.entries())b.emit('pointerdown',{pointerId:i,preventDefault(){}});
 frame(30);assert(panel.hidden);win.emit('keydown',{code:'KeyP',preventDefault(){}});assert(!panel.hidden);
 win.emit('keydown',{code:'KeyP',preventDefault(){}});assert(panel.hidden);
 win.emit('blur');assert(!panel.hidden);q('.la-back').onclick();assert(returned);
}
console.log('Simulated mobile input, pause, shop, account storage and exit passed in DE, FA and EN.');

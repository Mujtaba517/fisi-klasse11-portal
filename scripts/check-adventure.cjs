const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('lumo-adventure.js','utf8');
const env={atob,window:{}};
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
 const mock={atob,window:win,AbortController,document:{...node(),createElement:node},performance:{now:()=>0},devicePixelRatio:2,
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},Image:class{},ResizeObserver:class{observe(){}disconnect(){}},
  requestAnimationFrame:cb=>{frame=cb;return 1},cancelAnimationFrame(){}};
 const tones=[];let cries=0,stops=0;
 const param={setValueAtTime(){},exponentialRampToValueAtTime(){}};
 mock.AudioContext=class{
  sampleRate=44100;currentTime=0;
  createOscillator(){return {frequency:{...param,setValueAtTime(v){tones.push(v)}},connect(){},start(){},stop(){}}}
  createGain(){return {gain:param,connect(){}}}
  createBuffer(ch,n){return {getChannelData:()=>new Float32Array(n)}}
  createBufferSource(){return {connect(){},start(){cries++},stop(){stops++}}}
  close(){}
 };
 vm.runInNewContext(src,mock);
 const key='user-lumo-adventure-v1';
 storage.set(key,JSON.stringify({coins:20,open:0,owned:[0]}));
 win.LumoAdventure.mount(modal,lang,'user-',()=>returned=true);
 frame(0);panel.children.at(-1).onclick();panel.children[1].children[1].onclick();
 assert.equal(JSON.parse(storage.get(key)).coins,15);
 assert.equal(JSON.parse(storage.get(key)).skin,1);
 panel.children.at(-1).onclick();panel.children.find(x=>x.className==='la-main').onclick();
 const tap=()=>{keys[2].emit('pointerdown',{pointerId:8,preventDefault(){}});keys[2].emit('pointerup',{pointerId:8})};
 const up=repeat=>win.emit('keydown',{code:'ArrowUp',repeat,preventDefault(){}});
 if(lang==='fa')tap();else up(false);
 frame(16);up(true);frame(32);
 assert.equal(tones.filter(x=>x===695).length,0);
 if(lang==='fa')tap();else{win.emit('keyup',{code:'ArrowUp'});up(false)}
 frame(48);assert.equal(tones.filter(x=>x===695).length,1);
 for(let t=64;t<=1400;t+=16)frame(t);
 for(const [i,b] of keys.entries())b.emit('pointerdown',{pointerId:i,preventDefault(){}});
 frame(1430);assert(panel.hidden);win.emit('keydown',{code:'KeyP',preventDefault(){}});assert(!panel.hidden);
 win.emit('keydown',{code:'KeyP',preventDefault(){}});assert(panel.hidden);
 if(lang==='fa')q('.la-sound').onclick();
 win.emit('keydown',{code:'ArrowRight',preventDefault(){}});
 for(let now=16;now<2000;now+=16)frame(now);
 assert.equal(cries,lang==='fa'?0:1);
 if(lang!=='fa'){q('.la-sound').onclick();assert.equal(stops,1)}
 win.emit('blur');assert(!panel.hidden);q('.la-back').onclick();assert(returned);
}
console.log('Simulated mobile input, pause, shop, account storage and exit passed in DE, FA and EN.');
for(const cause of ['fall','burn']){
 const level=build(0),events=[],step=()=>tick(level,0,1/120,e=>events.push(e));
 const trap=level.hazards[0];
 function damage(){
  if(cause==='fall')level.y=510;
  else{level.x=trap.x;level.y=trap.y}
  step();
 }
 damage();step();
 assert.equal(level.lives,2);
 assert.deepEqual(events,[cause]);
 level.lives=1;level.safe=0;damage();step();
 assert.equal(level.result,'lost');
 assert.deepEqual(events,[cause,cause]);
 const mock={sampleRate:48000,createBuffer(ch,n){const samples=new Float32Array(n);return {getChannelData:()=>samples}}};
 const pcm=env.window.LumoAdventure.makeMeow(mock,cause).getChannelData(0);
 assert(cause==='burn'?pcm.length>23000:pcm.length<23000);
 assert(pcm.every(x=>Number.isFinite(x)&&Math.abs(x)<1));
 assert(pcm.some(x=>Math.abs(x)>.1));
 assert(Math.abs(pcm[0])+Math.abs(pcm.at(-1))<.001);
}
console.log('Meow events and audio waveform verified for falls, fire and final lives.');
{
 const {requestJump}=env.window.LumoAdventure;
 for(const delay of [0,1,24,51,70]){
  const player=build(0),jumps=[];
  const step=()=>tick(player,0,1/120,e=>jumps.push(e));
  requestJump(player);
  for(let i=0;i<delay;i++)step();
  requestJump(player);step();step();
  assert.deepEqual(jumps,[430,695]);
  assert(player.vy<0);
  requestJump(player);
  let minY=player.y;
  for(let i=0;i<220&&!player.ground;i++){step();minY=Math.min(minY,player.y)}
  assert(minY>=102 && minY<198);
  assert.deepEqual(jumps,[430,695]);
  assert(player.ground && player.airJump);
  requestJump(player);step();requestJump(player);step();
  assert.deepEqual(jumps,[430,695,430,695]);
 }
}

{
 const final=build(0),sounds=[];
 final.x=final.goal;
 for(let i=0;i<4;i++)tick(final,0,1/120,e=>sounds.push(e));
 assert.deepEqual(sounds,['win']);
 const mock={createBuffer(ch,n,rate){assert.equal(rate,22050);const samples=new Float32Array(n);return {getChannelData:()=>samples}}};
 const win=env.window.LumoAdventure.makeMeow(mock,'win').getChannelData(0);
 assert(win.length<21000 && win.some(v=>Math.abs(v)>.1));
 console.log('Single happy meow at the gate passed.');
}

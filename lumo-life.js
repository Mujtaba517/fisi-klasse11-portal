'use strict';
window.LumoLife=(()=>{
 const keyFor=k=>k+'lumo-adventure-v1';
 const clamp=n=>Math.min(100,Math.max(0,n));
 const rooms=[0,5,12,22],prices=[4,7,10,14];
 function read(key,now=Date.now()){
  let raw={};
  try{raw=JSON.parse(localStorage.getItem(keyFor(key)))||{}}catch{}
  const d={coins:0,best:{},stars:{},owned:[0],skin:0,open:0,mute:false,...raw};
  d.life={at:now,food:64,joy:65,energy:65,sleep:false,until:0,room:0,rooms:[0],items:[],on:[],lessons:{},practice:{},...d.life};
  return d;
 }
 function save(key,d){
  try{localStorage.setItem(keyFor(key),JSON.stringify(d));return true}catch{return false}
 }
 function advance(l,now){
  const sec=Math.max(0,(now-l.at)/1000);
  l.food=Math.max(15,l.food-sec/1080);
  l.joy=Math.max(20,l.joy-sec/1500);
  const rest=l.sleep?Math.min(sec,Math.max(0,((l.until||l.at)-l.at)/1000,(100-l.energy)/2)):0;
  l.energy=Math.max(15,clamp(l.energy+rest*2-(sec-rest)/1440));
  if(l.sleep&&now>=(l.until||0)&&l.energy+1e-6>=100-(sec-rest)/1440)l.sleep=false;
  l.at=now;
 }
 function care(l,action,now=Date.now()){
  advance(l,now);
  if(action==='sleep'){l.sleep=!l.sleep;l.until=l.sleep?now+Math.max(6000,(100-l.energy)*500):0;return}
  if(l.sleep)return;
  if(action==='food'){l.food=clamp(l.food+25);l.joy=clamp(l.joy+4)}
  if(action==='pet')l.joy=clamp(l.joy+18);
 }
 function reward(key,type,id,now=new Date()){
  const d=read(key),l=d.life,day=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-');
  const lesson=type==='lesson',log=lesson?l.lessons:l.practice;
  if(lesson?log[id]:log[id]===day)return 0;
  log[id]=day;const amount=lesson?3:5;d.coins+=amount;
  return save(key,d)?amount:0;
 }
 function buy(d,kind,i){
  const l=d.life;
  const [values,owned]=kind==='room'?[rooms,l.rooms]:kind==='item'?[prices,l.items]:[LumoAdventure.costs,d.owned];
  if(!Number.isInteger(i)||values[i]===undefined)return false;
  if(!owned.includes(i)){
   if(d.coins<values[i])return false;
   d.coins-=values[i];owned.push(i);
  }
  if(kind==='item')l.on=l.on.includes(i)?l.on.filter(n=>n!==i):l.on.concat(i);
  else if(kind==='room')l.room=i;
  else d.skin=i;
  return true;
 }
 const palettes=[
  ['#fff0c7','#f4bd87','#a55e45','#6dbbb5','#32746a','#b4eaf0','#fff2c2'],
  ['#fff0e7','#f7b19c','#aa5c50','#de7776','#97445b','#ffd2be','#ffb478'],
  ['#e1faf7','#88ccc8','#536f7e','#428faa','#235681','#6ecbef','#fff8cd'],
  ['#514773','#332e58','#27203f','#967ac5','#583b80','#1c2954','#ac8cc6']
 ];
 function draw(c,d,cat,t,event='',age=4){
  const l=d.life,r=l.room,p=palettes[r],night=r===3||l.sleep,has=i=>l.on.includes(i),pi=Math.PI,ta=pi*2;
  const grad=(y,h,a,b)=>{const u=c.createLinearGradient(0,y,0,y+h);u.addColorStop(0,a);u.addColorStop(1,b);return u};
  const shape=(color,fn)=>{c.beginPath();fn();c.fillStyle=color;c.fill()};
  const ellipse=(x,y,w,h,color,angle=0)=>shape(color,()=>c.ellipse(x,y,w,h,angle,0,ta));
  const box=(x,y,w,h,rad,color)=>shape(color,()=>c.roundRect(x,y,w,h,rad));
  const stroke=(color,width,fn)=>{c.beginPath();fn();c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke()};
  const spark=(x,y,s,color)=>{ellipse(x,y,s*.22,s,color);ellipse(x,y,s,s*.22,color)};
  const heart=(x,y,s,color)=>shape(color,()=>{c.moveTo(x,y+s);c.bezierCurveTo(x-2*s,y-s*.2,x-s*.6,y-s*1.35,x,y-s*.48);c.bezierCurveTo(x+s*.65,y-s*1.35,x+2*s,y-s*.2,x,y+s)});
  box(0,0,760,440,0,grad(0,352,p[0],p[1]));
  for(let i=0;i<760;i+=42){box(i,0,6,330,0,'#ffffff14');for(let j=25;j<310;j+=60)spark(i+23,j,4,'#ffffff53')}
  box(0,300,760,140,0,grad(300,140,p[1],p[2]));
  for(let i=0;i<5;i++){
   const y=310+i*30;box(0,y,760,2,0,'#63341c28');box(0,y+2,760,1,0,'#fffada77');
   for(let j=0;j<4;j++)box(j*240+(i%2)*120,y,2,30,0,'#63341c28');
  }
  box(0,278,760,27,0,p[2]);box(0,277,760,7,0,'#fff0cb');box(0,303,760,3,0,'#6e31194a');
  // Arched window and a different view for each room.
  box(40,25,218,238,[109,109,9,9],p[2]);box(43,18,212,237,[106,106,9,9],'#fff4d8');
  c.save();c.beginPath();c.roundRect(55,30,188,212,[94,94,0,0]);c.clip();
  box(55,30,188,212,0,grad(30,210,night?'#192d57':p[5],night?'#867bac':p[6]));
  ellipse(177,96,39,39,'#fff8cf44');ellipse(177,96,26,26,'#fff4ac');
  if(night){
   ellipse(187,88,24,24,'#3b4873');
   for(let i=0;i<19;i++)spark(65+i*47%174,50+i*29%100,2+Math.sin(t+i),'#fff4ac');
  }else for(let i=0;i<4;i++){const x=62+(i*83+t*3)%230,y=92+i*23;ellipse(x,y,34,8,'#fffdf5');ellipse(x-4,y-5,15,12,'#fffdf5')}
  if(r===2){
   box(55,164,188,83,0,'#409fa9');
   for(let i=0;i<17;i++)box(55+i*77%170,169+i*17%70,15,2,1,'#c7ffff99');
   shape('#fffde7',()=>{c.moveTo(117,182);c.lineTo(140,138);c.lineTo(140,182)});
   box(114,185,42,6,3,'#c76247');
  }else if(r===3){
   for(let i=0;i<9;i++){let x=52+i*23,y=146+i*47%63;box(x,y,24,120,0,i%2?'#433d6c':'#26284f');for(let j=0;j<5;j++)box(x+6,y+9+j*16,6,7,1,j%2?'#faac7e':'#fbe4a9')}
  }else{
   ellipse(90,250,124,99,night?'#343a67':r?'#ef9379':'#86bd86');ellipse(204,258,109,77,night?'#273856':r?'#cc695d':'#4a9784');
   for(let i=0;i<7;i++){const x=53+i*31,y=198+i*23%36;box(x,y,4,50,1,'#77534a');ellipse(x,y,21,32,night?'#243354':r?'#f8a6ab':'#387760')}
  }
  c.restore();
  box(143,31,10,214,3,'#fff2d5');box(52,140,195,9,3,'#fff2d5');box(27,245,242,14,7,'#fff3d4');
  // Shelf with books and a trailing plant.
  box(514,127,231,15,5,p[2]);box(510,122,235,8,4,'#ffdea6');
  for(let i=0;i<6;i++){
   const x=533+18*i,h=42+(i*13)%31;
   box(x,122-h,17,h,4,['#40817a','#f7ae4f','#e37760','#fce0a7','#33546b','#87b7a3'][i]);
   box(x+3,130-h,11,3,1,'#fff2c390');box(x+3,112,11,2,1,'#fff2c390');
  }
  function plant(x,y,s){
   c.save();c.translate(x,y);c.scale(s,s);
   for(let j=-2;j<=2;j++){
    const a=j*.48+Math.sin(t*1.8+j)*.045;
    ellipse(43*Math.sin(a),-40-44*Math.cos(a),13,37,j%2?'#3e8069':'#66a571',a);
   }
   box(-29,-47,58,47,[4,4,17,17],grad(-47,47,'#de825a','#b05140'));box(-34,-50,68,12,4,'#faad77');
   ellipse(-10,-21,4,4,'#523d38');ellipse(10,-21,4,4,'#523d38');
   stroke('#523d38',2,()=>c.arc(0,-18,5,0,pi));c.restore();
  }
  plant(689,122,.78);plant(65,332,1.14);
  box(578,251,154,73,10,p[2]);box(568,242,174,18,8,'#ffcf94');box(589,268,132,38,7,'#ffffff28');ellipse(655,286,6,6,'#ffe095');
  if(has(0)){
   box(608,201,8,42,3,'#85443b');box(591,237,42,6,3,'#79453b');
   const glow=c.createRadialGradient(612,210,1,612,210,82);glow.addColorStop(0,'#fff7b2c9');glow.addColorStop(1,'#ffc46000');ellipse(612,210,82,82,glow);
   box(579,167,66,42,[29,29,6,6],'#ffce65');ellipse(612,207,33,6,'#fff2b7');
  }
  if(has(1)){
   ellipse(696,215,34,28,'#b3f6ffd4');ellipse(696,224,29,17,'#58bdc1');
   const x=696+8*Math.sin(t*1.5);ellipse(x,223,10,6,'#ff9651');ellipse(x-10,223,4,6,'#ffa56b');ellipse(x+5,222,2,2,'#483339');
   ellipse(696,194,24,5,'#e1ffff');ellipse(706,212-7*Math.cos(t*2),3,3,'white');
  }
  if(has(2)){
   stroke('#815742',3,()=>{c.moveTo(0,3);c.quadraticCurveTo(380,123,760,3)});
   for(let i=0;i<16;i++){const u=(i+.5)/16,x=u*760,y=14+240*u*(1-u);ellipse(x,y,13,13,'#fff6bd50');ellipse(x,y,6,8,i%2?'#fff5b0':'#ffb48c')}
  }
  ellipse(380,365,286,63,'#623c332b');ellipse(380,357,285,63,p[4]);ellipse(380,354,277,57,'#fff0c8');ellipse(380,354,269,53,p[3]);
  for(let i=0;i<22;i++)spark(380+248*Math.cos(i*ta/22),354+43*Math.sin(i*ta/22),5,'#fff2c28f');
  if(has(3)){
   for(const i of [-1,1]){ellipse(564+i*14,289,11,35,'#fdf0dc',i*.2);ellipse(564+i*14,286,5,20,'#f7b79f',i*.2)}
   ellipse(564,347,34,28,'#fae3cf');ellipse(564,317,39,31,'#fff2e1');
   for(const i of [-1,1])ellipse(564+i*14,316,3,5,'#563c3a');heart(564,325,4,'#ed907a');box(538,341,52,10,4,p[4]);
  }
  if(l.sleep)box(0,0,760,440,0,'#14234469');
  const happy=event==='pet'&&age<1.6,eating=event==='food'&&age<1.9;
  const bob=l.sleep?Math.sin(t*2)*2:happy?-12*Math.abs(Math.sin(age*7)):Math.sin(t*2.7)*3;
  const skin=d.skin,coat=LumoAdventure.outfits[skin],fur=grad(-150,145,'#ffebc5','#e8a466');
  ellipse(370,359,101,15,'#471c3238');
  c.save();c.translate(371,355);
  const wag=Math.sin(t*(happy?10:2))*13;
  stroke('#e8ad73',27,()=>{c.moveTo(-44,-22);c.bezierCurveTo(-150,6,-151,-87+wag,-108,-79+wag)});
  ellipse(-109,-79+wag,15,14,'#ffdfaf');
  for(let i of [-1,1]){
   ellipse(i*47,-24,33,35,fur);ellipse(i*48,-3,25,14,'#ffe4b9');
   for(let j=-1;j<2;j++)ellipse(i*48+j*10,3,6,6,'#f5c48e');
  }
  c.translate(0,bob);ellipse(0,-67,66,66,fur);ellipse(0,-69,61,61,coat);ellipse(0,-59,37,43,'#ffebc4');
  heart(0,-58,15,coat);
  for(const i of [-1,1]){
   const y=eating?-92+Math.cos(age*14)*4:happy?-72+12*i*Math.sin(age*8):-49;
   const x=i*(eating?27:46);
   stroke('#efb87e',29,()=>{c.moveTo(i*48,-89);c.quadraticCurveTo(i*69,-68,x,y)});
   ellipse(x,y,18,17,'#ffe2b4');
  }
  c.save();c.translate(0,-103+(eating?6*Math.sin(age*13):l.sleep?10:0));c.rotate(l.sleep ? .16:happy ? .13*Math.sin(age*8):.026*Math.sin(t*1.6));
  if(cat?.width){
   c.save();c.translate(-148,-174);c.scale(.69,.69);c.beginPath();c.moveTo(20,0);c.lineTo(410,0);c.lineTo(410,191);c.lineTo(314,210);c.quadraticCurveTo(276,260,184,253);c.lineTo(124,244);c.lineTo(40,200);c.closePath();c.clip();c.drawImage(cat,0,0,414,480);c.restore();
  }else{
   for(let i of [-1,1])ellipse(i*57,-120,25,47,fur,i*.45);
   ellipse(0,-71,86,72,'#fbd298');for(let i of [-1,1])ellipse(i*32,-64,12,16,'#3f3727');heart(0,-50,6,'#ee9482');
  }
  if(l.sleep){
   c.save();c.translate(2,-63);c.rotate(-.24);
   for(let i of [-1,1]){ellipse(i*32,0,39,25,coat);stroke('#fff5da',4,()=>c.arc(i*32,-6,12,.2,pi-.2))}
   c.restore();
  }else if(skin){
   box(-45,-162,94,38,[32,32,4,4],coat);box(-53,-132,110,13,6,coat);ellipse(2,-163,12,12,'#ffe1a3');spark(2,-143,10,'#fff4bd');
  }
  c.restore();
  if(eating){
   const y=-94+Math.sin(age*13)*4;
   ellipse(0,y,32,9,'#fff3cf');for(let i=-1;i<=1;i++)ellipse(i*13,y-4,9,7,'#ae6944');
   box(-32,y,64,23,[3,3,18,18],'#ef7256');heart(0,y+11,6,'#fff6c4');
  }
  if(l.sleep){
   box(-95,-74,190,88,[40,40,22,22],p[4]);box(-94,-72,188,22,11,p[3]);
   for(let i=-3;i<=3;i++)spark(i*23,-21,7,'#fff0b5');
  }
  c.restore();
  if(happy||eating)for(let i=0;i<5;i++)heart(279+i*48,169-age*54+18*Math.sin(i*4),8+i%3*3,'#f36179');
  if(l.sleep){c.font='bold 27px sans-serif';c.fillStyle='#fff7d9';for(let i=0;i<3;i++)c.fillText('z',454+i*21,174-i*24+5*Math.sin(t*2+i))}
 }
 function mount(modal,lang,key,back,adventure){
  const pos=lang==='fa'?1:lang==='en'?2:0,T=(...a)=>a[pos];
  const feed=T('Füttern','غذا دادن','Feed'),pet=T('Streicheln','نوازش','Pet'),sleep=T('Schlafen','خواب','Sleep'),wake=T('Wecken','بیدار کردن','Wake up');
  const tabs={item:T('Einrichtung','وسایل اتاق','Furniture'),skin:T('Kleidung','لباس‌ها','Outfits'),room:T('Zimmer','اتاق‌ها','Rooms')};
  const names={
   item:[T('Leselampe','چراغ مطالعه','Reading lamp'),T('Goldfisch','ماهی طلایی','Goldfish'),T('Lichterkette','ریسهٔ نور','Fairy lights'),T('Kuschelhase','خرگوش عروسکی','Plush bunny')],
   room:[T('Wald','جنگل','Forest'),T('Kirschblüte','شکوفه‌ها','Blossoms'),T('Meer','دریا','Seaside'),T('Stadtnacht','شهر شبانه','City lights')],
   skin:[T('Wald','جنگل','Forest'),T('Kirsche','گیلاس','Cherry'),T('Zauber','جادو','Magic'),T('Ozean','اقیانوس','Ocean'),T('Beere','توت','Berry'),T('Mitternacht','نیمه‌شب','Midnight')]
  };
  const labels={food:T('Sättigung','سیری','Fullness'),joy:T('Freude','شادی','Joy'),energy:T('Energie','انرژی','Energy')};
  modal.dataset.panel='life';modal.classList.add('lumo-life');
  modal.innerHTML=`<div class="ll-top"><button class="ll-back">${T('Zurück','برگشت','Back')}</button><h2 id="modalTitle" dir="ltr">Lumo Life</h2><strong class="ll-coins"></strong></div>
   <div class="ll-stats">${Object.entries(labels).map(([id,name])=>`<label>${name} <span class="ll-${id}"></span><progress max="100" class="ll-meter-${id}"></progress></label>`).join('')}</div>
   <button class="ll-scene" aria-label="${pet}"><canvas width="1520" height="880"></canvas></button>
   <div class="ll-message" role="status"></div>
   <div class="ll-tools"><button data-care="food">🍲 ${feed}</button><button data-care="pet">💗 ${pet}</button><button data-care="sleep"></button></div>
   <div class="ll-tabs">${Object.entries(tabs).map(([id,name])=>`<button data-tab="${id}" aria-expanded="false">${name}</button>`).join('')}</div>
   <section hidden class="ll-shop"></section>
   <details class="ll-help"><summary>${T('Wie bekomme ich Münzen?','چطور سکه بگیرم؟','How do I earn coins?')}</summary>
   <p>${T('Markiere eine Lektion erstmals als gelesen (+3). Schließe eine Übungsrunde mit mindestens einem Treffer ab (+5 je Auswahl und Übungsart pro Tag). Gewinne in Lumo Adventure weitere Münzen.','هر درس را برای اولین بار خوانده علامت بزن تا ۳ سکه بگیری. دور تمرین را با حداقل یک پاسخ درست تمام کن تا ۵ سکه بگیری، روزی یک بار برای هر نوع تمرین و انتخاب. با بردن مراحل Adventure هم سکه می‌گیری.','Mark a lesson as read for the first time (+3). Finish a practice round with at least one correct answer (+5 per selection and practice type each day). Win Adventure levels for more coins.')}</p>
   <button class="ll-play" dir="ltr">▶ Lumo Adventure</button></details><div class="ll-alert" role="alert"></div>`;
  const q=s=>modal.querySelector(s),all=s=>modal.querySelectorAll(s);
  const scene=q('.ll-scene'),ctx=q('canvas').getContext('2d'),img=new Image(),shop=q('.ll-shop');
  img.src='assets/mascot/cat.webp';ctx.scale(2,2);
  let d=read(key),event='',since=-5000,frame,last=-1000,stopped=false,tab='',lastState='';
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const sync=()=>{d=read(key);advance(d.life,Date.now())};
  const persist=()=>{q('.ll-alert').textContent=save(key,d)?'':T('Speichern nicht möglich.','امکان ذخیره نیست.','Could not save.')};
  function update(force=false){
   const l=d.life;
   const state=[l.sleep,Math.round(l.food),Math.round(l.energy),Math.round(l.joy),d.coins,Math.ceil(Math.max(0,l.until-l.at)/1000)].join(',');
   if(!force&&state===lastState)return;lastState=state;
   q('.ll-coins').textContent='🪙 '+d.coins;
   for(const k in labels){
    const value=Math.round(l[k]);q('.ll-'+k).textContent=value+'%';q('.ll-meter-'+k).value=value;
   }
   q('[data-care=food]').disabled=q('[data-care=pet]').disabled=l.sleep;
   q('[data-care=sleep]').textContent=l.sleep?'☀️ '+wake+' · '+Math.ceil(Math.max(0,l.until-l.at)/1000):'🌙 '+sleep;
   scene.setAttribute('aria-label',l.sleep?wake:pet);
   const msg=q('.ll-message');
   if(l.sleep)msg.textContent=T('Pssst … Lumo träumt.','هیس… لوما خواب می‌بیند.','Shh… Lumo is dreaming.');
   else if(event==='food')msg.textContent=T('Mmm, lecker!','به‌به، چه خوشمزه!','Mmm, delicious!');
   else if(event==='pet')msg.textContent=T('Schnurr … das tut gut!','میو… چقدر خوبه!','Purr… that feels nice!');
   else if(event==='sleep')msg.textContent=T('Wieder wach!','بیدار شدم!','Wide awake!');
   else msg.textContent=l.food<36?T('Ich habe Hunger.','گرسنه‌ام.','I’m hungry.'):l.energy<35?T('Zeit für ein Nickerchen.','وقت یک چرت کوتاهه.','Time for a nap.'):l.joy<40?T('Kuschelzeit?','نازم می‌کنی؟','Cuddle time?'):T('Schön, dass du da bist!','خوشحالم که اینجایی!','So happy you’re here!');
  }
  function interact(action){
   sync();care(d.life,action);event=action;since=performance.now();persist();update(true);
  }
  function showShop(){
   shop.replaceChildren();shop.hidden=!tab;
   all('[data-tab]').forEach(b=>b.setAttribute('aria-expanded',String(tab===b.dataset.tab)));
   if(!tab)return;
   const l=d.life,costs=tab==='item'?prices:tab==='room'?rooms:LumoAdventure.costs;
   const owned=tab==='item'?l.items:tab==='room'?l.rooms:d.owned;
   names[tab].forEach((name,i)=>{
    const active=tab==='item'?l.on.includes(i):tab==='room'?l.room===i:d.skin===i;
    const b=document.createElement('button'),have=owned.includes(i);
    const icon=tab==='item'?['💡','🐠','✨','🐇'][i]:tab==='room'?['🌳','🌸','🌊','🌃'][i]:'';
    b.textContent=icon+' '+name+' '+(active?'✓':have?'':('🪙 '+costs[i]));
    b.disabled=!have&&d.coins<costs[i];b.setAttribute('aria-pressed',String(active));
    if(tab==='skin')b.style.borderInlineStart='8px solid '+LumoAdventure.outfits[i];
    b.onclick=()=>{
     sync();
     if(!have&&!confirm(name+' · '+costs[i]+' 🪙\n'+T('Kaufen?','خریداری شود؟','Buy this?')))return;
     if(buy(d,tab,i)){persist();event='';update(true)}
     showShop();
    };
    shop.append(b);
   });
  }
  all('[data-tab]').forEach(b=>b.onclick=()=>{sync();tab=tab===b.dataset.tab?'':b.dataset.tab;showShop();if(tab)shop.scrollIntoView({block:'nearest'})});
  all('[data-care]').forEach(b=>b.onclick=()=>interact(b.dataset.care));
  scene.onclick=()=>interact(d.life.sleep?'sleep':'pet');
  function storage(e){if(e.key===keyFor(key)){sync();update(true);showShop()}}
  window.addEventListener('storage',storage);
  function stop(){
   if(stopped)return;stopped=true;cancelAnimationFrame(frame);
   window.removeEventListener('storage',storage);modal.removeEventListener('close',stop);modal.removeEventListener('cancel',exit);modal.classList.remove('lumo-life');
  }
  function exit(e){e?.preventDefault();stop();back()}
  q('.ll-back').onclick=exit;
  q('.ll-play').onclick=()=>{stop();adventure()};
  modal.addEventListener('close',stop);modal.addEventListener('cancel',exit);
  function loop(now){
   if(!modal.open||!scene.isConnected){stop();return}
   if(now-last>=(reduced?250:1000/30)){
    last=now;const age=(now-since)/1000,asleep=d.life.sleep;
    advance(d.life,Date.now());
    if(asleep&&!d.life.sleep){event='sleep';since=now;persist()}
    else if(age>2.2&&event){event='';lastState=''}
    update();
    draw(ctx,d,img.complete&&img.naturalWidth?img:null,reduced?0:now/1000,event,reduced ? .6:age);
   }
   frame=requestAnimationFrame(loop);
  }
  sync();persist();update();frame=requestAnimationFrame(loop);modal.scrollTop=0;q('.ll-back').focus({preventScroll:true});
 }
 return {mount,read,advance,care,buy,reward,draw};
})();

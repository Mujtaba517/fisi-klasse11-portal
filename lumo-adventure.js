'use strict';
window.LumoAdventure=(()=>{
 const worlds=[
 ['Sonnenwald','جنگل آفتابی','Sunlit woods','#56c9c4','#fff4ba','#8ecda0','#439a80','#175c51','#95db65','#ffdb72'],
 ['Lichterstadt','شهر چراغ‌ها','Neon city','#25255e','#ed8caa','#66558c','#463f76','#292c54','#82edef','#ffc873'],
 ['Koralleninsel','جزیرهٔ مرجانی','Coral isle','#38bfe2','#fff6cb','#64ccd5','#209da8','#a05e49','#ffd88a','#fff6bb'],
 ['Sternengipfel','قلهٔ ستاره‌ها','Star summit','#414897','#ffcbcd','#a59ed9','#767cc4','#344478','#e1fbff','#faffff']
 ];
 const outfits=['#1b886b','#ed635c','#6453ce','#248cce','#a43663','#1a394f'];
 const costs=[0,5,10,16,24,32];
 const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)),tau=2*Math.PI;
 // A voiced nasal onset opens into a brighter vowel and rounds off as the pitch drops.
 function makeMeow(ac,burn){
  const duration=burn ? .51 : .69, rate=ac.sampleRate;
  const buffer=ac.createBuffer(1,Math.ceil(duration*rate),rate),samples=buffer.getChannelData(0);
  let phase=0;
  const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
  for(let i=0;i<samples.length;i++){
   const t=i/rate,u=t/duration;
   const open=smooth((u-.09)/.27),round=smooth((u-.48)/.46);
   const hz=(burn?1.14:1)*(485+242*smooth(u/.29)-355*smooth((u-.28)/.71)+9*Math.sin(t*56)+3*Math.sin(t*132));
   phase+=tau*hz/rate;
   const f1=520+660*open-550*round,f2=2800-710*open-880*round;
   let voice=.43*Math.sin(phase);
   for(let h=2;h<=8;h++){
    const f=h*hz;
    const gain=.055/h+.31*Math.exp(-(((f-f1)/390)**2))+.18*Math.exp(-(((f-f2)/510)**2));
    voice+=gain*Math.sin(h*phase+.3*h)*(.18+.82*open);
   }
   samples[i]=.38*voice*smooth(u/.055)*(1-smooth((u-.63)/.37))*(.47+.53*open);
  }
  return buffer;
 }
 function build(level){
  const world=Math.floor(level/3),stage=level%3,platforms=[],loot=[],hazards=[];
  const total=9+2*stage+world,heights=[0,-44,-8,-68,-18,0,-54,-80,-30,0,-28,-70,-24,0];
  let x=0;
  for(let i=0;i<total;i++){
   const end=i===total-1,check=i===Math.floor(total/2);
   const y=340+(!i||end||check?0:heights[(i+stage*3+world)%heights.length]);
   const w=!i||end?310:check?245:184+((i*37+level*21)%83);
   const spring=world===2&&i%4===2&&!end&&!check;
   platforms.push({x,y,w,check,spring});
   if(i&&!end){
    const danger=!check&&!spring&&i>1&&(i+stage)%(world===1?2:3)===0;
    if(danger)hazards.push({x:x+55,y,range:world===1?20:world===3?12:0});
    const star=[2,Math.floor(total/2),total-2].includes(i);
    if(star)loot.push({x:x+w/2,y:y-(danger?111:84),star:true});
    else for(let j=-1;j<=1;j++)loot.push({x:x+w/2+j*42,y:y-(danger?105:45)+Math.abs(j)*13});
   }
   x+=w;
   if(!end)x+=52+((level*19+i*23)%40)+stage*10+world*4;
  }
  return {level,world,stage,platforms,loot,hazards,goal:x-110,width:x,elapsed:0,coins:0,stars:0,lives:3,spawn:86,cam:0,
   x:86,y:340,vx:0,vy:0,ground:true,face:1,step:0,coyote:.1,buffer:0,airJump:true,queued:false,safe:0,particles:[],result:''};
 }
 const hazardX=(h,time)=>h.x+Math.sin(time*2.7)*h.range;
 function burst(g,x,y,color,n=9){
  for(let i=0;i<n;i++)g.particles.push({x,y,vx:Math.cos(i*2.4)*100,vy:-80+Math.sin(i*2.4)*92,life:.48,color});
 }
 function requestJump(g){
  if(g.buffer>0 && g.airJump && (g.ground||g.coyote>0))g.queued=true;
  g.buffer=.14;
 }
 function tick(g,dir,dt,sound=()=>{}){
  if(g.result)return;
  g.elapsed+=dt;g.safe-=dt;
  g.coyote=g.ground ? .105:Math.max(0,g.coyote-dt);
  g.buffer-=dt;
  if(g.buffer>0&&(g.coyote>0||g.airJump)){
   const second=g.coyote<=0;
   // Give even a rapid second tap extra lift without losing the cat above the screen.
   if(second){
    g.airJump=false;
    const boost=Math.max(625,-g.vy+135);
    g.vy=-Math.min(boost,Math.sqrt(3060*Math.max(0,g.y-102)));
   }else g.vy=-662;
   g.buffer=g.queued ? .14 : 0;g.queued=false;g.coyote=0;g.ground=false;
   sound(second?695:430);burst(g,g.x,g.y,second?'#a7faff':'#fff9ce',second?13:5);
  }
  const accel=(g.ground?(g.world===3?1200:2100):1150)*dt;
  g.vx+=clamp(dir*300-g.vx,-accel,accel);
  if(dir)g.face=dir;
  g.x=clamp(g.x+g.vx*dt,20,g.width-15);
  g.step+=Math.abs(g.vx)*dt*.057;
  const prev=g.y;
  g.vy+=1530*dt;g.y+=g.vy*dt;g.ground=false;
  for(const p of g.platforms){
   if(g.x<p.x-11||g.x>p.x+p.w+11||prev>p.y||g.y<p.y||g.vy<0)continue;
   g.y=p.y;g.vy=0;g.ground=true;g.airJump=true;
   if(p.check&&g.spawn<p.x){g.spawn=p.x+50;sound(810);burst(g,p.x+35,p.y-78,'#fff7b4')}
   if(p.spring&&Math.abs(g.x-p.x-p.w/2)<20){g.vy=-695;g.ground=false;g.coyote=0;sound(560)}
   break;
  }
  for(const o of g.loot){
   if(o.hit||Math.hypot(g.x-o.x,(g.y-34-o.y)*.72)>37)continue;
   o.hit=true;if(o.star)g.stars++;else g.coins++;
   sound(o.star?1200:930);burst(g,o.x,o.y,'#ffec75');
  }
  if(g.y>500||g.safe<=0&&g.hazards.some(h=>Math.abs(g.x-hazardX(h,g.elapsed))<29&&g.y>h.y-30&&g.y<h.y+55)){
   g.damage=g.y>500?'fall':'burn';
   sound(g.damage);g.lives--;
   if(!g.lives){g.result='lost';return}
   g.x=g.spawn;g.y=340;g.vx=g.vy=g.buffer=0;g.ground=true;g.queued=false;g.airJump=true;g.safe=1.35;
   burst(g,g.x,g.y-24,g.damage==='fall'?'#adfaff':'#ffaf62',16);g.cam=Math.max(0,g.x-150);
  }
  for(const p of g.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=350*dt}
  g.particles=g.particles.filter(p=>p.life>0);
  if(g.x>=g.goal&&g.ground){g.result='won';sound(1450)}
 }
 function paint(ctx,g,width,time,skin,cat,reduced=false,cry="Meow!"){
  if(reduced)time=0;
  const c=ctx,w=worlds[g.world],night=g.world===1,sea=g.world===2,snow=g.world===3;
  const path=(color,fn)=>{c.beginPath();fn();c.fillStyle=color;c.fill()};
  const oval=(x,y,a,b,color)=>path(color,()=>c.ellipse(x,y,a,b,0,0,tau));
  const box=(x,y,a,b,r,color)=>path(color,()=>c.roundRect(x,y,a,b,r));
  const line=(color,size,fn)=>{c.beginPath();fn();c.lineWidth=size;c.strokeStyle=color;c.lineCap='round';c.stroke()};
  const grad=(y,h,a,b)=>{const u=c.createLinearGradient(0,y,0,y+h);u.addColorStop(0,a);u.addColorStop(1,b);return u};
  const star=(x,y,r,color)=>path(color,()=>{for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,d=i%2?r*.49:r;c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}});
  const cam=g.cam;
  c.fillStyle=grad(0,350,w[3],w[4]);c.fillRect(0,0,width,460);
  const sx=width*.74-cam*.026,sy=100;
  for(let i=3;i>0;i--)oval(sx,sy,36+i*16,36+i*16,'#fffbd523');
  oval(sx,sy,38,38,w[9]);if(night)oval(sx+13,sy-10,32,32,'#615186');
  for(let i=0;i<27;i++){
   const x=((i*197+time*4-cam*.09)%(width+280)+width+280)%(width+280)-140,y=35+i*53%148;
   if(night||snow){star(x,y,2+i%4,'#fffde5ae');continue}
   if(i>6)break;
   oval(x,y,66,13,'#fffdf3aa');oval(x-24,y-10,29,21,'#fffdf3af');oval(x+11,y-13,25,24,'#fffdf3af');
  }
  // Distant details move more slowly than the playable scenery.
  const drift=(x,span)=>((x%span)+span)%span;
  if(snow){
   for(let band=0;band<3;band++){
    const ribbon=(x)=>64+band*14+Math.sin(x*.009+time*.33+band*.4)*24;
    path(grad(12,110,'#62ffe000','#8effd74d'),()=>{
     for(let x=-20;x<width+40;x+=20)c.lineTo(x,ribbon(x));
     for(let x=width+40;x>=-20;x-=20)c.lineTo(x,ribbon(x)-60);
    });
   }
  }else if(night){
   for(let i=0;i<3;i++){
    const x=drift(223*i+time*14-cam*.08,width+140)-70,y=70+i*26;
    oval(x,y,28,10,'#483867');box(x-12,y+5,23,11,4,'#352f59');
    line('#ffc483',2,()=>{c.moveTo(x-23,y);c.lineTo(x+23,y)});
    for(let k=-1;k<=1;k++)oval(x+k*7,y+10,1.8,2,'#8efaff');
   }
  }else{
   for(let i=0;i<5;i++){
    const x=drift(time*23-cam*.12+19*i,width+160)-70,y=86+Math.abs(2-i)*9;
    const flap=4*Math.sin(time*4+i);
    line('#26575d91',1.8,()=>{c.moveTo(x-8,y+flap);c.quadraticCurveTo(x-3,y-4,x,y+2);c.quadraticCurveTo(x+3,y-4,x+8,y+flap)});
   }
  }
  for(let j=0;j<2;j++){
   let off=cam*(.15+j*.19);
   for(let i=Math.floor(off/100)-2;i<off/100+width/100+3;i++){
    const x=i*100-off,y=166+j*69+Math.sin(i*14.37)*52;
    if(night){
     box(x,y,99,460-y,6,w[5+j]);box(x+14,y-15,24,20,3,w[5+j]);
     for(let k=0;k<6;k++)for(let m=0;m<4;m++)if((i*m+k*3+m)%5<2)box(x+12+m*21,y+12+k*26,8,13,2,k%2?'#ffcd8887':'#86f4ed75');
    }else if(snow){
     path(w[5+j],()=>{c.moveTo(x-180,460);c.lineTo(x,y-48);c.lineTo(x+170,460)});
     path('#e6f4ff',()=>{c.moveTo(x-40,y+24);c.lineTo(x,y-48);c.lineTo(x+38,y+24);c.lineTo(x+9,y+6);c.lineTo(x-9,y+19);c.lineTo(x-18,y+6)});
    }else{
     oval(x,y+163,157,sea?102:164,w[5+j]);
     if(!sea&&j===1){box(x,y-45,12,160,6,'#256f62');
      for(let k=0;k<3;k++)oval(x+(k-1)*25,y-45-(k%2)*30,39,45,grad(y-118,110,'#62b88a','#247967'));
      for(let k=0;k<6;k++)oval(x-26+k*11,y-67-19*Math.sin(k*1.1),5,3,'#c7fa9a57')}
    }
   }
  }
  if(!night&&!sea&&!snow)for(let i=-1;i<width/38+2;i++){
   const x=i*38-cam*.52%38,y=348+Math.sin(i+Math.floor(cam*.52/38))*15;
   oval(x,y,42,45,'#276e5e');oval(x+11,y+20,29,39,'#1c5f58');
  }
  c.fillStyle=grad(355,105,sea?'#2bbecd':w[6],sea?'#117f9d':w[7]);c.fillRect(0,355,width,106);
  if(sea)for(let i=0;i<36;i++)box((i*179+time*17)%width,360+i*37%100,45,3,2,'#d7ffff71');
  c.save();c.translate(-cam,0);
  for(const p of g.platforms){
   const {x,y,w:b}=p;if(x+b<cam-90||x>cam+width+90)continue;
   if(sea&&b>230){
    line('#925743',12,()=>{c.moveTo(x+48,y);c.quadraticCurveTo(x+60,y-64,x+27,y-115)});
    for(let i=-2;i<=2;i++){c.save();c.translate(x+27,y-115);c.rotate(i*.68);path('#267e64',()=>{c.moveTo(0,0);c.quadraticCurveTo(15,-60,0,-76);c.quadraticCurveTo(-22,-45,0,0)});c.restore()}
   }
   box(x,y,b,490-y,14,grad(y,112,w[7],night?'#191733':'#15394d'));
   for(let i=0;i<b-27;i+=26){
    box(x+i+7,y+16,16,15+12*Math.cos(i),6,'#ffffff14');
    if(!night){oval(x+i+13,y,13,8,w[8]);if(i%3===0)oval(x+i+15,y-7,4,5,w[9])}
    else box(x+i+5,y+36,16,7,2,'#d279c9');
   }
   // Each biome has a distinct edge below the solid landing surface.
   box(x+3,y+10,b-6,13,6,'#08183238');
   for(let j=12;j<b-10;j+=23){
    const len=12+Math.sin(j*31+x)*8;
    if(snow){
     path(grad(y+11,27,'#cafaff','#7ab7eb'),()=>{c.moveTo(x+j-6,y+11);c.lineTo(x+j,y+17+len);c.lineTo(x+j+6,y+11)});
    }else if(night){
     const neon=j%2?'#ff8fd1':'#50e5e3';
     line(neon+'55',2,()=>{c.moveTo(x+j,y+48);c.lineTo(x+j,y+66);c.lineTo(x+j+7,y+73);c.lineTo(x+j+7,y+80+len)});
     oval(x+j+7,y+80+len,3,3,neon);
    }else if(sea){
     for(let k=0;k<3;k++)oval(x+j+k*3,y+26+len+k*4,2+k,1.5,'#ffce8b59');
    }else{
     line('#398958',2,()=>{c.moveTo(x+j,y+12);c.quadraticCurveTo(x+j-6,y+20,x+j,y+22+len)});
     oval(x+j-5,y+22,5,3,'#60af55');oval(x+j+2,y+22+len,4,6,'#57ac65');
    }
   }
   box(x-2,y,b+4,15,7,w[8]);box(x+4,y+1,b-8,4,2,'#ffffff78');
   if(!night&&!snow)for(let i=0;i<3;i++){
    const fx=x+28+i*63,fy=y-11;
    line('#3f975e',3,()=>{c.moveTo(fx,y);c.lineTo(fx,fy)});
    oval(fx+4,fy+4,5,2,'#478e47');
    for(let k=0;k<5;k++)oval(fx+4*Math.cos(k*tau/5),fy+4*Math.sin(k*tau/5),3,3,i===1?'#ff8b79':'#fff9c9');
    oval(fx,fy,2.4,2.4,'#ffb445');
   }
   if(p.check){
    box(x+30,y-88,5,90,2,'#774643');
    path(g.spawn>x?'#47f0bb':'#fff4c0',()=>{c.moveTo(x+35,y-88);c.lineTo(x+79,y-72);c.lineTo(x+35,y-56)});
   }
   if(p.spring){box(x+b/2-19,y-12,38,13,5,'#fc5c6e');box(x+b/2-15,y-10,30,4,2,'#fff')}
  }
  for(const h of g.hazards){
   const x=hazardX(h,g.elapsed);if(x<cam-40||x>cam+width+40)continue;
   const flicker=Math.sin(time*11+x),y=h.y;
   oval(x,y-14,32,25,'#ff76252b');
   oval(x,y,24,4,'#47203288');
   for(let j=-1;j<=1;j++){
    const dx=x+j*12,tip=y-(j?23:33)+flicker*(j||1)*3;
    path(grad(y-32,32,'#ffb52e','#dd2845'),()=>{
     c.moveTo(dx-10,y-7);c.quadraticCurveTo(dx-10,y-15,dx+flicker*5,tip);
     c.bezierCurveTo(dx+2,tip+10,dx+14,y-14,dx+9,y-5);
    });
   }
   oval(x,y-10,21,11,'#eb4435');oval(x,y-10,15,9,'#ffca4c');
   for(const j of [-1,1])oval(x+6*j,y-11,2,3.8,'#552337');
   for(let j=0;j<4;j++){
    const u=(time*1.35+j*.25)%1;
    oval(x+Math.sin(j*23+u)*18,y-18-u*29,2*(1-u),3*(1-u),'#ffbc3d');
   }

  }
  for(const o of g.loot){
   if(o.hit||o.x<cam-30||o.x>cam+width+30)continue;
   const x=o.x,y=o.y+Math.sin(time*3+o.x)*3;
   oval(x,y,24,24,'#fff8a537');
   const angle=time*2+o.x;
   star(x+Math.cos(angle)*18,y+Math.sin(angle)*17,3.8,'#fffef0');
   if(o.star){star(x,y,23,'#d0781b');star(x,y-2,20,'#fff17c');star(x-3,y-6,7,'#fffbd4')}
   else{oval(x,y,12,13,'#c8731f');oval(x,y-2,11,12,'#ffec82');oval(x,y-2,8,9,'#ffb229');oval(x,y+1,4,3,'#fff4af');for(let j=-1;j<=1;j++)oval(x+j*4,y-4+Math.abs(j),1.6,2,'#fff4af')}
  }
  const gx=g.goal;
  box(gx-40,236,80,105,[40,40,0,0],'#704463');box(gx-32,244,64,96,[32,32,0,0],grad(244,96,'#ffce55','#fff6b8'));
  for(let i=0;i<8;i++){
   const u=(i/8+time*.38)%1;
   star(gx+Math.sin(i*15+u)*25,333-u*73,1+3*Math.sin(u*Math.PI),'#ffffffdc');
  }
  star(gx,237,19,'#fffccd');oval(gx+17,305,5,5,'#995340');
  for(const p of g.particles)oval(p.x,p.y,7*p.life,7*p.life,p.color);
  if(g.ground&&Math.abs(g.vx)>80)for(let i=1;i<5;i++){
   const phase=(g.step*.12+i*.25)%1;
   oval(g.x-g.face*(10+phase*37),g.y-3-phase*11,5*(1-phase),4*(1-phase),'#fff2ca89');
  }
  if(g.ground)oval(g.x,g.y+1,26,6,'#18284555');
  c.translate(g.x,g.y);c.scale(g.face,1);
  if(g.safe>0){
   const tint=g.damage==='burn'?'#ffcd81':'#a0faff';
   oval(0,-46,47,54,tint+'38');
   line(tint,2.4,()=>c.ellipse(0,-46,47,54,0,0,tau));
   if(g.safe>.58){
    c.save();c.scale(g.face,1);
    const x=clamp(0,53-g.x+cam,width-53-g.x+cam);
    box(x-45,-132,90,30,15,'#fff9e6');
    c.fillStyle='#45283e';c.font='bold 16px system-ui';c.textAlign='center';c.fillText(cry,x,-111);
    c.restore();
   }
  }
  const stride=g.ground?Math.sin(g.step)*Math.min(1,Math.abs(g.vx)/150):.9;
  const coat=outfits[skin],fur='#edb577';
  line(fur,10,()=>{c.moveTo(-8,-16);c.bezierCurveTo(-32,-12,-44,-37,-31,-42+Math.sin(time*6)*6)});
  for(const i of [-1,1]){
   const x=i*(7+stride*10),y=g.ground?-5-Math.max(0,i*stride*8):-10+i*5;
   line(fur,12,()=>{c.moveTo(i*7,-18);c.lineTo(x,y)});oval(x+2,y,9,5,'#ffe2b7');
  }
  c.translate(0,-Math.abs(stride)*2+Math.sin(time*3)*.7);
  oval(0,-27,18,19,coat);oval(3,-26,11,13,'#fff2dc');star(3,-26,6,'#ffb92c');
  for(const i of [-1,1]){
   const x=i*(16-stride*9),y=-23+(g.ground?i*stride*5:-14);
   line(fur,10,()=>{c.moveTo(i*12,-34);c.lineTo(x,y)});oval(x,y,6,6,'#ffdeb0');
  }
  box(-18,-45,37,10,5,coat);
  path(coat,()=>{c.moveTo(-9,-42);c.lineTo(-38,-40+stride*6);c.lineTo(-34,-30+stride*6);c.lineTo(-9,-36)});
  if(cat?.width){
   c.save();c.translate(-46,-94);c.scale(.217,.217);
   c.beginPath();c.moveTo(20,0);c.lineTo(410,0);c.lineTo(410,195);c.lineTo(314,211);c.quadraticCurveTo(277,258,188,253);c.lineTo(124,244);c.lineTo(40,200);c.closePath();c.clip();c.drawImage(cat,0,0,414,480);c.restore();
  }else{
   oval(0,-59,26,23,'#ffdbab');for(const i of [-1,1]){oval(i*18,-77,8,11,fur);oval(i*10,-61,4,6,'#483426')}oval(2,-54,4,2,'#d98171');
  }
  if(skin){
   if(skin%2){box(-18,-91,35,14,[14,14,0,0],coat);box(-21,-81,43,6,3,coat);oval(0,-91,5,5,'#fff1c1')}
   else{box(-16,-98,32,20,4,coat);box(-24,-81,48,5,2,coat);box(-16,-88,32,6,2,'#ffda67')}
   star(3,-84,5,'#fff4a8');
  }
  c.restore();
  if(!reduced&&(snow||g.world===0))for(let i=0;i<35;i++)oval((i*137+width*4+Math.sin(time+i)*20-cam*.3)%width,(i*73+time*(snow?32:11))%460,2,2,snow?'#ffffffaf':'#fffaa478');
 }
 function mount(modal,lang,key,back){
  const locale=lang==='fa'?1:lang==='en'?2:0,T=(...a)=>a[locale];
  const store=key+'lumo-adventure-v1';
  let data={coins:0,best:{},stars:{},owned:[0],skin:0,open:0,mute:false};
  try{const d=JSON.parse(localStorage.getItem(store));if(d&&Array.isArray(d.owned)&&Number.isInteger(d.open)&&d.open>=0&&d.open<12)data={...data,...d}}catch{}
  const save=()=>{try{localStorage.setItem(store,JSON.stringify(data))}catch{q('.la-note').textContent=T('Speichern nicht möglich','ذخیره ممکن نیست','Storage unavailable')}};
  const signal=new AbortController(),on=(node,event,handler)=>node.addEventListener(event,handler,{signal:signal.signal});
  modal.dataset.panel='adventure';modal.classList.add('adventure');
  const leave=T('Zurück','برگشت','Back'),jump=T('Springen','پرش','Jump'),pause=T('Pause','مکث','Pause'),play=T('Spielen','شروع بازی','Play'),shop=T('Outfits','لباس‌ها','Outfits'),map=T('Welten','دنیاها','Worlds');
  modal.innerHTML=`<div class="la-top"><button class="la-back">${leave}</button><strong id="modalTitle" dir="ltr">Lumo Adventure</strong><button class="la-sound"></button><button class="la-pause">${pause}</button></div>
  <div class="la-stats" dir="ltr"><span class="la-world"></span><span class="la-hp"></span><span class="la-score"></span><time></time></div>
  <div class="la-stage"><canvas aria-label="Lumo Adventure"></canvas><div class="la-panel"></div></div>
  <div class="la-controls" dir="ltr"><button data-key="left" aria-label="${T('Links','چپ','Left')}">←</button><button data-key="right" aria-label="${T('Rechts','راست','Right')}">→</button><button data-key="jump">${jump} ↑</button></div>
  <div class="la-note">${T('← → laufen · ↑ oder Leertaste zweimal drücken für Doppelsprung · P Pause','کلیدهای جهت برای حرکت، برای پرش دوم در هوا دوباره ↑ یا فاصله را بزن و P برای مکث','← → run · tap ↑ or Space twice to double jump · P pause')}</div>`;
  const q=s=>modal.querySelector(s),canvas=q('canvas'),ctx=canvas.getContext('2d'),panel=q('.la-panel'),controls=q('.la-controls');
  const cat=new Image();cat.src='assets/mascot/cat.webp';
  const pressed=new Set(),pointers=new Map();
  let g=build(data.open),mode='',width=900,last=0,frame,clock=0,ac,stopped=false;
  const seconds=s=>s.toFixed(1)+' s';
  function audio(){
   if(!data.mute)try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}
  }
  const voices=new Map();
  let activeCry=null;
  function beep(freq){
   if(data.mute||!ac)return;
   if(freq==='fall'||freq==='burn'){
    if(!voices.has(freq))voices.set(freq,makeMeow(ac,freq==='burn'));
    activeCry?.stop();
    const source=ac.createBufferSource();
    source.buffer=voices.get(freq);source.connect(ac.destination);
    source.onended=()=>{source.disconnect();if(activeCry===source)activeCry=null};
    activeCry=source;source.start();return;
   }
   const o=ac.createOscillator(),v=ac.createGain(),now=ac.currentTime;
   o.type='sine';o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(freq*1.35,now+.11);
   v.gain.setValueAtTime(.052,now);v.gain.exponentialRampToValueAtTime(.0001,now+.17);
   o.connect(v);v.connect(ac.destination);o.start();o.stop(now+.18);
  }
  function resize(){
   const rect=canvas.getBoundingClientRect(),scale=Math.min(devicePixelRatio||1,2);
   if(!rect.width||!rect.height)return;
   width=clamp(460*rect.width/rect.height,470,1400);
   canvas.width=Math.round(rect.width*scale);canvas.height=Math.round(rect.height*scale);
   const ratio=Math.min(canvas.width/width,canvas.height/460);
   ctx.setTransform(ratio,0,0,ratio,(canvas.width-width*ratio)/2,(canvas.height-460*ratio)/2);
  }
  const obs=new ResizeObserver(resize);obs.observe(canvas);resize();
  function hud(){
   q('.la-world').textContent=(g.world+1)+'–'+(g.stage+1)+'  '+worlds[g.world][locale];
   q('.la-hp').textContent='♥'.repeat(g.lives)+'♡'.repeat(3-g.lives);
   q('.la-score').textContent='★ '+g.stars+'/3  ● '+(mode==='play'||mode==='pause'?g.coins:data.coins);
   q('time').textContent=seconds(g.elapsed);
  }
  function act(text,fn,main=false,disabled=false,parent=panel){
   const b=document.createElement('button');b.type='button';b.textContent=text;b.disabled=disabled;
   if(main)b.className='la-main';
   b.onclick=fn;parent.append(b);return b;
  }
  function info(tag,text){const el=document.createElement(tag);el.textContent=text;panel.append(el);return el}
  function screen(next){
   mode=next;pressed.clear();pointers.clear();panel.replaceChildren();panel.hidden=mode==='play';panel.scrollTop=0;
   panel.className='la-panel la-'+mode;
   controls.querySelectorAll('button').forEach(b=>{b.disabled=mode!=='play';b.classList.remove('held')});
   q('.la-pause').disabled=mode!=='play';hud();
   const record=data.best[g.level];
   if(mode==='play'){audio();last=performance.now();canvas.focus({preventScroll:true});return}
   if(mode==='map'){
    info('h2',map);
    worlds.forEach((world,i)=>{
     const row=info('div','');row.className='la-levels';
     const name=document.createElement('b');name.textContent=world[locale];row.append(name);
     for(let j=0;j<3;j++){
      const n=i*3+j;
      act(n>data.open?'🔒':String(j+1)+(data.stars[n]?' ★'+data.stars[n]:''),()=>{g=build(n);screen('menu')},g.level===n,n>data.open,row);
     }
    });
    act(leave,()=>screen('menu'));
   }else if(mode==='shop'){
    info('h2',shop+' · ● '+data.coins);
    const grid=info('div','');grid.className='la-shop-grid';
    const names=[T('Wald','جنگل','Forest'),T('Kirsche','گیلاس','Cherry'),T('Zauber','جادو','Magic'),T('Ozean','اقیانوس','Ocean'),T('Beere','توت','Berry'),T('Mitternacht','نیمه‌شب','Midnight')];
    outfits.forEach((color,i)=>{
     const owned=data.owned.includes(i);
     const b=act(names[i]+' '+(owned?(i===data.skin?'✓':''):'● '+costs[i]),()=>{
      if(!owned){if(data.coins<costs[i])return;data.coins-=costs[i];data.owned.push(i)}
      data.skin=i;save();screen('shop');
     },false,!owned&&data.coins<costs[i],grid);b.style.borderInlineStart='9px solid '+color;
    });
    act(leave,()=>screen('menu'));
   }else{
    info('small',worlds[g.world][locale]+' · '+(g.stage+1)+'/3');
    info('h2',mode==='pause'?pause:mode==='lost'?T('Noch ein Versuch?','دوباره امتحان می‌کنی؟','Try again?'):mode==='won'?(g.level===11?T('Alle Welten geschafft!','همهٔ دنیاها را فتح کردی!','All worlds complete!'):T('Ziel erreicht!','به مقصد رسیدی!','You made it!')):'Lumo Adventure');
    info('p',mode==='won'?'★ '+g.stars+'/3   ·   +'+(g.coins+g.stars*2)+' ●   ·   '+seconds(g.elapsed):T('Sammle Sterne und erreiche das goldene Tor.','ستاره‌ها را جمع کن و به دروازهٔ طلایی برس.','Collect stars and reach the golden gate.'));
    if(record)info('small',T('Bestzeit','بهترین زمان','Best time')+' · '+seconds(record)+' · ★ '+data.stars[g.level]+'/3');
    const nextLevel=mode==='won'&&g.level<11;
    act(mode==='pause'?T('Weiter','ادامه','Resume'):nextLevel?T('Nächste Runde','مرحلهٔ بعد','Next level'):mode==='menu'?play:T('Nochmal','دوباره','Replay'),()=>{
     if(mode!=='pause')g=build(g.level+(nextLevel?1:0));screen('play');
    },true);
    if(mode==='pause'||nextLevel)act(T('Neustart','شروع دوباره','Restart'),()=>{g=build(g.level);screen('play')});
    act(map,()=>screen('map'));act(shop,()=>screen('shop'));
   }
   panel.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  }
  function updateSound(){q('.la-sound').textContent=data.mute?'🔇':'♫';q('.la-sound').setAttribute('aria-label',T('Ton','صدا','Sound'));q('.la-sound').setAttribute('aria-pressed',String(!data.mute))}
  function stop(){
   if(stopped)return;stopped=true;cancelAnimationFrame(frame);obs.disconnect();signal.abort();ac?.close();modal.classList.remove('adventure');
  }
  function exit(){stop();back()}
  q('.la-back').onclick=exit;
  q('.la-sound').onclick=()=>{data.mute=!data.mute;if(data.mute)activeCry?.stop();save();updateSound();audio();beep(740)};
  q('.la-pause').onclick=()=>screen('pause');
  on(window,'storage',e=>{
   if(e.key!==store||!e.newValue)return;
   try{
    const next=JSON.parse(e.newValue);
    if(!Array.isArray(next.owned))return;
    data={...data,...next};updateSound();hud();
    if(mode==='shop'||mode==='map')screen(mode);
   }catch{}
  });
  on(modal,'close',stop);
  on(modal,'cancel',e=>{e.preventDefault();if(mode==='play')screen('pause');else exit()});
  on(window,'blur',()=>{if(mode==='play')screen('pause')});
  on(document,'visibilitychange',()=>{if(document.hidden&&mode==='play')screen('pause')});
  const codes={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump'};
  on(window,'keydown',e=>{
   if(e.code==='KeyP'&&!e.repeat&&['play','pause'].includes(mode)){e.preventDefault();screen(mode==='play'?'pause':'play');return}
   const action=codes[e.code];if(!action||mode!=='play')return;
   e.preventDefault();pressed.add(e.code);if(action==='jump'&&!e.repeat)requestJump(g);
  });
  on(window,'keyup',e=>pressed.delete(e.code));
  for(const b of controls.querySelectorAll('button')){
   const action=b.dataset.key;
   on(b,'pointerdown',e=>{
    if(mode!=='play')return;e.preventDefault();b.setPointerCapture(e.pointerId);pointers.set(e.pointerId,action);
    b.classList.add('held');if(action==='jump')requestJump(g);
   });
   for(const name of ['pointerup','lostpointercapture','pointercancel'])on(b,name,e=>{pointers.delete(e.pointerId);b.classList.remove('held')});
  }
  const held=action=>[...pressed].some(k=>codes[k]===action)||[...pointers.values()].includes(action);
  let remainder=0,previous=-1,preview;
  const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function loop(now){
   if(!modal.open||!canvas.isConnected){stop();return}
   const dt=clamp((now-last)/1000,0,.06);last=now;
   if(mode==='play'){
    const dir=Number(held('right'))-Number(held('left'));remainder+=dt;
    while(remainder>=1/120){tick(g,dir,1/120,beep);remainder-=1/120}
    if(g.result){
     if(g.result==='won'){
      data.open=Math.max(data.open,Math.min(11,g.level+1));data.coins+=g.coins+g.stars*2;
      data.best[g.level]=Math.min(data.best[g.level]||Infinity,g.elapsed);data.stars[g.level]=Math.max(data.stars[g.level]||0,g.stars);save();
     }
     screen(g.result);
    }
    if(previous!==Math.floor(g.elapsed*10)){previous=Math.floor(g.elapsed*10);hud()}
   }
   if(mode!=='pause')clock+=dt;
   g.cam=clamp(g.x-width*.27,0,g.width-width);
   if(!preview||preview.level!==g.level)preview=build(g.level);
   const scene=['shop','menu','map'].includes(mode)?preview:g;
   ctx.clearRect(-500,-500,width+1000,1460);paint(ctx,scene,width,clock,data.skin,cat.complete&&cat.naturalWidth?cat:null,motion?.matches,T('Miau!','میو!','Meow!'));
   if(mode==='play'){
    const left=24,span=width-48;
    const pos=x=>left+span*clamp((x-86)/(g.goal-86),0,1);
    ctx.save();ctx.lineCap='round';
    const track=(end,color,size)=>{ctx.beginPath();ctx.moveTo(left,17);ctx.lineTo(end,17);ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke()};
    track(width-left,'#10273e66',7);track(pos(g.x),'#fff4ab',4);
    for(const point of g.platforms)if(point.check){
     ctx.fillStyle=g.spawn>point.x?'#83ffca':'#ffffff';
     ctx.fillRect(pos(point.x)-2,11,4,12);
    }
    ctx.beginPath();ctx.arc(pos(g.x),17,5,0,tau);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
   }
   frame=requestAnimationFrame(loop);
  }
  canvas.tabIndex=-1;updateSound();screen('menu');frame=requestAnimationFrame(loop);
 }
 return {mount,build,tick,paint,outfits,costs,makeMeow,requestJump};
})();

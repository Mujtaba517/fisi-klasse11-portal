/* Scalable teaching diagrams for the small FU-IT illustrations.
   Links are drawn behind the devices. All coordinates and labels are local constants.
   The source figures remain available beside these simplified views. */
function fu10Diagram(key,alt){
 const ink='#143c3b', green='#08745e', blue='#23598e', amber='#985015';
 const box=(x,y,w,h,r,fill,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
 const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const path=(d,c=ink,w=3,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
 const txt=(x,y,t,size=18,color=ink,weight=650)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}">${t}</text>`;
 let back='',wires='',nodes='',width=480,height=240;
 function size(w,h){width=w;height=h}
 function line(x,y,a,b,c='#518b83',w=3.5){wires+=path(`M${x} ${y}L${a} ${b}`,c,w)}
 function device(x,y,kind,content,scale=1){
  nodes+=`<g data-node="${kind}" transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
 }
 function pc(x,y,label='',s=1){
  device(x,y,'pc',box(-26,-22,52,36,5,ink)+box(-22,-18,44,26,2,'#acede0')+
   path('M-16 -5l8 -7m-1 10 5-5','#f4fffc',2.5)+path('M0 13v8m-13 0h26',ink,4)+
   dot(19,11,1.2,'#6be2b8')+(label?txt(0,46,label,19):''),s);
 }
 function server(x,y,s=1){
  device(x,y,'server',box(-21,-29,42,58,6,'#ebf3f6',ink)+[-20,-6,8].map(t=>
   box(-16,t,32,11,2,ink)+dot(-10,t+5.5,2.4,'#67ecc1')+path('M0 '+(t+5.5)+'h10','#b3ccda',2)).join(''),s)
 }
 function unit(x,y,name='Switch',kind='switch',s=1){
  const color=kind==='hub'?amber:kind==='switch'?green:'#6555a3';
  const w=Math.max(86,name.length*11+16);
  device(x,y,kind,box(-w/2,-23,w,46,9,color)+txt(0,0,name,18,'white')+
   [-28,-17,-6,5,16,27].map(v=>box(v-4,9,8,6,1,'#ffffffc9')).join(''),s);
 }
 function router(x,y,label='Router'){
  device(x,y,'router',box(-46,-25,92,50,24,'#e1efff',blue)+txt(0,14,label,18,blue)+
   path('M-19 -12H17m-5 -5 5 5 -5 5M19 -4h-36m5 -5 -5 5 5 5',blue,2.4))
 }
 function cloud(x,y){
  device(x,y,'wan',path('M-32 24a21 21 0 0 1-3-42 24 24 0 0 1 43-7 20 20 0 0 1 31 10 20 20 0 0 1-5 39Z',blue,2.5,'#e4f2ff')+txt(1,9,'WAN',18,blue))
 }
 function panel(x,y,w,h){back+=box(x,y,w,h,16,'#eff8f5','#d7ede6')}
 function table(x,y,title){
  nodes+=box(x,y,164,166,7,'white','#8fb8b1')+box(x+1,y+1,162,28,5,'#e0f3ed')+
   txt(x+82,y+21,title,17)+txt(x+41,y+48,'MAC',16)+txt(x+123,y+48,'Port',16)+
   path('M'+(x+82)+' '+(y+29)+'v136','#8fb8b1',1.5);
  for(let i=0;i<7;i++)nodes+=path('M'+x+' '+(y+54+i*16)+'h164','#b7d2ca',1.2)
 }
 // Illustrations use the numbers from each worked example. Keep addresses left-to-right.
 const fa=typeof state!=='undefined'&&state.lang==='fa';
 const t=(de,ir)=>fa?ir:de;
 const label=(x,y,text,font=19,color=ink,weight=620)=>{
  const rtl=/[\u0600-\u06ff]/.test(text);
  nodes+=`<g direction="${rtl?'rtl':'ltr'}" font-family="${rtl?'Vazirmatn,':'Inter,'}system-ui,sans-serif">${txt(x,y,text,font,color,weight)}</g>`;
 };
 const tile=(x,y,w,h,body,fill=green,color='white',font=19)=>{
  nodes+=box(x-w/2,y-h/2,w,h,10,fill);
  label(x,y+font*.33,body,font,color)
 };
 const pale='#e4f4ef',sky='#e7f1fc',gold='#fff1db',purple='#564b8f';
 function arrow(x,y,x2,y2,c=green){
  line(x,y,x2,y2,c,3);
  const a=Math.atan2(y2-y,x2-x);
  for(const d of [-.54,.54])line(x2,y2,x2-10*Math.cos(a+d),y2-10*Math.sin(a+d),c,3)
 }
 function waves(x,y){
  nodes+=dot(x,y,5,green);
  for(const r of [14,26,38])nodes+=path(`M${x-r*.78} ${y-r*.64} q${r*.78} ${-r*.76} ${r*1.56} 0`,green,5)
 }
 function printer(x,y,id,above=false){
  device(x,y,'printer',box(-17,-28,34,40,3,'white',ink)+box(-27,-13,54,30,4,'#b1ded5',ink)+
    box(-18,3,36,24,1,'white',ink)+path('M-10 10h20M-10 17h14',green,2)+dot(19,-6,2.5,ink)+txt(0,above?-39:49,id))
 }
 function bits(s,y,count,x=160,step=47){
  [...s].forEach((value,i)=>tile(x+i*step,y,step-5,39,value,i<count?green:sky,i<count?'white':blue,21))
 }
 switch(key){
  case 'roles':
   size(560,230);
   panel(8,10,260,210);panel(292,10,260,210);
   label(138,47,'Peer-to-Peer',22);label(422,47,'Client-Server',22);
   pc(65,118);pc(210,118);arrow(105,107,169,107);arrow(169,127,105,127,blue);
   pc(348,118);server(495,118);arrow(388,107,454,107);arrow(454,127,388,127,blue);
   label(138,194,t('Gleichberechtigte PCs','دو کامپیوتر هم‌نقش'),18);
   label(348,194,t('Client','کلاینت'));label(495,194,t('Server','سرور'));break;
  case 'access':
   size(620,328);
   panel(8,12,190,300);panel(420,12,192,300);
   label(103,46,'Internet',23);label(516,46,'Intranet',23);
   for(const [i,name] of [t('Webgast','بازدیدکننده'),t('Partner','همکار بیرونی'),t('Homeoffice','کار از خانه')].entries()){
    const y=85+87*i;
    pc(49,y,'',.78);label(133,y+5,name,16);
   }
   tile(310,85,160,50,'WWW',blue);tile(310,172,160,50,'Extranet',purple);tile(310,259,160,50,'VPN',green);
   [85,172,259].forEach(y=>arrow(186,y,226,y));
   arrow(394,259,465,259);server(510,259,.8);
   nodes+=box(452,68,124,119,10,'#fff','#b3ddd2');
   label(514,102,t('Intern','داخلی'),20);label(514,139,t('Mail','ایمیل'),18,blue);label(514,165,t('Dateien','فایل‌ها'),18,blue);
   break;
  case 'osi-stack':
  case 'osi-map':{
   size(602,434);
   const map=key==='osi-map';
   const layers=fa?['کاربرد','نمایش','نشست','انتقال','شبکه','پیوند داده','فیزیکی']:
    ['Anwendung','Darstellung','Sitzung','Transport','Vermittlung','Sicherung','Bitübertragung'];
   const examples=['HTTP','UTF-8',t('Dialog','گفت‌وگو'),'TCP · 443','203.0.113.8','MAC',t('Signal','سیگنال')];
   label(207,34,'OSI',23);label(448,34,map?'TCP/IP':t('Beispiel','مثال'),22);
   const fills=[green,green,green,purple,blue,amber,amber];
   layers.forEach((v,i)=>{
    const y=72+51*i, c=fills[i];
    tile(86,y,44,44,String(7-i),c);tile(226,y,220,44,v,'#f1f6f5',ink,21);
    if(!map)tile(446,y,202,44,examples[i],[pale,pale,pale,'#eeebfc',sky,gold,gold][i],c,20);
   });
   if(map){
    for(const [n,y,h,c] of [[t('Anwendung','کاربرد'),123,146,green],[t('Transport','انتقال'),225,44,purple],
     [t('Internet','اینترنت'),276,44,blue],[t('Netzzugang','دسترسی به شبکه'),352.5,95,amber]])tile(446,y,202,h,n,c,'white',20);
   }
   arrow(30,53,30,398);arrow(574,398,574,53,blue);break;
  }
  case 'encap':
   size(564,264);
   for(const [i,[name,x,w,c]] of [['Ethernet',12,540,ink],['IP',52,460,blue],['TCP',92,380,purple],[t('Nutzdaten','دادهٔ اصلی'),132,300,green]].entries()){
    const y=9+51*i;
    nodes+=box(x,y,w,246-i*61,14,c);
    label(282,y+33,name,22,'white')
   }
   break;
  case 'mac48':{
   size(564,241);
   label(282,32,'6 × 8 Bit = 48 Bit',24);
   ['00','80','41','AE','FD','7E'].forEach((s,i)=>tile(57+i*90,82,82,54,s,i<3?green:blue,'white',26));
   tile(147,139,262,44,'OUI',pale,green,21);
   tile(417,139,262,44,t('Geräteanteil','بخش دستگاه'),sky,blue,20);
   label(282,211,'AE  =  1010 1110',24,purple);
   break;
  }
  case 'mac-bits':
   size(528,230);
   label(264,36,'02 = 0000 0010',24);
   bits('00000010',83,6,54,60);
   line(414,105,414,134,blue);line(474,105,474,186,blue);
   tile(256,137,360,37,t('U/L = 1  ·  lokal verwaltet','U/L = 1  ·  مدیریت محلی'),sky,blue);
   tile(277,191,413,37,t('I/G = 0  ·  Einzeladresse','I/G = 0  ·  آدرس تکی'),sky,blue);
   break;
  case 'gateway-check':
   size(572,265);
   pc(65,74,'PC');router(491,74);
   line(65,74,491,74);
   tile(282,74,197,47,'192.168.10.1',green,'white',22);
   label(286,147,t('MAC des Gateways prüfen','آدرس مک دروازه را بررسی کن'),20);
   tile(147,193,248,44,'02:10:22:33:44:55',pale,green,20);
   tile(425,193,248,44,'02:10:22:33:44:99',gold,amber,20);
   label(147,241,t('Dokumentiert','ثبت شده'));label(425,241,t('Jetzt beobachtet','مشاهدهٔ فعلی'));
   break;
  case 'pt':
   size(806,424);
   panel(6,7,495,410);panel(610,7,190,410);
   tile(248,34,228,36,'192.168.2.0/24',green);
   tile(705,34,156,36,'81.0.0.0/8',blue);
   for(let i=0;i<4;i++){
    const y=99+88*i;
    pc(61,y,'',.82);label(138,y+6,'PC'+i+'  (.'+(10+i)+')',18);
    line(193,y,272,i<2?143:319)
   }
   for(const y of [143,319]){unit(272,y,y===143?'Switch0':'Switch1');line(272,y,426,231)}
   unit(426,231,'Switch2');router(556,231,'Router0');server(705,231);
   line(426,231,556,231);line(556,231,705,231,blue);
   tile(492,125,179,56,'192.168.2.1',pale,green,21);
   label(492,89,'G0/0',20);line(492,153,512,212);
   tile(688,125,161,56,'81.62.74.1',sky,blue,21);
   label(688,89,'G0/1',20);line(651,153,600,212,blue);
   label(705,294,'Server0',21);label(705,327,'81.62.74.36',19,blue);
   break;
  case 'poe-budget':
   size(578,286);unit(96,96,'PoE');label(96,150,'100 W',22);
   for(const x of [299,373,447,521])waves(x,105);
   label(410,46,'4 × 20 W = 80 W',22,green);
   tile(410,150,276,44,t('2 Telefone · 14 W','دو تلفن · ۱۴ وات'),sky,blue,20);
   arrow(151,88,269,68);arrow(151,106,261,147,blue);
   nodes+=box(27,200,420,32,5,green)+box(447,200,73.5,32,4,blue)+box(521,200,31.5,32,4,'#eeb24c');
   label(203,265,t('94 W belegt','۹۴ وات مصرفی'),21);label(460,265,t('6 W frei','۶ وات باقی‌مانده'),21,amber);break;
  case 'octet':
   size(558,238);
   ['192','168','10','77'].forEach((value,i)=>{
    tile(78+i*134,44,114,49,value,i?sky:green,i?blue:'white',25);
    if(i<3)nodes+=dot(145+i*134,53,3.8,ink)
   });
   [128,64,32,16,8,4,2,1].forEach((v,i)=>label(48+i*66,110,String(v),19,i<2?green:ink));
   bits('11000000',146,2,48,66);
   label(279,211,'128 + 64 = 192',25,green);break;
  case 'and26':
   size(570,280);
   label(285,36,'192.168.10.77/26',24);
   for(const [i,[name,val]] of [['IP · 77','01001101'],['AND · 192','11000000'],['= 64','01000000']].entries()){
    const y=77+i*55;
    label(72,y+7,name,20);bits(val,y,2,164,50)
   }
   line(20,159,548,159,ink,2);tile(285,244,275,44,'192.168.10.64/26');break;
  case 'block27':
   size(586,254);
   label(293,37,'192.168.1.101/27',25);
   ['0–31','32–63','64–95','96–127','128–159'].forEach((name,i)=>tile(62+i*114,88,109,48,name,i===3?green:sky,i===3?'white':blue,21));
   arrow(404,119,404,149);
   tile(291,183,300,52,'.97  …  .101  …  .126',pale,green,22);
   tile(78,183,108,52,'.96',blue,'white',22);tile(504,183,110,52,'.127',amber,'white',22);
   label(78,236,t('Netz','شبکه'));label(291,236,t('30 Hosts','۳۰ میزبان'));label(505,236,'Broadcast',18);
   break;
  case 'two-lans':
   size(546,255);
   for(const i of [0,1]){
    const x=i?432:114;
    panel(x-106,12,212,230);pc(x,93);label(x,47,'PC '+(i?'B':'A'),22);
    label(x,152,i?'192.168.3.80/26':'192.168.3.40/26',20);
    tile(x,199,167,42,i?'.64 – .127':'.0 – .63',i?blue:green,'white',21);
    line(x,93,273,93,i?blue:green)
   }
   router(273,93);break;
  case 'red-flags':{
   size(564,352);
   nodes+=box(11,10,542,332,18,'#f9fbfb','#ccded9')+box(29,30,506,64,10,ink)+
    box(49,47,45,31,5,'none','white')+path('M52 51l20 14 19-14','white',2.5);
   label(290,70,t('Eine verdächtige Anfrage','یک درخواست مشکوک'),22,'white');
   const signs=fa?['درخواست تغییر شماره‌حساب','اصرار به پرداخت فوری','درخواست پنهان‌کاری']:
    ['Neue Bankverbindung','Zeitdruck bei der Zahlung','Bitte um Geheimhaltung'];
   signs.forEach((v,i)=>{
    const y=128+50*i;
    nodes+=dot(63,y,17,gold)+txt(63,y+7,'!',21,amber);
    label(293,y+6,v,20,ink)
   });
   tile(282,294,496,56,t('Erst über die bekannte Nummer nachfragen','اول با شمارهٔ شناخته‌شده تماس بگیر'),pale,green,19);
   break;
  }
  case 'roaming':
   size(548,257);
   for(const i of [0,1]){
    const x=i?385:163;
    back+=`<ellipse cx="${x}" cy="127" rx="150" ry="113" fill="${i?'#187ac2':'#009a74'}" fill-opacity="0.11" stroke="${i?blue:green}" stroke-width="2"/>`;
    waves(x,114);label(x,61,'SSID · Campus',19);label(x,145,'BSSID · '+(i?'B':'A'),17)
   }
   arrow(170,186,380,186);
   tile(274,186,110,35,'Roaming',ink,'white',18);break;
  case 'signal':
   size(563,238);waves(65,118);label(65,158,'AP',19);
   for(const x of [269,350]){
    nodes+=box(x,20,22,195,3,'#b3c9c6');
    for(let i=0;i<6;i++)line(x,42+i*30,x+21,42+i*30,'white',2)
   }
   for(const [x,c,numBar,v] of [[181,green,4,'−52 dBm'],[463,amber,2,'−78 dBm']]){
    for(let i=0;i<4;i++)nodes+=box(x-41+i*22,107-i*16,16,22+i*16,3,i<numBar?c:'#dbe6e5');
    label(x,169,v,22,c)
   }break;
  case 'shield':
   size(618,217);
   ['U/UTP','S/UTP','U/FTP','S/FTP'].forEach((name,i)=>{
    const x=78+154*i;
    nodes+=dot(x,89,68,ink)+dot(x,89,61,'#f9fcfb');
    if(i%2)nodes+=`<circle cx="${x}" cy="89" r="56" fill="none" stroke="${amber}" stroke-width="6" stroke-dasharray="4 3"/>`;
    for(const [dx,dy,color] of [[-21,-21,green],[21,-21,'#df7616'],[-21,21,blue],[21,21,'#744631']]){
     const a=x+dx,b=89+dy;
     if(i>1)nodes+=dot(a,b,19,blue)+dot(a,b,16,'white');
     nodes+=dot(a-7,b,6.6,color)+dot(a+7,b,6.6,color)+dot(a+7,b,4,'white')
    }
    label(x,197,name,22)
   });
   break;
  case 'patch-pins':
   size(546,327);
   for(const i of [0,1]){
    const x=139+268*i;
    panel(x-128,8,256,309);
    label(x,46,i?'T568A → T568B':'T568A → T568A',22);
    for(let j=1;j<=8;j++){
     const target=i?[3,6,1,4,5,2,7,8][j-1]:j;
     const c=[green,green,'#b65410',blue,blue,'#b65410','#73422f','#73422f'][j-1];
     const y=67+j*28-15,b=67+target*28-15;
     label(x-100,y+6,String(j),18);label(x+100,b+6,String(target),18);
     wires+=path(`M${x-77} ${y}L${x+77} ${b}`,'white',8)+path(`M${x-77} ${y}L${x+77} ${b}`,c,3.7);
     nodes+=dot(x-77,y,5,c)+dot(x+77,b,5,c)
    }
   }break;
  case 'autohaus':
   size(878,408);
   panel(7,9,546,390);panel(662,9,209,390);
   label(280,43,t('Gebäude 1','ساختمان ۱'),21);label(767,43,t('Gebäude 2','ساختمان ۲'),21);
   cloud(71,122);tile(185,122,98,47,'ISA-X1',blue);server(280,122,.86);
   line(71,122,185,122,blue);line(185,122,280,231);line(280,122,280,231);
   unit(280,231,'SW1');unit(766,231,'SW2');line(280,231,766,231,blue,5);
   tile(607,231,96,42,'30 m',blue);label(607,192,'LWL',18,blue);
   for(let i=0;i<8;i++){
    const x=i<6?60+88*i:720+92*(i-6),y=i<6?335:122;
    pc(x,y,'',.9);label(x,i<6?380:83,'PC '+(i+1),18);
    line(i<6?280:766,231,x,y)
   }
   for(let i=0;i<4;i++){
    const x=[355,434,513,766][i],y=i<3?122:328;
    printer(x,y,'LP '+(i+1),i<3);line(i<3?280:766,231,x,y)
   }break;
  case 'hotel':
   size(634,320);
   for(const [i,floor] of [t('10. OG','طبقهٔ دهم'),t('1. OG','طبقهٔ اول'),t('EG','همکف')].entries()){
    const y=59+i*100;
    back+=box(10,y-45,614,90,10,'#f1f7f5');
    label(77,y+7,floor,21);unit(327,y,'EV');pc(561,y);
    line(327,y,561,y);tile(442,y,102,36,'RJ45',pale,green);
    if(i<2)wires+=path(`M185 259H${157+50*i}V${y}H327`,blue,4)
   }
   unit(185,259,'GV');line(185,259,327,259,blue);label(247,113,'LWL',18,blue);
   break;
  case 'campus':
   size(594,326);
   for(const [i,name] of ['A','B'].entries()){
    const x=i?443:151;
    panel(x-138,10,276,300);
    tile(x,47,240,45,name+'  ·  '+(i?'68':'82')+' Ports',i?blue:green,'white',22);
    const counts=i?[24,24,20]:[18,44,20];
    counts.forEach((count,index)=>{
     const y=102+index*59;
     label(x-92,y+6,(fa?['دوم','اول','همکف']:['2. OG','1. OG','EG'])[index],16);
     nodes+=box(x-53,y-10,134,20,4,'#d7e8e4')+box(x-53,y-10,count*3,20,4,i?blue:green);
     label(x+102,y+7,String(count),19)
    });
   }
   tile(150,274,100,39,'SV',green);tile(443,274,100,39,'GV',blue);line(170,274,450,274,blue,4);
   tile(297,274,138,39,'G50/125',ink,'white',18);break;
  case 'phone-model':
   size(558,316);
   for(const i of [0,1]){
    const x=i?423:135;
    tile(x,48,230,60,i?t('Person B','شخص دوم'):t('Person A','شخص اول'),green,'white',22);
    tile(x,153,230,60,t('Übersetzung','ترجمه'),purple,'white',22);
    tile(x,258,230,60,t('Telefon','تلفن'),blue,'white',22)
   }
   arrow(135,85,135,116);arrow(135,190,135,222);
   arrow(423,222,423,190);arrow(423,116,423,85);
   arrow(252,258,305,258,blue);
   break;
  case 'vlan-path':
   size(636,256);pc(53,126);waves(173,140);unit(303,126);router(436,126);cloud(566,126);
   line(201,126,303,126);line(303,126,436,126);line(436,126,566,126,blue);
   for(const x of [98,112,126])nodes+=dot(x,126,3,green);
   label(173,71,'AP');label(58,175,t('Gast','مهمان'));
   label(318,35,t('Gastnetz','شبکهٔ مهمان'),22);
   server(303,211,.7);line(303,126,303,211);
   nodes+=dot(303,166,12,'#b52e28')+path('M296 166h14','white',3);
   label(422,218,t('Intern gesperrt','دسترسی داخلی بسته'),17);
   break;

  case 'netz':
   size(480,294);
   for(const [x,y] of [[56,91],[143,38],[337,38],[424,91],[56,203],[143,256],[337,256],[424,203]]){
    line(x,y,240,147);pc(x,y)
   }
   device(240,147,'network',dot(0,0,78,'#eff9f6')+dot(0,0,66,green)+
    '<ellipse rx="32" ry="65" fill="none" stroke="#baf4de" stroke-width="3"/>'+
    path('M-65 0h130M-55 -35Q0 -18 55 -35M-55 35Q0 18 55 35M0 -65V65','#baf4de',3));
   break;
  case 'lanwan':
   size(750,286);
   for(const x of [154,596]){
    panel(x-144,10,288,266);
    for(const dx of [-92,0,92]){line(x+dx,60,x+dx,140);pc(x+dx,60)}
    for(const dx of [-56,56]){line(x+dx,138,x+dx,226);server(x+dx,226)}
    nodes+=box(x-132,119,264,42,12,green)+txt(x,147,x===154?'Zentrale Würzburg':'Filiale Nürnberg',22,'white')
   }
   line(281,140,467,140,blue);cloud(375,140);
   break;
  case 'p2p':
   size(390,136);line(75,68,315,68);router(75,68,'R1');router(315,68,'R2');break;
  case 'bus':
   size(370,230);
   for(const x of [65,185,305]){
    line(x,52,x,115);if(x===65)server(x,52);else pc(x,52)
   }
   for(const x of [125,245]){line(x,115,x,178);pc(x,178)}
   line(22,115,348,115,green,10);
   for(const x of [22,348])line(x,103,x,127,ink,6);
   break;
  case 'ring':
   size(360,270);
   wires='<ellipse cx="180" cy="135" rx="125" ry="92" stroke="'+green+'" stroke-width="5" fill="none"/>';
   server(180,43);pc(55,135);pc(305,135);pc(180,227);break;
  case 'stern':
   size(360,270);unit(180,135);
   for(const [x,y] of [[101,39],[46,135],[305,135],[101,230]])line(180,135,x,y);
   pc(101,39);pc(46,135);server(305,135);
   device(101,230,'printer',box(-17,-28,34,40,3,'white',ink)+box(-27,-13,54,30,4,'#b1ded5',ink)+
    box(-18,3,36,24,1,'white',ink)+path('M-10 10h20M-10 17h14',green,2)+dot(19,-6,2.5,ink));break;
  case 'baum':
   size(560,272);unit(280,40,'Core');server(455,40,.87);line(280,40,455,40);
   for(const x of [92,280,468]){
    unit(x,129);line(x,129,280,40);
    for(const dx of [-55,0,55]){pc(x+dx,228,'',.8);line(x+dx,228,x,129)}
   }
   break;
  case 'repeater':
   size(410,180);pc(52,42);pc(358,138);
   line(52,42,358,138);unit(205,90,'Repeater','repeater');break;
  case 'hub':
   size(414,262);server(207,45);nodes+=txt(274,50,'Server');unit(207,125,'Hub','hub');
   line(207,45,207,125);
   [53,155,259,361].forEach((x,i)=>{line(x,207,207,125);pc(x,207,'PC 0'+(i+1))});break;
  case 'bridge':
   size(500,374);panel(8,8,484,138);panel(8,228,484,138);
   for(const y of [83,291]){
    const top=y===83;
    nodes+=txt(250,top?44:349,'Ethernet · Segment '+(top?'A':'B'),18,green);
    unit(250,y,'Hub','hub');
    for(const x of [64,436]){
     line(x,y-20,250,y);pc(x,y-20,'PC 0'+((top?1:3)+(x===436?1:0)));
     nodes+=txt(x,y+48,'MAC ___',15)
    }
   }
   line(250,83,250,291);unit(250,187,'Bridge','bridge');break;
  case 'switch':
   size(776,460);
   server(388,46);nodes+=txt(491,44,'Server')+txt(491,67,'MAC ___',16);
   unit(388,153,'Core');line(388,46,388,153);table(306,239,'Core-Switch');
   for(const x of [140,636]){
    const edge=x===140?1:2;
    table(x-82,13,'Edge-Switch '+edge);
    line(x,239,388,153);unit(x,239,'Edge '+edge);
    [-90,0,90].forEach((dx,i)=>{
     pc(x+dx,368,'PC 0'+((edge-1)*3+i+1));line(x+dx,368,x,239);
     nodes+=txt(x+dx,439,'MAC ___',16)
    })
   }
   break;
  case 'stp':
   size(610,250);unit(305,49);line(165,200,445,200,'#c24635',4);
   for(const x of [165,445]){
    const end=x<305?45:565;
    unit(x,200);pc(end,200);line(x,200,end,200);line(x,200,305,49,'#c24635',4)
   }
   nodes+=path('M305 115l-22 40h44Z','#b43c28',3,'#fff2e4')+txt(305,148,'!',25,'#b43c28');
   break;
  case 'router':
   size(646,344);router(323,46);
   for(const x of [154,492]){
    nodes+=txt(x,37,'IP ______',18)+txt(x,64,'SN _____',18);
    unit(x,125);line(x,125,323,46);
    for(const dx of [-73,73]){
     const cx=x+dx;
     line(x,125,cx,212);pc(cx,212,(x<323?'AS':'WS')+(dx<0?' 01':' 02'));
     ['IP','SN','GW'].forEach((label,i)=>nodes+=txt(cx,281+i*23,label+' _____',17))
    }
   }
   break;
  case 'dom':
   size(680,330);
   router(172,46,'R1');router(508,46,'R2');
   wires+=path('M172 46H352l-24 13H508V46','#bb4138',4);
   [88,256,424,592].forEach((x,i)=>{
    const y=i===0?201:126;
    unit(x,126,'SW'+(i+1));line(x,126,i<2?172:508,46);
    if(i===0){unit(x,y,'HB1','hub');line(x,126,x,y)}
    for(const dx of [-37,37]){
     const letter='ABCDEFGH'[i*2+(dx>0?1:0)];
     pc(x+dx,267,'PC_'+letter);line(x,y,x+dx,267)
    }
   });break;
  case 'dom-a':
   size(480,212);
   for(const [x,y] of [[132,161],[240,46],[348,161]])unit(x,y,'Hub','hub');
   line(132,161,240,46);line(348,161,240,46);
   for(const [x,y] of [[40,161],[440,65],[440,161]]){line(x,y,x<240?132:348,161);pc(x,y)}
   break;
  case 'dom-b':
   size(510,328);
   cloud(115,46);router(255,46);line(115,46,255,46,blue);
   line(255,46,255,149);unit(255,149);
   for(const x of [155,355]){
    unit(x,278,'Hub','hub');line(255,149,x,278);
    const cx=x<255?44:466;
    for(const y of [114,196,278]){line(x,278,cx,y);pc(cx,y)}
   }break;
  case 'dom-c':
   size(590,280);cloud(523,140);router(398,140);unit(269,140);
   line(269,140,398,140);line(398,140,523,140,blue);
   for(const y of [76,204]){
    line(143,y,269,140);unit(143,y);
    for(const dy of [-36,36]){pc(42,y+dy);line(42,y+dy,143,y)}
   }break;
  case 'strecke':
   size(660,155);
   line(72,59,228,59);line(228,59,428,59,blue,6);line(428,59,582,59);
   unit(72,59);pc(582,59);
   nodes+=box(167,42,122,34,6,ink)+box(395,26,66,66,10,'#edf5f2',ink)+
    path('M412 49h10v-6h12v6h10v23h-32Z',ink,2,'#42665f')+
    txt(228,128,'Patchpanel',21)+txt(428,128,'Anschlussdose',21)+txt(582,128,'Endgerät',21);
   for(let i=0;i<8;i++)nodes+=box(174+i*14,52,10,14,1,'#b4e5d9');break;
  case 'duplex':
   size(492,320);
   nodes+=txt(246,36,'Geschwindigkeit und Duplex',25)+box(35,61,422,243,12,'white','#c7ded7');
   ['1,0 Gbit/s Vollduplex','10 Mbit/s Halbduplex','10 Mbit/s Vollduplex','100 Mbit/s Halbduplex','100 Mbit/s Vollduplex','Automatische Aushandlung'].forEach((label,i)=>{
    if(i===5)nodes+=box(37,262,418,40,9,green)+path('M49 281l6 6 11-13','white',3);
    nodes+=txt(246,89+40*i,label,21,i===5?'white':ink,i===5?700:500)
   });break;
  case 'masche':{
   // Schematic layout. Keep the places, links and alternative routes of the worksheet.
   size(490,454);
   const cities=[
    [228,42,'Hamburg',0,-16],[138,82,'Bremen',-41,-14],[218,130,'Hannover',61,-13],
    [399,112,'Berlin',40,4],[365,204,'Leipzig',52,5],[143,283,'Frankfurt',-57,7],
    [310,324,'Nürnberg',72,5],[174,369,'Stuttgart',-60,6],[228,396,'Ulm',-17,28],
    [332,414,'München',65,7],[119,187,'Dortmund',57,6],[87,187,'Essen',-21,-16],
    [56,215,'Düsseldorf',12,29],[90,257,'Köln',-31,16]
   ];
   for(const [a,b] of [[0,1],[0,2],[0,3],[1,2],[1,11],[2,3],[2,4],[2,5],[2,10],[3,4],[4,5],[4,6],[5,6],[5,7],[5,13],[6,7],[6,9],[7,8],[8,9],[10,11],[10,13],[11,12],[12,13]]){
    const [x,y]=cities[a],[u,v]=cities[b];line(x,y,u,v,'#5c8e87',2.8)
   }
   for(const [x,y,name,dx,dy] of cities)nodes+=dot(x,y,8,'white')+dot(x,y,6,green)+
    '<g stroke="#fff" stroke-width="5" paint-order="stroke">'+txt(x+dx,y+dy,name,17)+'</g>';
   break;
  }
  default:return '';
 }
 return `<svg class="fu-diagram" xmlns="http://www.w3.org/2000/svg" direction="ltr" role="img" aria-label="${alt}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" text-anchor="middle" stroke-linecap="round" stroke-linejoin="round" font-family="Inter,system-ui,sans-serif">${back}${wires}${nodes}</svg>`;
}

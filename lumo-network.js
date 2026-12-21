'use strict';
// This is a closed teaching model. No network requests or command execution.
window.LumoNetwork=(()=>{
 const wallet=k=>k+'lumo-adventure-v1';
 function read(k){
  let d={};
  try{d=JSON.parse(localStorage.getItem(wallet(k)))||{}}catch{}
  return {coins:0,best:{},stars:{},open:0,owned:[0],skin:0,mute:false,...d};
 }
 function save(k,d){try{localStorage.setItem(wallet(k),JSON.stringify(d));return true}catch{return false}}
 function reward(key,type,id,now=new Date()){
  const d=read(key),log=d.studyRewards??={lessons:{...d.life?.lessons},practice:{...d.life?.practice}};
  const day=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-'),lesson=type==='lesson';
  const entries=lesson?log.lessons:log.practice;
  if(lesson?entries[id]:entries[id]===day)return 0;
  entries[id]=day;const n=lesson?3:5;d.coins+=n;
  return save(key,d)?n:0;
 }
 const prefix='192.168.10.',gw=prefix+1,dns=prefix+10,pc=prefix+20,web='203.0.113.8',domain='campus.test';
 const base={wire:'123',vlan:10,ip:pc,mask:26,gateway:gw,mode:'static',dhcp:true,pool:40,resolver:dns,record:web,https:true};
 // Each scenario starts from a known lab snapshot. Values are choices, never raw HTML from storage.
 const missions=[
  ['Patchfeld','کابل‌کشی','Patch panel',{wire:'---'},['wire']],
  ['Falsches VLAN','شبکهٔ مجازی اشتباه','Wrong VLAN',{vlan:20},['vlan']],
  ['Adresskonflikt','تداخل آدرس','IP conflict',{ip:prefix+21},['ip']],
  ['Subnetzmaske','ماسک شبکه','Subnet mask',{mask:28},['mask']],
  ['Standardgateway','دروازهٔ پیش‌فرض','Default gateway',{gateway:prefix+2},['gateway']],
  ['Keine Lease','دریافت IP خودکار','Missing lease',{mode:'auto',dhcp:false,pool:70},['dhcp','pool']],
  ['Namensauflösung','پیدا کردن آدرس سایت','Name resolution',{resolver:prefix+12},['resolver']],
  ['DNS-Zone','رکورد نام دامنه','DNS zone',{record:'203.0.113.80'},['record']],
  ['Webdienst','سرویس وب','Web service',{https:false,gateway:prefix+10},['gateway','https']],
  ['Der Schulausfall','قطعی شبکهٔ مکتب','Campus outage',{wire:'13-',vlan:30,mode:'auto',dhcp:false,pool:70,record:'203.0.113.80',https:false},['wire','vlan','dhcp','pool','record','https']]
 ];
 const jobs=[
  ['Drei Kabel fehlen. Verbinde die Buchsen nach dem Patchplan.','سه کابل وصل نیستند. طبق نقشه، دو سر هر کابل را لمس کن.','Three cables are missing. Tap both ends of each cable using the patch plan.'],
  ['Der Link leuchtet, aber der PC erreicht den Server nicht. Prüfe den Access-Port P1.','چراغ کابل روشن است، اما کامپیوتر به سرور نمی‌رسد. پورت P1 را بررسی کن.','The link is up, but the PC cannot reach the server. Check access port P1.'],
  ['Der Drucker hat bereits die Adresse .21. Weise dem PC die freie Adresse gemäß Plan zu.','چاپگر از آدرس ‎.21 استفاده می‌کند. آدرس آزادِ نقشه را به کامپیوتر بده.','The printer already uses .21. Assign the PC its free address from the plan.'],
  ['Der PC hält den lokalen Server für ein entferntes Ziel. Das Netz soll 62 nutzbare Hostadressen haben.','کامپیوتر سرور محلی را بیرون از شبکه می‌بیند. شبکه باید ۶۲ آدرس قابل استفاده داشته باشد.','The PC thinks the local server is remote. The subnet needs 62 usable host addresses.'],
  ['Der lokale Server antwortet. Die Website außerhalb des LAN bleibt unerreichbar.','سرور داخلی پاسخ می‌دهد، ولی سایت بیرون از شبکه در دسترس نیست.','The local server replies. The website outside the LAN is unreachable.'],
  ['Der PC zeigt 169.254.8.4. Aktiviere DHCP und wähle einen freien Bereich für zehn Clients.','کامپیوتر آدرس 169.254.8.4 دارد. DHCP را فعال و محدودهٔ آزاد برای ده دستگاه را انتخاب کن.','The PC shows 169.254.8.4. Enable DHCP and choose a free pool for ten clients.'],
  ['Die Web-IP antwortet. Der PC kann campus.test nicht auflösen.','آدرس IP سایت پاسخ می‌دهد، ولی نام campus.test پیدا نمی‌شود.','The web IP replies but the PC cannot resolve campus.test.'],
  ['Der DNS-Server antwortet mit einer alten Adresse. Korrigiere den A-Eintrag.','سرور DNS آدرس قدیمی می‌دهد. رکورد A را اصلاح کن.','DNS replies with an outdated address. Repair the A record.'],
  ['Zwei Fehler blockieren den Zugriff. Prüfe zuerst den Weg, dann den Dienst.','دو مشکل وجود دارد. اول مسیر و سپس سرویس وب را بررسی کن.','Two faults block access. Check the route and then the web service.'],
  ['Nach dem Umbau ist das Schulportal offline. Stelle alle Verbindungen bis zur HTTPS-Antwort wieder her.','پس از جابه‌جایی تجهیزات، پورتال مکتب قطع شده است. از کابل تا پاسخ HTTPS را دوباره راه‌اندازی کن.','The school portal is offline after a move. Restore the entire path from cables to HTTPS.']
 ];
 const settings={
  vlan:['P1 · Access VLAN','پورت P1 · VLAN','P1 · Access VLAN',[20,10,30]],
  ip:['PC · IPv4','کامپیوتر · IPv4','PC · IPv4',[prefix+21,prefix+63,pc,prefix+64]],
  mask:['PC · Präfix','کامپیوتر · پیشوند','PC · Prefix',[28,27,26,25]],
  gateway:['PC · Gateway','دروازهٔ کامپیوتر','PC · Gateway',[prefix+2,gw,dns,prefix+62]],
  dhcp:['SRV · DHCP','سرور · DHCP','SRV · DHCP',[false,true]],
  pool:['DHCP-Pool','محدودهٔ DHCP','DHCP pool',[10,70,40,58]],
  resolver:['PC · DNS','کامپیوتر · DNS','PC · DNS',[gw,prefix+12,dns]],
  record:['campus.test · A','campus.test · A','campus.test · A',['203.0.113.80',dns,web,'203.0.113.18']],
  https:['WEB · HTTPS 443','وب · HTTPS 443','WEB · HTTPS 443',[false,true]]
 };
 const faults={
  wire:['Patchplan unvollständig','کابل‌کشی با نقشه مطابقت ندارد','Patch plan mismatch'],
  vlan:['P1 ist im falschen VLAN','پورت P1 در VLAN اشتباه است','P1 is in the wrong VLAN'],
  ip:['Ungültige oder belegte Adresse','آدرس نامعتبر یا تکراری است','Invalid or duplicate IP'],
  mask:['Präfix passt nicht zum Netzplan','اندازهٔ شبکه با نقشه سازگار نیست','Prefix differs from plan'],
  gateway:['Falscher nächster Hop','مسیر خروجی اشتباه است','Wrong next hop'],
  dhcp:['Kein DHCP-Angebot','پیشنهاد DHCP دریافت نشد','No DHCP offer'],
  pool:['Pool außerhalb des freien Bereichs','محدودهٔ توزیع IP مناسب نیست','Invalid DHCP pool'],
  resolver:['Keine DNS-Antwort','DNS پاسخی نداد','DNS timeout'],
  record:['DNS liefert das falsche Ziel','DNS آدرس اشتباهی می‌دهد','DNS points to the wrong host'],
  https:['TCP 443 geschlossen','پورت TCP 443 بسته است','TCP 443 closed']
 };
 const hints={
  wire:['Wähle erst das Gerät und dann den passenden Switch-Port. Ein neuer Stecker ersetzt den alten.','اول دستگاه و بعد پورت سوئیچ را لمس کن. اتصال جدید جای قبلی را می‌گیرد.','Tap a device and then its switch port. Reconnecting replaces the old cable.'],
  vlan:['P2 und P3 sind in VLAN 10. Ohne Inter-VLAN-Routing muss P1 im selben VLAN sein.','پورت‌های P2 و P3 در VLAN 10 هستند. در این شبکه مسیریابی بین VLANها نداریم، پس P1 هم باید در همان VLAN باشد.','P2 and P3 use VLAN 10. With no inter-VLAN routing, P1 must join them.'],
  ip:['.21 ist belegt. .63 ist Broadcast, .64 beginnt das nächste Netz.','آدرس ‎.21 تکراری است، ‎.63 برای پخش همگانی و ‎.64 شروع شبکهٔ بعدی است.','.21 is taken, .63 is broadcast, and .64 starts the next subnet.'],
  mask:['Für 62 Hosts brauchst du 64 Adressen. Sechs Hostbits ergeben 64 Kombinationen. Ziehe 6 von 32 ab.','برای ۶۲ دستگاه، با آدرس شبکه و پخش همگانی به ۶۴ آدرس نیاز داری. ۶ بیت برای دستگاه‌ها لازم است. از ۳۲ عدد ۶ را کم کن.','62 hosts plus network and broadcast need 64 addresses. Six host bits give 64 combinations. Subtract 6 from 32.'],
  gateway:['Ein entferntes Ziel geht zuerst zur LAN-Adresse des Routers, nicht zum DNS-Server.','برای خروج از شبکه، بسته ابتدا به آدرس داخلی روتر می‌رود. سرور DNS فقط نام را به آدرس تبدیل می‌کند.','Remote traffic first goes to the router’s LAN interface. DNS only resolves names.'],
  dhcp:['Der Client sendet Discover. Erst ein aktiver DHCP-Dienst kann mit Offer antworten.','کامپیوتر پیام Discover می‌فرستد. سرویس DHCP باید روشن باشد تا با Offer جواب بدهد.','The client sends Discover. An active DHCP service can respond with an Offer.'],
  pool:['Nutzbar sind .1 bis .62. .1 bis .29 sind reserviert. Alle zehn Adressen müssen frei sein.','آدرس‌های ‎.1 تا ‎.62 قابل استفاده‌اند و ‎.1 تا ‎.29 رزرو شده‌اند. هر ده آدرس باید آزاد باشند.','Hosts use .1 through .62. Addresses .1 through .29 are reserved. All ten must be free.'],
  resolver:['Auf SRV laufen DNS und DHCP. Der PC muss seine Anfrage an SRV senden.','سرویس‌های DNS و DHCP روی SRV هستند. کامپیوتر باید نام را از همین سرور بپرسد.','SRV runs DNS and DHCP. The PC must ask SRV to resolve the name.'],
  record:['Der A-Eintrag ordnet einem Namen die IPv4-Adresse des Webservers zu. Vergleiche WEB im Plan.','رکورد A نام دامنه را به آدرس IPv4 سرور وب وصل می‌کند. آدرس WEB را در نقشه ببین.','An A record maps the domain name to the web server’s IPv4 address. Check WEB on the map.'],
  https:['Ein Ping testet ICMP. Für diese Website muss zusätzlich der HTTPS-Dienst auf TCP 443 laufen.','پینگ فقط ICMP را بررسی می‌کند. برای دیدن این سایت باید سرویس HTTPS روی TCP 443 هم فعال باشد.','Ping checks ICMP. This site also needs the HTTPS service listening on TCP 443.']
 };
 function fresh(i){return {...base,...missions[i][3]}}
 function connect(wire,device,port){
  const a=wire.split(''),old=a.indexOf(port);
  if(a[device]===port){a[device]='-';return a.join('')}
  if(old>=0)a[old]='-';a[device]=port;return a.join('');
 }
 function inspect(c){
  const net=i=>c.wire[i]==='-'?0:c.wire[i]==='1'?c.vlan:10;
  const link=!c.wire.includes('-'),vlan=net(0)===10&&net(2)===10,auto=c.mode==='auto';
  const pool=c.pool>=30&&c.pool+9<=62;
  const lease=auto&&vlan&&c.dhcp&&pool;
  const ip=auto?(lease?prefix+c.pool:'169.254.8.4'):c.ip;
  const host=Number(ip.split('.')[3]);
  const valid=auto?lease:host>0&&host<63&&![1,10,21].includes(host);
  const local=vlan&&valid&&Math.floor(host/2**(32-c.mask))===0;
  const wan=net(0)===10&&net(1)===10&&valid&&Math.floor(host/2**(32-c.mask))===0&&c.gateway===gw;
  const answer=local&&c.resolver===dns?c.record:null;
  const page=wan&&answer===web&&c.https;
  const bad=['wire','vlan',...(auto?['dhcp','pool']:['ip']),'mask','gateway','resolver','record','https'].filter(k=>c[k]!==base[k]);
  return {link,vlan,lease,ip,local,wan,answer,page,bad,won:page&&!bad.length};
 }
 // The patch panel is drawn in the same coordinate system as the cable ends.
 const points=[[164,139],[546,139],[486,355],[274,202],[436,202],[355,278]];
 const names=['PC','R1','SRV','P1','P2','P3'],colors=['#54e8ce','#ffbd5f','#c6a5ff'];
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 function scheme(config,selected=-1,live=false){
  const s=inspect(config);
  const rect=(x,y,w,h,r,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const text=(x,y,str,size=18,color='#d9f9f8')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}" font-family="DejaVu Sans, sans-serif" font-weight="bold">${str}</text>`;
  const led=(x,y,on)=>dot(x,y,7,on?'#59ffd838':'#ff716338')+dot(x,y,3.8,on?'#5affce':'#ff846b');
  function wire(d,col,on,packet){
   return `<path d="${d}" stroke="#05131f" stroke-width="13" fill="none"/><path d="${d}" stroke="${on?col:'#487087'}" stroke-linecap="round" stroke-width="${on?6:3}" stroke-dasharray="${on?'none':'6 9'}" fill="none"/>`+(packet?`<path class="ln-flow" d="${d}" stroke="#fffde1" stroke-width="5" stroke-dasharray="9 66" stroke-linecap="round" fill="none"/>`:'');
  }
  let cables='';
  for(let i=0;i<3;i++){
   const to=config.wire[i]==='-'?i+3:Number(config.wire[i])+2;
   const [x,y]=points[i],[X,Y]=points[to],active=config.wire[i]!=='-';
   const d=to===5&&i!==2?(i?'M546 139 Q505 139 505 198 V273 Q505 305 477 305 H380 Q355 305 355 278':'M164 139 Q223 139 223 194 V270 Q223 341 289 341 H330 Q355 341 355 278'):i===2?`M${x} ${y} H${X+26} Q${X} ${y} ${X} ${y-26} V${Y}`:`M${x} ${y} C${x+(i?-88:88)} ${y}, ${X} ${Y-68}, ${X} ${Y}`;
   cables+=wire(d,colors[i],active,active&&live);
  }
  const rack=(x,y,w,h)=>rect(x+3,y+8,w,h,13,'#040f19')+rect(x,y,w,h,13,'#6794a7')+rect(x+2,y+2,w-4,h-4,12,'url(#ln-steel)')+rect(x+8,y+8,w-16,h-16,9,'#0a1f31');
  const bulbs=repeat(3,i=>led(304+i*49,252,config.wire.includes(String(i+1))));
  const sockets=points.map(([x,y],i)=>{
   const n=i<3?i:config.wire.indexOf(String(i-2)),on=i<3?config.wire[i]!=='-':n>=0;
   const color=selected===i?'#fff':on?colors[n]:'#88b0c2';
   return (selected===i?dot(x,y,29,'#ffe49255'):'')+rect(x-19,y-17,38,34,8,color)+rect(x-15,y-13,30,26,5,'#071625')+rect(x-11,y-9,22,13,2,on?color:'#284358')+rect(x-5,y+4,10,5,1,on?color:'#284358')+repeat(5,k=>rect(x-9+k*4,y-8,2,6,1,'#ffde82'));
  }).join('');
  return `<svg viewBox="0 0 720 448" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
   <defs>
    <linearGradient id="ln-steel" x2="0" y2="1"><stop stop-color="#55778c"/><stop offset="1" stop-color="#17354b"/></linearGradient>
    <linearGradient id="ln-wall" x2="0.8" y2="1"><stop stop-color="#193c51"/><stop offset="1" stop-color="#08172a"/></linearGradient>
    <linearGradient id="ln-display" x2="0.8" y2="1"><stop stop-color="#0b595e"/><stop offset="1" stop-color="#11223e"/></linearGradient>
    <pattern id="ln-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#abd7ee" opacity=".09" fill="none"/><circle cx="1" cy="1" r="1" fill="#6293a3" opacity=".55"/></pattern>
   </defs>
   ${rect(0,0,720,448,18,'url(#ln-wall)')}${rect(0,0,720,448,18,'url(#ln-grid)')}
   ${wire('M673 152 V205 Q673 217 662 217 H650 V247','#7fb7f5',true,s.wan&&live)}
   ${cables}
   ${text(103,39,'PC · 01',21)}${rect(84,150,29,25,3,'#547385')}${rect(55,172,90,7,3,'#bdd6dd')}
   ${rack(28,53,141,101)}${rect(39,64,119,74,6,'url(#ln-display)')}
   ${text(98,100,'>_',32,'#71f7da')}${rect(56,114,49,4,2,'#90ead8')}${rect(110,114,20,4,2,'#ffce99')}${led(50,145,config.wire[0]!=='-')}
   ${text(103,207,s.ip,17,'#90ead8')}
   ${text(607,39,'R1 · LAN',21)}${rack(545,56,143,100)}
   ${repeat(6,i=>rect(567+i*18,78,10,20,2,'#30516a'))}${repeat(3,i=>led(635+i*15,128,i!==0||config.wire[1]!=='-'))}
   <path d="M586 117h29m-8-7 8 7-8 7m8 8h-29m8-7-8 7 8 7" stroke="#a9d8ef" stroke-width="4" fill="none"/>
   ${text(598,188,gw,17,'#ffc876')}
   ${text(345,53,'LAN · VLAN 10',20,'#acd1de')}${text(345,81,'192.168.10.0 / 26',18,'#acd1de')}
   ${rack(239,180,232,108)}${text(355,215,'SW1',24)}
   ${repeat(10,i=>rect(268+i*18,227,13,11,2,'#467589')+rect(270+i*18,229,9,6,1,'#0e1b2b'))}${bulbs}
   ${text(313,161,'P1',21,colors[0])}${text(395,161,'P2',21,colors[1])}${text(308,315,'P3',21,colors[2])}
   ${text(603,303,'SRV · DNS / DHCP',19)}${rack(485,315,201,87)}
   ${repeat(3,j=>rect(512,327+22*j,161,18,4,'#325269')+rect(520,331+22*j,74,10,2,'#132b40')+repeat(8,k=>rect(526+k*8,332+22*j,3,7,1,'#547383'))+led(643,336+22*j,j===0?config.wire[2]!=='-':j===1?config.dhcp:true)+led(659,336+22*j,true))}
   ${text(589,429,dns,18,colors[2])}
   ${rect(507,225,199,50,16,'#162e46')}${text(597,246,'WEB · 443',16)}${text(597,266,web,16,'#b7dafa')}${led(687,250,config.https)}
   ${rect(20,257,192,158,14,'#091c2c')}${text(116,286,'PATCH PLAN',17,'#9cc0cf')}
   ${repeat(3,j=>text(115,320+j*33,names[j]+'  ↔  P'+(j+1),19,colors[j]))}
   ${sockets}</svg>`;
 }
 function restore(i,values){
  const c=fresh(i);
  for(const key of missions[i][4]){
   const v=values?.[key];
   if(key==='wire'){
    if(typeof v==='string'&&/^[123-]{3}$/.test(v)&&new Set(v.replaceAll('-','')).size===v.replaceAll('-','').length)c.wire=v;
   }else if(settings[key][3].includes(v))c[key]=v;
  }
  return c;
 }
 function state(key){
  const n=read(key).network||{};
  return {index:Number.isInteger(n.index)&&missions[n.index]?n.index:0,best:n.best||{},runs:n.runs||{}};
 }
 function finish(key,i,stars){
  const d=read(key),n=state(key),previous=Number(n.best[i])||0;
  const coins=previous?0:8;
  d.coins+=coins;n.best[i]=Math.max(previous,stars);delete n.runs[i];n.index=Math.min(i+1,missions.length-1);d.network=n;
  return {ok:save(key,d),coins,total:d.coins};
 }
 function mount(modal,lang,key,back){
  const locale=lang==='fa'?1:lang==='en'?2:0,T=(...a)=>a[locale];
  const q=s=>modal.querySelector(s),all=s=>modal.querySelectorAll(s);
  const on=T('Ein','روشن','On'),off=T('Aus','خاموش','Off');
  const title=T('Mission','مأموریت','Mission'),check=T('Netz prüfen','بررسی شبکه','Test network'),hint=T('Hinweis','راهنمایی','Hint'),reset=T('Neu starten','شروع دوباره','Restart');
  const instruction=T('Tippe zwei Buchsen an. Wiederholen trennt das Kabel.','دو پورت را لمس کن. برای جدا کردن کابل، همان دو پورت را دوباره بزن.','Tap two ports. Repeat the same pair to disconnect.');
  const savedError=T('Lokaler Speicher nicht verfügbar.','امکان ذخیره در مرورگر نیست.','Local storage unavailable.');
  let level,config,selected=-1,tries,help,done,wireMode,confetti;
  const fmt=(k,v)=>typeof v==='boolean'?(v?on:off):k==='mask'?'/'+v+' · 255.255.255.'+(256-2**(32-v)):k==='pool'?prefix+v+' – .'+(v+9):String(v);
  const report=(msg,kind='')=>{const box=q('.ln-report');box.className='ln-report '+kind;box.textContent=msg};
  function keep(){
   if(done)return;
   const d=read(key),n=state(key);n.index=level;n.runs[level]={config,tries,help};d.network=n;
   if(!save(key,d))q('.ln-warn').textContent=savedError;
  }
  function launch(i,clean=false){
   clearTimeout(confetti);
   const n=state(key),r=clean?null:n.runs[i],m=missions[i];
   level=i;config=restore(i,r?.config);selected=-1;done=false;wireMode=m[4].includes('wire');
   tries=Number(r?.tries)||0;help=Number(r?.help)||0;
   const marks=missions.map((_,j)=>Number(n.best[j])||0);
   const fields=m[4].filter(k=>k!=='wire').map(k=>`<label>${settings[k][locale]}<select dir="ltr" data-set="${k}">${settings[k][3].map((v,j)=>`<option value="${j}" ${v===config[k]?'selected':''}>${fmt(k,v)}</option>`).join('')}</select></label>`).join('');
   modal.innerHTML=`<header class="ln-top"><button class="ln-exit">${T('Zurück','برگشت','Back')}</button><h2 id="modalTitle" dir="ltr">Lumo Network</h2><span class="ln-bank" dir="ltr">🪙 ${Number(read(key).coins)||0}</span></header>
   <div class="ln-levels"><label>${title} <select class="ln-select">${missions.map((x,j)=>`<option value="${j}" ${j===i?'selected':''}>${j+1} · ${x[locale]} ${'★'.repeat(clamp(marks[j],0,3))}</option>`).join('')}</select></label>
   <strong dir="ltr">★ ${marks.reduce((a,b)=>a+b,0)}/30</strong><progress max="10" value="${marks.filter(Boolean).length}" aria-label="${title}"></progress></div>
   <div class="ln-body">
    <div class="ln-lab">
     <div class="ln-coach"><img src="assets/mascot/cat.webp" alt="Lumo"><div><h3>${m[locale]}</h3><p>${jobs[i][locale]}</p></div></div>
     <div class="ln-board" dir="ltr"><div class="ln-art"></div>${wireMode?points.map(([x,y],j)=>`<button data-jack="${j}" aria-label="${names[j]}" title="${names[j]}" style="left:${x/7.2}%;top:${y/4.48}%"></button>`).join(''):''}</div>
     <div class="ln-ports" dir="ltr"></div>
     <div class="ln-diag"><b>${T('Diagnose','عیب‌یابی','Diagnostics')}</b>${['IP','Ping SRV','Ping WEB','DNS','HTTPS'].map((s,j)=>`<button data-test="${j}" dir="ltr">${s}</button>`).join('')}</div>
     <output class="ln-terminal" dir="ltr" aria-live="polite"></output>
    </div>
    <div class="ln-console">
     <div class="ln-target"><strong>${T('Auftrag','هدف','Goal')}</strong><bdi>https://campus.test</bdi><span class="ln-state"></span></div>
     <div class="ln-checks"></div>
     ${wireMode?'<p class="ln-wire-note">'+instruction+'</p>':''}
     ${i===2?'<p dir="ltr">PC · 192.168.10.20 &nbsp; / &nbsp; PRN · .21</p>':''}
     ${m[4].includes('pool')?'<p>'+T('Reserviert','رزرو شده','Reserved')+' <bdi>.1 – .29</bdi> · DHCP /26</p>':''}
     <div class="ln-settings">${fields}</div>
     <div class="ln-report" role="status"></div>
     <div class="ln-actions"><button class="ln-check">${check}</button><button class="ln-hint">✧ ${hint}</button><button class="ln-reset">${reset}</button></div>
     <details class="ln-rules"><summary>${T('Labor & Punkte','راهنمای بازی و امتیازها','Lab guide & scoring')}</summary>
     <p>${T('Das ist eine Simulation. Der Switch verbindet Geräte im LAN. R1 führt zu WEB. SRV vergibt Adressen und beantwortet DNS-Anfragen. Teste von links nach rechts.','این یک شبیه‌سازی است. سوئیچ دستگاه‌های محلی را به هم وصل می‌کند. روتر R1 مسیر سایت را فراهم می‌کند. سرور SRV آدرس IP می‌دهد و نام سایت را به IP تبدیل می‌کند. تست‌ها را از IP تا HTTPS دنبال کن.','This is a simulation. The switch connects local devices. R1 routes traffic to WEB. SRV assigns addresses and resolves names. Run the tests from IP to HTTPS.')}</p>
     <p>${T('Erster Erfolg pro Mission +8 Münzen. Von drei Sternen verlierst du einen für Hilfe und einen ab zwei Fehlversuchen. Diagnosen sind kostenlos.','اولین پیروزی در هر مأموریت ۸ سکه دارد. از سه ستاره، یکی با گرفتن راهنمایی و یکی بعد از دومین بررسی ناموفق کم می‌شود. تست‌های عیب‌یابی رایگان‌اند.','Earn 8 coins on the first win per mission. Start with three stars. Using a hint costs one star and two failed checks cost another. Diagnostics are free.')}</p></details>
     <div class="ln-warn" role="alert"></div>
    </div>
   </div>`;
   q('.ln-exit').onclick=exit;
   q('.ln-select').onchange=e=>launch(Number(e.target.value));
   q('.ln-reset').onclick=()=>{if(done||confirm(T('Diese Mission zurücksetzen?','این مأموریت از ابتدا شروع شود؟','Restart this mission?')))launch(i,true)};
   q('.ln-check').onclick=verify;
   q('.ln-hint').onclick=guide;
   all('[data-jack]').forEach(b=>b.onclick=()=>jack(Number(b.dataset.jack)));
   all('[data-test]').forEach(b=>b.onclick=()=>test(Number(b.dataset.test)));
   all('[data-set]').forEach(b=>b.onchange=()=>{
    if(done)return;const k=b.dataset.set;config[k]=settings[k][3][Number(b.value)];refresh();
    report(T('Änderung übernommen. Teste den Weg.','تغییر اعمال شد. مسیر را آزمایش کن.','Change applied. Test the path.'));
   });
   refresh();report(wireMode?instruction:T('Wähle einen Diagnosetest oder ändere die Einstellungen.','یک تست عیب‌یابی را انتخاب کن یا تنظیمات را تغییر بده.','Run a diagnostic or change the settings.'));
   modal.scrollTop=0;
  }
  function clamp(n,a,b){return Math.max(a,Math.min(n,b))}
  function refresh(){
   const s=inspect(config);
   q('.ln-art').innerHTML=scheme(config,selected,s.won);
   all('[data-jack]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.jack)===selected)));
   q('.ln-ports').innerHTML=Array.from(config.wire,(v,i)=>`<span style="color:${colors[i]}">${names[i]} ${v==='-'?'○ —':('● P'+v)}</span>`).join('');
   q('.ln-state').textContent=s.page?T('Online','آنلاین','Online'):T('Offline','قطع','Offline');
   q('.ln-state').classList.toggle('ok',s.page);
   q('.ln-checks').innerHTML=[['Link',s.link],['LAN',s.local],['WAN',s.wan],['DNS',s.answer===web],['HTTPS',s.page]].map(([k,ok])=>`<span class="${ok?'ok':''}">${ok?'✓':'×'} ${k}</span>`).join('');
   all('[data-test]').forEach(b=>b.setAttribute('aria-pressed','false'));
   all('.ln-attention').forEach(el=>el.classList.remove('ln-attention'));
   q('.ln-terminal').textContent='PC  '+s.ip+' /'+(config.mode==='auto'&&!s.lease?16:config.mask)+'  ·  '+(config.mode==='auto'?(s.lease?'DHCP ACK':'APIPA'):'STATIC');
   keep();
  }
  function jack(i){
   if(done)return;
   if(selected===i){selected=-1;report(instruction)}
   else if(selected<0){selected=i;report(names[i]+' · '+T('Jetzt das andere Ende wählen.','حالا سر دیگر کابل را انتخاب کن.','Select the other end.'))}
   else if((selected<3)===(i<3)){selected=i;report(T('Verbinde ein Gerät mit einem Switch-Port.','یک دستگاه را به یکی از پورت‌های سوئیچ وصل کن.','Connect a device to a switch port.'),'error')}
   else{
    const j=Math.min(selected,i),p=String(Math.max(selected,i)-2);
    config.wire=connect(config.wire,j,p);selected=-1;
    const match=config.wire[j]===String(j+1);
    report(config.wire==='123'?T('Patchplan stimmt! Prüfe jetzt das Netz.','کابل‌کشی درست شد! حالا شبکه را بررسی کن.','Cabling matches! Test the network now.'):config.wire[j]==='-'?instruction:match?T('Richtig verbunden.','این اتصال درست است.','Connected correctly.'):T('Link aktiv, aber der Port weicht vom Plan ab.','کابل وصل است، ولی پورت با نقشه مطابقت ندارد.','Link up, but the port differs from the plan.'),match?'good':'');
   }
   refresh();
  }
  function test(i){
   const s=inspect(config),ping=ok=>ok?'ICMP  ·  4/4  ·  1 ms':'ICMP  ·  0/4  ·  timeout';
   const lines=[
    'IPv4   '+s.ip+'/'+(config.mode==='auto'&&!s.lease?16:config.mask)+'\nGW     '+(config.mode==='auto'&&!s.lease?'—':config.gateway)+'   DNS  '+(config.mode==='auto'&&!s.lease?'—':config.resolver),
    'PING  '+dns+'\n'+ping(s.local),
    'PING  '+web+'\n'+ping(s.wan),
    'DNS   '+domain+'  @'+config.resolver+'\n'+(s.answer?'A     '+s.answer:'timeout'),
    'GET   https://'+domain+'\n'+(!s.answer?'DNS timeout':s.answer!==web?'A → '+s.answer+' · wrong host':!s.wan?'No route':!config.https?'TCP 443 · refused':'HTTP 200 OK')
   ];
   q('.ln-terminal').textContent=lines[i];
   const arrows=q('.ln-art');
   arrows.classList.remove('ln-probe');void arrows.offsetWidth;arrows.classList.add('ln-probe');
   all('[data-test]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.test)===i)));
   const layer=['PC','LAN','WAN','DNS','HTTPS'][i];
   if(!done)report(layer+' · '+[
    T('Vergleiche IP, Präfix und Gateway mit dem Plan.','آدرس، پیشوند و دروازه را با نقشه مقایسه کن.','Compare IP, prefix and gateway to the plan.'),
    T('Prüft den lokalen Server ohne DNS.','ارتباط با سرور داخلی را بدون DNS بررسی می‌کند.','Tests the local server without DNS.'),
    T('Prüft den Weg über den Router ohne DNS.','مسیر خروجی روتر را بدون DNS بررسی می‌کند.','Tests routing without DNS.'),
    T('Die Antwort muss mit WEB übereinstimmen.','آدرس پاسخ باید با WEB یکی باشد.','The answer must match WEB.'),
    T('Nur HTTP 200 bestätigt den Abruf in diesem Labor.','در این آزمایش، HTTP 200 یعنی صفحه باز شده است.','HTTP 200 confirms the page loaded in this lab.')
   ][i]);
  }
  function guide(){
   const k=inspect(config).bad[0];
   if(!k){report(T('Jetzt das Netz prüfen.','حالا شبکه را بررسی کن.','Test the network now.'));return}
   help++;keep();report(hints[k][locale],'tip');
  }
  function verify(){
   if(done)return;
   const s=inspect(config);test(4);
   if(!s.won){
    tries++;keep();report(faults[s.bad[0]][locale]+' · '+T('Prüfe die markierte Stelle.','قسمت مشخص‌شده را بررسی کن.','Check the highlighted area.'),'error');
    const el=q('[data-set="'+s.bad[0]+'"]')||q('.ln-board');el.classList.remove('ln-attention');void el.offsetWidth;el.classList.add('ln-attention');return;
   }
   done=true;const stars=clamp(3-(help?1:0)-(tries>1?1:0),1,3);
   const result=finish(key,level,stars);
   if(!result.ok)q('.ln-warn').textContent=savedError;
   q('.ln-bank').textContent='🪙 '+result.total;
   q('.ln-board').classList.add('ln-won');
   if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)q('.ln-coach img').src='assets/mascot/cat-loop.webp';
   q('.ln-coach').classList.add('ln-happy');
   confetti=setTimeout(()=>{if(modal.dataset.panel==='network')q('.ln-coach')?.classList.remove('ln-happy')},2400);
   q('.ln-coach h3').textContent=T('Online! Gut gemacht.','شبکه وصل شد! آفرین.','Online! Nice work.');
   q('.ln-coach p').textContent=level===9?T('Der Schulbetrieb kann weitergehen.','پورتال مکتب دوباره در دسترس است.','The school portal is back up.'):hints[missions[level][4].at(-1)][locale];
   report('★'.repeat(stars)+'  ·  HTTP 200 OK'+(result.coins&&result.ok?'  ·  +8 🪙':''),'good');
   all('[data-jack],[data-set],.ln-hint').forEach(b=>b.disabled=true);
   const n=state(key),best=Object.values(n.best);
   q('.ln-levels strong').textContent='★ '+best.reduce((a,b)=>a+Number(b),0)+'/30';
   q('progress').value=best.length;
   q('.ln-select').options[level].textContent=(level+1)+' · '+missions[level][locale]+' '+ '★'.repeat(n.best[level]||stars);
   if(best.length===10)q('.ln-coach h3').textContent=T('Alle zehn Missionen geschafft!','هر ده مأموریت را تمام کردی!','All ten missions complete!');
   const b=q('.ln-check');b.textContent=level===9?T('Zur Auswahl','انتخاب مأموریت','Choose mission'):T('Weiter →','مرحلهٔ بعد','Next →');
   b.onclick=()=>{if(level===9){q('.ln-select').scrollIntoView({block:'nearest'});q('.ln-select').focus()}else launch(level+1)};
  }
  function stop(){clearTimeout(confetti);modal.classList.remove('ln-game');modal.removeEventListener('cancel',exit);modal.removeEventListener('close',stop)}
  function exit(e){e?.preventDefault();stop();back()}
  modal.dataset.panel='network';modal.classList.add('ln-game');modal.addEventListener('close',stop);modal.addEventListener('cancel',exit);
  launch(state(key).index);
 }
 return {mount,inspect,fresh,connect,restore,finish,reward,state,scheme,missions};
})();


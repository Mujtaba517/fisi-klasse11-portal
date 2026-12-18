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
 switch(key){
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

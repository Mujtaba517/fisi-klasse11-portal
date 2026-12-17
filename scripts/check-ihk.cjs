const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const s={console,localStorage:{getItem:()=>null,setItem(){}},sessionStorage:{getItem:()=>null,setItem(){}},document:{addEventListener(){}}};s.window=s;s.LernovaCat={html:()=>'<span>mascot fixture</span>'};vm.createContext(s);
for(const file of ['learning-catalog.js','learning-revised.js','learning-expanded.js','lessons/fachpraxis.js','lessons/fachpraxis-ios.js','learning-fachpraxis-ios.js','learning-ihk.js','learning-labs.js','learning-media.js','lumo-template-v2.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),s,{filename:file});
const app=fs.readFileSync(path.join(root,'learning-app-v3.js'),'utf8');vm.runInContext(app.slice(0,app.indexOf("$('#langBtn').onclick=")),s);
const report=vm.runInContext(`(()=>{
 if(EXAM_AREAS.reduce((n,a)=>n+a.weight,0)!==100)throw Error('Exam weights');
 for(const a of EXAM_AREAS)for(const key of a.links){const [id,k]=key.split('/');const c=CATALOG.find(x=>x.id===id);if(!c||!lesson(c,k))throw Error('Invalid exam path '+key)}
 for(const [ip,p,n,b,h] of [['192.168.10.77',26,'192.168.10.64','192.168.10.127',62],['172.16.5.200',27,'172.16.5.192','172.16.5.223',30],['10.255.255.254',8,'10.0.0.0','10.255.255.255',16777214],['255.255.255.254',30,'255.255.255.252','255.255.255.255',2]]){const r=subnetResult(ip,p);if(r.network!==n||r.broadcast!==b||r.hosts!==h)throw Error('Subnet '+ip+'/'+p)}
 for(const x of [['1.2.3',24],['1.2.3.256',24],['1.2.3.4',31],['1.2.3.4',null],['1.2.3.4',24.5],['1e2.2.3.4',24]])if(subnetResult(...x))throw Error('Invalid input accepted');
 if(subnetResult('192.168.10.64',26).addressRole!=='network'||subnetResult('192.168.10.127',26).addressRole!=='broadcast')throw Error('Reserved role');
 const ios=CATALOG.find(c=>c.id==='fachpraxis');if(!ios.order.includes('ssh')||!ios.order.includes('tftp'))throw Error('Existing IOS lessons lost');
 let rendered=0;for(const c of CATALOG)for(const k of c.order)for(const language of ['de','fa']){lang=language;const html=lessonPage(c,k);if(!html.includes(esc(lesson(c,k).title))||/>undefined<|\\[object Object\\]/.test(html))throw Error('Broken lesson '+c.id+'/'+k);rendered++}
 for(const k of ['uml','bpmn','ki'])for(const language of ['de','fa']){const l=REVISED['ihk-methoden/'+k][language];for(const field of ['title','goal','definition','explanation','example','mistake','summary','q','feedback'])if(!l[field])throw Error('Incomplete new lesson');if(l.options.length!==3||l.terms.length<3)throw Error('Incomplete practice')}
 for(const language of ['de','fa']){lang=language;const html=examCenter();if(!html.includes(language==='fa'?'۲۰۲۶':'2026')||!html.includes('#course/ihk-methoden'))throw Error('Missing guide')}
 for(const g of ['10','11','12']){const bank=bankFor(g);if(!bank.length||bank.some(c=>c.grade!==g))throw Error('Grade leakage')}
 if(new Set(CARD_BANK.map(c=>c.id)).size!==CARD_BANK.length)throw Error('Duplicate cards');
 return {lessons:CATALOG.reduce((n,c)=>n+c.order.length,0),rendered,cards:CARD_BANK.length,iosLessons:ios.order.length,newLessons:3};
})()`,s);assert.equal(report.lessons,112);console.log(JSON.stringify(report));

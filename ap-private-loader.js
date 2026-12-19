/* Private question source. No question content is bundled in this public client. */
(() => {
'use strict';
const SOURCE='https://lernova-ap-training-mujtaba.kindheartedsaffron32.chatgpt.site';
const MAX=8*1024*1024;
function text(v,max=300){if(typeof v!=='string'||v.length>max)throw Error('Invalid text');return v;}
function identifier(v){if(typeof v!=='string'||!/^[a-z0-9-]{1,120}$/.test(v))throw Error('Invalid ID');return v;}
function readTable(input){
 if(input){if(!Array.isArray(input.headers)||!input.headers.length||input.headers.length>30||!Array.isArray(input.rows)||input.rows.length>250)throw Error('Invalid table');return {headers:input.headers.map(v=>text(v,1000)),rows:input.rows.map(row=>{if(!Array.isArray(row)||row.length!==input.headers.length)throw Error('Invalid table row');return row.map(v=>typeof v==='number'&&Number.isFinite(v)?v:text(v,10000));})};}
}
function validate(c){if(!c||!Array.isArray(c.banks)||!c.banks.length||c.banks.length>100||JSON.stringify(c).length>MAX)throw Error('Invalid question collection');const ids=new Set(),bankIds=new Set();let count=0;
 const banks=c.banks.map(b=>{identifier(b.id);if(bankIds.has(b.id))throw Error('Duplicate bank');bankIds.add(b.id);if(!['AP1','AP2','Alt'].includes(b.phase)||!Array.isArray(b.questions)||!b.questions.length||b.questions.length>2000)throw Error('Invalid bank');
 const questions=b.questions.map(q=>{identifier(q.id);if(ids.has(q.id))throw Error('Duplicate question');ids.add(q.id);count++;if(!['mc','number','short','exact'].includes(q.type)||!Array.isArray(q.hints)||q.hints.length!==2)throw Error('Invalid question');const out={id:q.id,type:q.type,ref:text(q.ref,100),topic:text(q.topic,200),prompt:text(q.prompt,20000),explain:text(q.explain,30000),hints:q.hints.map(h=>text(h,10000)),unit:text(q.unit||'',100),context:text(q.context||'',30000),options:null,rubric:null,table:null,code:q.code?text(q.code,50000):null};
 if(q.type==='mc'){if(!Array.isArray(q.options)||q.options.length!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3)throw Error('Invalid choices');out.options=q.options.map(v=>text(v,10000));if(new Set(out.options).size!==4)throw Error('Duplicate choices');out.answer=q.answer;}else if(q.type==='number'){if(!Number.isFinite(q.answer))throw Error('Invalid numeric key');out.answer=q.answer;}else{out.answer=text(q.answer,30000);if(q.type==='short'){if(!Array.isArray(q.rubric)||!q.rubric.length||q.rubric.length>30)throw Error('Invalid rubric');out.rubric=q.rubric.map(v=>text(v,10000));}}
 if(q.table)out.table=readTable(q.table);
 if(q.i18n){
  out.i18n={};
  for(const lang of ['en','fa']){
   const copy=q.i18n[lang];
   if(!copy || !Array.isArray(copy.hints) || copy.hints.length!==2)throw Error('Missing translation');
   // Only display text may vary. IDs, exercise type, numeric keys and grading stay canonical.
   const row={topic:text(copy.topic,200),prompt:text(copy.prompt,20000),explain:text(copy.explain,30000),
     hints:copy.hints.map(h=>text(h,10000))};
   if(out.context)row.context=text(copy.context,30000);
   if(out.unit)row.unit=text(copy.unit,100);
   if(out.code)row.code=text(copy.code,50000);
   if(out.table){
    row.table=readTable(copy.table);
    if(!row.table || row.table.headers.length!==out.table.headers.length || row.table.rows.length!==out.table.rows.length)throw Error('Translated table mismatch');
   }
   if(out.type==='mc'){
    if(!Array.isArray(copy.options)||copy.options.length!==out.options.length)throw Error('Translated options mismatch');
    row.options=copy.options.map(s=>text(s,10000));
    if(new Set(row.options).size!==row.options.length)throw Error('Duplicate translated options');
   }
   if(out.type==='short'){
    row.answer=text(copy.answer,30000);
    if(!Array.isArray(copy.rubric)||copy.rubric.length!==out.rubric.length)throw Error('Translated rubric mismatch');
    row.rubric=copy.rubric.map(s=>text(s,10000));
   }
   out.i18n[lang]=row;
  }
 }
 return out;});
 return {id:b.id,title:text(b.title),phase:b.phase,year:text(b.year,30),subject:text(b.subject),source:text(b.source||'',2000),coverage:text(b.coverage||'',10000),minutes:Math.max(1,Math.min(240,Number(b.minutes)||90)),questions,references:(Array.isArray(b.references)?b.references:[]).slice(0,30).map(u=>{const url=new URL(text(u,2000));if(url.protocol!=='https:'||url.username||url.password)throw Error('Invalid reference URL');return url.href;})};});
 if(count>5000)throw Error('Too many questions');const pending=(Array.isArray(c.pending)?c.pending:[]).slice(0,300).map(b=>({title:text(b.title),phase:text(b.phase,20),year:text(b.year,30),reason:text(b.reason,3000)}));return {banks,pending,legacy:text(c.legacy||'',3000),audit:{readyBanks:banks.length,readyQuestions:count,remainingBanks:pending.length}};}
function progressValid(data,b){try{if(!data||!data.session)return false;const s=data.session,ids=new Set(b.questions.map(q=>q.id));if(s.bank!==b.id||!['learn','exam'].includes(s.mode)||!Array.isArray(s.ids)||!s.ids.length||new Set(s.ids).size!==s.ids.length||s.ids.some(id=>!ids.has(id))||!Number.isInteger(s.index)||s.index<0||s.index>=s.ids.length||!Number.isFinite(s.deadline)||!Number.isFinite(s.started)||!s.answers||!s.order||!s.marks)return false;if(JSON.stringify(data).length>2*1024*1024)return false;
 for(const q of b.questions.filter(q=>s.ids.includes(q.id))){if(q.options){const order=s.order[q.id];if(!Array.isArray(order)||order.length!==4||[0,1,2,3].some(i=>!order.includes(i)))return false;}const a=s.answers[q.id];if(!a)continue;if(typeof a!=='object'||Array.isArray(a))return false;if(a.value!==undefined&&(q.type==='mc'?(!Number.isInteger(a.value)||a.value<0||a.value>3):(typeof a.value!=='string'||a.value.length>30000)))return false;if(a.work!==undefined&&(typeof a.work!=='string'||a.work.length>30000))return false;if(a.hintLevel!==undefined&&(!Number.isInteger(a.hintLevel)||a.hintLevel<0||a.hintLevel>2))return false;}return true;}catch{return false;}}
window.APPrivateCore={validate,progressValid,MAX};
let account={};try{account=JSON.parse(sessionStorage.getItem('fisi-auth')||'{}')||{};}catch{}
const user=String(account.id||account.username||'guest');const scope='lernova-ap-v2:'+user+':';
const opened=new Promise((resolve,reject)=>{const r=indexedDB.open('lernova-question-collections',1);r.onupgradeneeded=()=>r.result.createObjectStore('collections');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
async function record(value,remove=false){const db=await opened;return new Promise((resolve,reject)=>{const tx=db.transaction('collections',value!==undefined||remove?'readwrite':'readonly');const s=tx.objectStore('collections'),r=remove?s.delete(user):value===undefined?s.get(user):s.put(value,user);let result;r.onsuccess=()=>result=r.result;tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
let popup=null,nonce=null,settle=null;
window.addEventListener('message',async event=>{if(event.origin!==SOURCE||event.source!==popup||!nonce||event.data?.type!=='lernova-ap-private-v1'||event.data.request!==nonce)return;const resolve=settle;settle=null;nonce=null;try{const collection=validate(event.data.collection);await record(collection);const p=event.data.progress;
 if(p&&typeof p==='object'){for(const b of collection.banks){if(progressValid(p[b.id],b)&&!localStorage.getItem(scope+b.id))localStorage.setItem(scope+b.id,JSON.stringify(p[b.id]));}}
 try{popup?.close();}catch{}resolve?.({collection});}catch{resolve?.({error:'Die private Sammlung konnte nicht sicher übernommen werden. / مجموعهٔ خصوصی دریافت نشد.'});}});
function connect(){if(settle){settle({error:'Neue Verbindung gestartet.'});settle=null;}return new Promise(resolve=>{if(account.role==='guest'||user==='guest'){resolve({error:'Bitte zuerst mit deinem eigenen Lernova-Profil anmelden. / اول با حساب خودت وارد Lernova شو.'});return;}nonce=crypto.randomUUID();settle=resolve;const url=new URL(SOURCE+'/connect.html');url.searchParams.set('lernovaConnect','1');url.searchParams.set('request',nonce);url.searchParams.set('portal',window.location.origin);popup=window.open(url.href,'lernova-ap-private-source-'+nonce,'popup,width=1080,height=820');if(!popup){nonce=null;settle=null;resolve({error:'Popup wurde blockiert. Erlaube das Fenster für die private Verbindung. / پنجرهٔ اتصال مسدود شد؛ باز شدن آن را اجازه بده.'});}});}
window.APPrivate={scope,user,async load(){try{const value=await record();return value?validate(value):null;}catch{return null;}},connect,async disconnect(){if(!confirm('Private Fragen und AP-Antworten dieses Profils auf diesem Gerät entfernen? / سؤال‌ها و پاسخ‌های AP این پروفایل از این دستگاه حذف شوند؟'))return false;await record(undefined,true);for(const k of Object.keys(localStorage))if(k.startsWith(scope))localStorage.removeItem(k);return true;},openSource(){window.open(SOURCE,'_blank','noopener,noreferrer');}};
})();

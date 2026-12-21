// Only plain text deltas and attachment references are saved. The original
// renderer owns the structure, links, diagrams, exercises and lesson IDs.
window.CatalogEditor=(()=>{
 const names={de:'Deutsch',fa:'فارسی',en:'English'};
 const t=(de,fa,en)=>state.lang==='fa'?fa:state.lang==='en'?en:de;
 const label=()=>t('Lektion bearbeiten','ویرایش درس','Edit lesson');
 const overrides=new Map();
 let requested='',original=false,loading=null;
 function heading(id,code){
  const title=overrides.get(id)?.[code]?.title;
  return !original&&typeof title==='string'&&title.trim()?title:null;
 }
 function source(id,code){
  const previous=state.lang,oldLang=lang;
  try{
   state.lang=lang=code;original=true;
   return lessonView(id);
  }finally{original=false;state.lang=previous;lang=oldLang}
 }
 function scan(article){
  const walker=document.createTreeWalker(article,4),fields=[],counts=new Map();
  let node;
  while((node=walker.nextNode())){
   const el=node.parentElement,text=node.data.trim();
   if(!text||el.closest('h1,.trail,.lesson-feed,.actions,.catalog-tools,.catalog-extra,.catalog-status,.movie,script,style,svg,button:not(.fu-picture),.fu-expand,[aria-hidden="true"]'))continue;
   const n=counts.get(text)||0;counts.set(text,n+1);
   fields.push({node,text,n,short:!!el.closest('summary,h2,h3,dt,th,strong,figcaption,.fu-caption')});
  }
  const visuals=Array.from(article.querySelectorAll('figure,.movie')).filter(el=>!el.parentElement.closest('figure,.movie,.catalog-tools,.catalog-extra,.lesson-feed'));
  return {fields,visuals};
 }
 function changes(tr){
  const map=new Map();
  for(const entry of Array.isArray(tr?.edits)?tr.edits:[]){
   if(Array.isArray(entry)&&typeof entry[2]==='string')map.set(JSON.stringify(entry.slice(0,2)),entry[2]);
  }
  return f=>map.get(JSON.stringify([f.text,f.n]))??f.text;
 }
 // Persist plain strings and validated formatting, never HTML.
 function paint(el,style={}){
  const [bold,italic,size,angle,align,color]=Array.isArray(style)?style:[];
  el.style.fontWeight=bold===true?'700':'';
  el.style.fontStyle=italic===true?'italic':'';
  el.style.fontSize=Number.isInteger(size)&&size>=10&&size<=80?size+'px':'';
  el.style.rotate=Number.isInteger(angle)&&Math.abs(angle)<=180&&angle?angle+'deg':'';
  el.style.textAlign=['left','center','right','justify'].includes(align)?align:'';
  el.style.color=/^#[0-9a-f]{6}$/i.test(color)?color:'';
  el.style.display=el.style.textAlign?'block':el.style.rotate?'inline-block':'';
 }
 function show(el,item){
  paint(el,item.style);
  el.replaceChildren();
  let pos=0;
  for(const [a,b,s] of item.runs||[]){
   if(!Number.isInteger(a)||!Number.isInteger(b)||a<pos||b<=a||b>item.value.length)continue;
   const mark=document.createElement('span');paint(mark,s);
   mark.textContent=item.value.slice(a,b);el.append(item.value.slice(pos,a),mark);pos=b;
  }
  el.append(item.value.slice(pos));
 }
 function apply(article,tr={},editing=false){
  const {fields,visuals}=scan(article),read=changes(tr);
  const title=article.querySelector('h1'),extra=article.querySelector('.catalog-extra p');
  const records=[],formats=new Map((tr.layout||[]).map(x=>[JSON.stringify(x.key),x]));
  function attach(key,value,node,part){
   const layout=formats.get(JSON.stringify(key))||{};
   const item={value,style:layout.style||[],runs:layout.runs||[],part,key,more:[]};
   if(!editing&&!layout&&part&&value===part.text)return;
   const el=document.createElement('span');el.className='ln-text';
   if(part){
    const raw=node.data;
    node.replaceWith(raw.match(/^\s*/)[0],el,raw.match(/\s*$/)[0]);
   }else node.replaceChildren(el);
   item.el=el;show(el,item);records.push(item);
   let last=el;
   for(const block of layout.more||[]){
    if(typeof block.value!=='string')continue;
    const sub={...block,el:document.createElement('span'),parent:item};
    sub.el.className='ln-text ln-added';last.after(sub.el);last=sub.el;show(last,sub);item.more.push(sub);
   }
  }
  if(title)attach('title',title.textContent,title);
  for(const f of fields)attach([f.text,f.n],read(f),f.node,f);
  if(extra)attach('extra',extra.textContent,extra);
  for(const i of tr.hidden||[])if(Number.isInteger(i)&&visuals[i])visuals[i].hidden=true;
  return {records,visuals};
 }
 async function titles(){
  if(!loading)loading=LernovaSB.rest('GET','lernova_lessons?deleted_at=is.null&builtin_key=not.is.null&select=builtin_key,de:translations->de->>title,fa:translations->fa->>title,en:translations->en->>title')
   .then(rows=>{for(const r of rows)if(!overrides.has(r.builtin_key))overrides.set(r.builtin_key,Object.fromEntries(Object.keys(names).map(k=>[k,{title:r[k]}])))})
   .catch(()=>{loading=null});
  await loading;
 }
 function refreshTitles(){
  for(const a of document.querySelectorAll('a[href^="#lesson/"]')){
   const id=a.getAttribute('href').slice(8),h=a.querySelector('h3,h2');
   if(h&&lessons[id]&&heading(id,state.lang))h.textContent=title(id);
  }
 }
 function course(){
  if(account.role!=='admin')return;
  for(const a of document.querySelectorAll('.rows a.row[href^="#lesson/"]')){
   const id=a.getAttribute('href').slice(8);
   if(!lessons[id])continue;
   const b=document.createElement('button');b.type='button';b.className='textlink catalog-edit-link';
   b.textContent='✎ '+label();b.setAttribute('aria-label',label()+' · '+title(id));
   b.onclick=()=>{if(document.querySelector('#studioForm')?.canLeave?.()===false)return;requested=id;navigate('lesson/'+id)};
   a.after(b);
  }
 }
 function formFor(id,row,host,model){
  const {control,types,present,mediaRequest,bucket}=LessonStudio;
  const article=host.closest('article'),code=state.lang,tr=row?.translations?.[code]||{};
  const {records,visuals}=model,files=[...(row?.media||[])];
  const form=document.createElement('form');form.id='studioForm';form.className='ln-bar';
  form.innerHTML='<div class="ln-row"></div><div class="ln-row"></div><details><summary></summary><div class="ln-options"><input type="file" multiple><div class="lesson-files"></div></div></details><div role="status"></div>';
  const q=s=>form.querySelector(s),actions=q('.ln-row'),bar=actions.nextElementSibling,status=q('[role=status]'),input=q('input'),options=q('.ln-options');
  input.accept=Object.keys(types).join(',');
  q('summary').textContent=t('Medien & Optionen','رسانه و تنظیمات','Media & options');
  let dirty=false,busy=false,current=records[0],range=null;
  const history=[],future=[];
  const data=x=>({value:x.value,style:x.style,runs:x.runs});
  const fields={[code]:{heading:records[0].el,read(){
   const edits=[],layout=[];
   for(const r of records){
    if(r.part&&r.value!==r.part.text)edits.push([...r.key,r.value]);
    const more=r.more.filter(x=>x.value.trim()).map(data);
    if(more.length||r.style.some(Boolean)||r.runs.length)layout.push({key:r.key,style:r.style,runs:r.runs,more});
   }
   return {...tr,title:records[0].value.trim(),edits,layout,extra:records.find(x=>x.key==='extra')?.value||'',hidden:visuals.flatMap((v,i)=>v.hidden?[i]:[])};
  }}};
  const remember=(x)=>{history.push([x,data(x)]);if(history.length>150)history.shift();future.length=0;dirty=true};
  function undo(from,to){
   if(!from.length)return;
   const [x,s]=from.pop();to.push([x,data(x)]);Object.assign(x,s);show(x.el,x);focus(x);dirty=true;
  }
  function focus(x){
   x.el.focus();x.el.scrollIntoView({block:'nearest'});
  }
  function selection(){
   const s=getSelection(),el=current.el;
   if(!s.rangeCount||!el.contains(s.anchorNode)||!el.contains(s.focusNode))return;
   const r=s.getRangeAt(0),pre=r.cloneRange();pre.selectNodeContents(el);pre.setEnd(r.startContainer,r.startOffset);
   const a=pre.toString().length;range=r.collapsed?null:[a,a+r.toString().length];
  }
  function bind(x){
   const el=x.el;el.contentEditable='plaintext-only';el.setAttribute('role','textbox');
   el.onfocus=()=>{current.el.classList.remove('ln-active');current=x;range=null;el.classList.add('ln-active');sync()};
   el.onkeyup=el.onmouseup=el.ontouchend=selection;
   el.onclick=e=>{e.preventDefault();e.stopPropagation();selection()};
   el.ondrop=e=>e.preventDefault();
   el.onkeydown=e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?undo(future,history):undo(history,future)}
    if(e.key==='Enter'&&x.key==='title')e.preventDefault();
   };
   el.oninput=()=>{
    remember(x);
    const old=x.value,next=el.innerText.replace(/\r/g,'').replace(/\u00a0/g,' ');
    let a=0,b=old.length,d=next.length-b;
    while(a<Math.min(b,next.length)&&old[a]===next[a])a++;
    while(b>a&&b+d>a&&old[b-1]===next[b+d-1])b--;
    x.runs=x.runs.map(([i,j,s])=>[i<=a?i:i>=b?i+d:a,j<=a?j:j>=b?j+d:a+d,s]).filter(([i,j])=>j>i);
    x.value=next;range=null;
   };
  }
  function format(index,val){
   const x=current;remember(x);
   function update(s){
    const out=s.slice();out[index]=typeof val==='function'?val(out[index]):val;return out;
   }
   const [a,b]=range&&index!==4?range:[0,x.value.length];
   if(!range||index===4){
    x.style=update(x.style);
    x.runs=x.runs.map(([i,j,s])=>[i,j,update(s)]);
   }else{
    const points=[...new Set([a,b,...x.runs.flatMap(([i,j])=>[i,j])])].sort((a,b)=>a-b),runs=[];
    for(let k=1;k<points.length;k++){
     const i=points[k-1],j=points[k],s=x.runs.find(([l,r])=>l<=i&&j<=r)?.[2];
     if(i>=a&&j<=b)runs.push([i,j,update(s||[])]);
     else if(s)runs.push([i,j,s]);
    }
    x.runs=runs;
   }
   show(x.el,x);sync();
  }
  function add(){
   const parent=current.parent||current;
   const x={value:'',runs:[],style:[],parent,el:document.createElement('span')};
   x.el.className='ln-text ln-added';current.el.after(x.el);
   parent.more.splice(parent.more.indexOf(current)+1,0,x);bind(x);dirty=true;focus(x);
  }
  function btn(name,fn,tip=name,parent=bar){
   const b=control(parent,name,fn,false,tip);b.onmousedown=e=>e.preventDefault();return b;
  }
  const publish=btn(t('Speichern','ذخیره','Save'),()=>save(false),undefined,actions);publish.className='primary';
  btn(t('Abbrechen','لغو','Cancel'),()=>{if(form.canLeave())render(false)},undefined,actions);
  btn('↶',()=>undo(history,future),t('Rückgängig','واگرد','Undo'),actions);
  btn('↷',()=>undo(future,history),t('Wiederholen','بازانجام','Redo'),actions);
  btn(t('＋ Absatz','＋ بند','＋ Paragraph'),add,undefined,actions);
  btn(t('Entfernen','حذف','Delete'),()=>{
   const x=current;if(x.key==='title'&&!range)return;
   remember(x);
   const [a,b]=range||[0,x.value.length];
   x.value=x.value.slice(0,a)+x.value.slice(b);
   x.runs=x.runs.map(([i,j,s])=>[i<=a?i:Math.max(a,i-b+a),j<=a?j:Math.max(a,j-b+a),s]).filter(([i,j])=>j>i);
   show(x.el,x);range=null;
  },undefined,actions);
  btn('B',()=>format(0,v=>!v),t('Fett','ضخیم','Bold'));
  btn('I',()=>format(1,v=>!v),t('Kursiv','مورب','Italic'));
  function number(name,min,max,index){
   const l=document.createElement('label'),n=document.createElement('input');n.type='number';n.min=min;n.max=max;
   n.onchange=()=>format(index,Math.max(min,Math.min(max,Math.round(Number(n.value)))));
   l.append(n,name);bar.append(l);n.setAttribute('aria-label',name);return n;
  }
  const size=number('px',10,80,2),angle=number('°',-180,180,3);
  const color=document.createElement('input');color.type='color';color.setAttribute('aria-label',t('Farbe','رنگ','Color'));color.onchange=()=>format(5,color.value);bar.append(color);
  function sync(){
   size.value=current.style[2]||Math.round(parseFloat(getComputedStyle(current.el).fontSize));angle.value=current.style[3]||0;
   color.value=current.style[5]||'#16846e';
  }
  for(const [name,v] of [['⇤','left'],['↔','center'],['⇥','right']])btn(name,()=>format(4,v),v);
  btn('Tx',()=>{remember(current);current.style=[];current.runs=[];show(current.el,current);sync()},t('Format löschen','پاک کردن قالب','Clear formatting'));
  for(const x of records){bind(x);x.more.forEach(bind)}
  visuals.forEach((v,i)=>{
   const l=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.checked=!v.hidden;
   box.onchange=()=>{dirty=true;v.hidden=!box.checked};
   l.append(box,' '+(i+1)+' · '+(v.querySelector('figcaption,.fu-caption,summary')?.textContent||v.querySelector('img')?.alt||v.tagName).slice(0,70));options.append(l);
  });

  function showFiles(){
   const list=q('.lesson-files');list.replaceChildren();
   files.forEach((f,i)=>{
    const box=document.createElement('div'),buttons=document.createElement('div');buttons.className='actions';
    box.textContent=(i+1)+' · '+(f.name||f.split('.').pop());box.append(buttons);list.append(box);
    if(typeof f==='string')present(box,f);
    const move=d=>{dirty=true;files.splice(i,1);if(d)files.splice(i+d,0,f);showFiles()};
    control(buttons,'↑',()=>move(-1),i===0,t('Nach oben','بالاتر','Up'));
    control(buttons,'↓',()=>move(1),i===files.length-1,t('Nach unten','پایین‌تر','Down'));
    control(buttons,t('Entfernen','حذف','Remove'),()=>move(0));
   });
  }
  input.onchange=()=>{files.push(...input.files);input.value='';showFiles();dirty=true};
  form.oninput=()=>dirty=true;
  form.canLeave=()=>!busy&&(!dirty||confirm(t('Änderungen verwerfen?','تغییرات ذخیره‌نشده کنار گذاشته شود؟','Discard unsaved changes?')));
  const conflict=t('Zwischenzeitlich geändert. Seite neu laden.','درس هم‌زمان تغییر کرده است. صفحه را دوباره بارگذاری کن.','Lesson changed elsewhere. Reload the page.');
  async function save(reset){
   if(busy)return;
   const translations=reset?{}:{...row?.translations};
   if(!reset)for(const [code,entry] of Object.entries(fields)){
    translations[code]=entry.read();
    if(!translations[code].title){focus(records[0]);status.textContent=t('Titel fehlt.','عنوان لازم است.','Title required.');return}
   }
   const selected=reset?[]:files;
   if(selected.length>12||selected.some(f=>typeof f!=='string'&&(!Object.hasOwn(types,f.type)||!f.size||f.size>52428800))){
    status.textContent=t('Dateiformat, Größe oder Anzahl prüfen.','نوع، اندازه یا تعداد فایل‌ها را بررسی کن.','Check file type, size or count.');return;
   }
   if(!reset&&!dirty&&row){status.textContent=t('Keine Änderungen.','تغییری ثبت نشده است.','No changes.');return}
   const uuid=row?.id||crypto.randomUUID(),uploaded=[],media=[];
   const cleanup=paths=>paths.length?mediaRequest('object/'+bucket,{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:paths})}).catch(()=>{}):null;
   const enabled=[...form.elements].filter(x=>!x.disabled);enabled.forEach(x=>x.disabled=true);busy=true;article.inert=true;
   try{
    for(const f of selected){
     if(typeof f==='string'){media.push(f);continue}
     status.textContent=(media.length+1)+' / '+selected.length+' · '+f.name;
     const path=uuid+'/'+crypto.randomUUID()+'.'+types[f.type];
     await mediaRequest('object/'+bucket+'/'+path,{method:'POST',headers:{'Content-Type':f.type,'x-upsert':'false'},body:f});
     uploaded.push(path);media.push(path);
    }
    status.textContent='…';
    const c=courseOf(id);
    const data={title:translations.de?.title||lessons[id].de.title,body:id,translations,media,revision:crypto.randomUUID()};
    if(!row)Object.assign(data,{id:uuid,builtin_key:id,grade:Number(c.grade),course:c.id,published:true});
    const result=await LernovaSB.rest(row?'PATCH':'POST','lernova_lessons'+(row?'?id=eq.'+uuid+'&revision=eq.'+row.revision:''),data,{Prefer:'return=representation'});
    if(result?.[0]?.id!==uuid)throw Error(conflict);
    uploaded.length=0;overrides.set(id,translations);dirty=false;
    await cleanup((row?.media||[]).filter(f=>!media.includes(f)));
    if(host.isConnected){render(false);document.querySelector('.catalog-status').textContent=t('Gespeichert.','ذخیره شد.','Saved.')}
   }catch(e){
    await cleanup(uploaded);
    status.textContent=e.code==='23505'||e.message===conflict?conflict:t('Speichern fehlgeschlagen. Bitte erneut versuchen.','ذخیره نشد. دوباره تلاش کن.','Save failed. Please retry.');
   }finally{enabled.forEach(x=>x.disabled=false);busy=false;article.inert=false}
  }
  if(row)control(options,t('Original wiederherstellen','بازگردانی نسخهٔ اصلی','Restore original'),()=>{
   if(confirm(t('Alle eigenen Änderungen in allen Sprachen und neue Anhänge entfernen?','تمام ویرایش‌های سه زبان و پیوست‌های جدید حذف شود؟','Remove all edits in all languages and new attachments?')))save(true)
  });
  form.onsubmit=e=>{e.preventDefault();save(false)};
  showFiles();host.hidden=true;article.classList.add('ln-edit');article.append(form);
  current.el.classList.add('ln-active');sync();
  const guard=e=>{if(!form.isConnected||form.contains(e.target)||e.target.closest('.ln-text'))return;
   if(e.target.closest('a[href], [data-act="back"]')&&!form.canLeave()){e.preventDefault();e.stopImmediatePropagation()}
  };
  document.addEventListener('click',guard,true);
  const warn=e=>{if(form.isConnected&&(busy||dirty)){e.preventDefault();e.returnValue=''}};
  window.addEventListener('beforeunload',warn);
  const observer=new MutationObserver(()=>{if(!form.isConnected){window.removeEventListener('beforeunload',warn);document.removeEventListener('click',guard,true);observer.disconnect()}});
  observer.observe(article.parentElement,{childList:true,subtree:true});
 }
 async function reader(id){
  const article=document.querySelector('article.reader');
  if(!article||!lessons[id])return;
  const tools=document.createElement('div');tools.className='catalog-tools';
  const status=document.createElement('div');status.className='catalog-status';status.setAttribute('role','status');
  article.querySelector('.trail').after(tools,status);
  async function load(){
   status.replaceChildren();
   try{
    const rows=await LernovaSB.rest('GET','lernova_lessons?deleted_at=is.null&builtin_key=eq.'+encodeURIComponent(id));
    if(!article.isConnected)return;
    const row=rows[0],tr=row?.translations?.[state.lang];
    overrides.set(id,row?.translations||{});
    article.querySelector('h1').textContent=title(id);document.title=title(id)+' · Lernova';
    
    const extra=document.createElement('section');extra.className='catalog-extra lesson-files';
    if(tr?.extra){const p=document.createElement('p');p.dir='auto';p.textContent=tr.extra;extra.append(p)}
    if(tr?.extra||row?.media?.length)article.querySelector('.lesson-feed').before(extra);
    for(const path of row?.media||[])LessonStudio.present(extra,path);
    const model=apply(article,tr||{},account.role==='admin');
    if(account.role==='admin'){
     const b=LessonStudio.control(tools,'✎ '+label(),()=>formFor(id,row,tools,model));
     window.LessonTrash?.remove(tools,row,id);
     if(requested===id){requested='';b.click()}
    }
   }catch{
    if(article.isConnected)LessonStudio.control(status,t('Änderungen neu laden','بارگیری دوبارهٔ تغییرات','Retry loading edits'),load);
   }
  }
  await load();
 }
 function mount(page,id){
  if(!window.LernovaSB?.getSession?.()||!document.createTreeWalker)return;
  if(page==='lesson')reader(id);
  else if(['home','course','courses','lessons','saved','progress','videos'].includes(page)){
   if(page==='course')course();
   titles().then(refreshTitles);
  }
 }
 return {mount,heading,source,changes,apply};
})();

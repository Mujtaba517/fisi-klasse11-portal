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
 function apply(article,tr){
  if(!tr)return;
  const {fields,visuals}=scan(article),read=changes(tr);
  for(const field of fields){
   const value=read(field);
   if(value!==field.text){
    field.node.data=field.node.data.replace(/^(\s*)[\s\S]*?(\s*)$/,(_,start,end)=>start+value+end);
    field.node.parentElement.classList.add('catalog-changed');
   }
  }
  for(const i of tr.hidden||[])if(Number.isInteger(i)&&visuals[i])visuals[i].hidden=true;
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
 function formFor(id,row,host){
  const {control,types,present,mediaRequest,bucket}=LessonStudio;
  const form=document.createElement('form');form.className='studio-panel catalog-form';form.id='studioForm';
  const fields={},files=[...(row?.media||[])];
  let dirty=false,busy=false;
  form.innerHTML=`<h2>${label()}</h2><p>${t('Wähle die Sprache und ändere die vorhandenen Abschnitte.','زبان را انتخاب کن و بخش‌های موجود را تغییر بده.','Select a language and edit the existing sections.')}</p>
   <div class="catalog-languages"></div><div class="catalog-fields"></div>
   <label>${t('Neue Bilder und Videos für alle Sprachen','عکس و ویدیوی تازه برای هر سه زبان','New images and videos for all languages')}
    <input type="file" multiple accept="${Object.keys(types).join(',')}"></label><small>12 × 50 MB · JPG, PNG, GIF, WebP, MP4, MOV, WebM</small>
   <div class="lesson-files"></div><div class="actions">
   <button type="submit" class="primary">${t('Änderungen veröffentlichen','انتشار تغییرات','Publish changes')}</button></div><div role="status"></div>`;
  const q=s=>form.querySelector(s),bar=q('.catalog-languages'),container=q('.catalog-fields'),status=q('[role=status]'),actions=q('.actions'),input=q('input[type=file]');
  function editor(code){
   const tpl=document.createElement('template');tpl.innerHTML=source(id,code);
   const article=tpl.content.querySelector('article'),tr=row?.translations?.[code],read=changes(tr);
   const {fields:parts,visuals}=scan(article);
   const panel=document.createElement('div');panel.lang=code;panel.dir=code==='fa'?'rtl':'ltr';
   function field(parent,name,value,short=false){
    const l=document.createElement('label'),el=document.createElement(short?'input':'textarea');
    l.textContent=name;el.dir='auto';el.value=value;
    if(!short)el.rows=Math.min(12,Math.max(2,Math.ceil(value.length/72)+1));
    l.append(el);parent.append(l);return el;
   }
   const initial=article.querySelector('h1').textContent;
   const heading=field(panel,t('Titel','عنوان','Title'),tr?.title||initial,true);heading.maxLength=180;
   const filter=field(panel,t('Abschnitt suchen','جستجو در متن درس','Find a section'),'',true);
   filter.type='search';
   filter.oninput=e=>{
    e.stopPropagation();
    const needle=filter.value.trim().toLocaleLowerCase();
    for(const section of panel.querySelectorAll('details')){
     section.hidden=!!needle&&![...section.querySelectorAll('input,textarea')].some(el=>el.value.toLocaleLowerCase().includes(needle));
     if(needle&&!section.hidden)section.open=true;
    }
   };
   filter.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};
   let group;
   const controls=parts.map((part,i)=>{
    const value=read(part);
    if(!group||part.node.parentElement.matches('h2,h3,summary')||group.childElementCount>9){
     group=document.createElement('details');
     const summary=document.createElement('summary');summary.dir='auto';summary.textContent=value.slice(0,80)+(value.length>80?'…':'');
     group.append(summary);panel.append(group);group.open=!i;
    }
    const element=part.node.parentElement;
    const kind=element.closest('th,td')?t('Tabellenfeld','خانهٔ جدول','Table cell'):element.closest('code,pre')?t('Code','کد','Code'):part.short?t('Beschriftung','عنوان بخش','Label'):t('Text','متن','Text');
    const el=field(group,kind+' · '+(i+1),value,part.short&&value.length<65);
    return {el,part};
   });
   const extra=field(panel,t('Weitere Erklärung','توضیحات تکمیلی','Additional explanation'),tr?.extra||'');
   const boxes=visuals.map((el,i)=>{
    const l=document.createElement('label'),box=document.createElement('input');l.className='catalog-check';
    box.type='checkbox';box.checked=!tr?.hidden?.includes(i);
    const caption=el.querySelector('figcaption,.fu-caption,summary')?.textContent.trim()||el.querySelector('img')?.alt||el.tagName;
    l.append(box,document.createTextNode(t('Anzeigen','نمایش','Show')+' · '+(i+1)+' · '+caption.slice(0,90)));panel.append(l);return box;
   });
   container.append(panel);
   return {panel,heading,read(){
    const edits=controls.filter(x=>x.el.value!==x.part.text).map(({el,part})=>[part.text,part.n,el.value]);
    return {title:heading.value.trim(),edits,extra:extra.value,hidden:boxes.flatMap((b,i)=>b.checked?[]:[i])};
   }};
  }
  function select(code){
   fields[code]??=editor(code);
   for(const [k,item] of Object.entries(fields))item.panel.hidden=k!==code;
   for(const b of bar.children)b.setAttribute('aria-pressed',String(b.lang===code));
  }
  for(const [code,name] of Object.entries(names))control(bar,name,()=>select(code)).lang=code;
  select(state.lang);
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
  control(actions,t('Abbrechen','لغو','Cancel'),()=>{if(form.canLeave()){form.remove();host.firstElementChild.hidden=false}});
  const conflict=t('Zwischenzeitlich geändert. Seite neu laden.','درس هم‌زمان تغییر کرده است. صفحه را دوباره بارگذاری کن.','Lesson changed elsewhere. Reload the page.');
  async function save(reset){
   if(busy)return;
   const translations=reset?{}:{...row?.translations};
   if(!reset)for(const [code,entry] of Object.entries(fields)){
    translations[code]=entry.read();
    if(!translations[code].title){select(code);entry.heading.focus();status.textContent=t('Titel fehlt.','عنوان لازم است.','Title required.');return}
   }
   const selected=reset?[]:files;
   if(selected.length>12||selected.some(f=>typeof f!=='string'&&(!Object.hasOwn(types,f.type)||!f.size||f.size>52428800))){
    status.textContent=t('Dateiformat, Größe oder Anzahl prüfen.','نوع، اندازه یا تعداد فایل‌ها را بررسی کن.','Check file type, size or count.');return;
   }
   if(!reset&&!dirty&&row){status.textContent=t('Keine Änderungen.','تغییری ثبت نشده است.','No changes.');return}
   const uuid=row?.id||crypto.randomUUID(),uploaded=[],media=[];
   const cleanup=paths=>paths.length?mediaRequest('object/'+bucket,{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:paths})}).catch(()=>{}):null;
   const enabled=[...form.elements].filter(x=>!x.disabled);enabled.forEach(x=>x.disabled=true);busy=true;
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
    if(host.isConnected){render(true);document.querySelector('.catalog-status').textContent=t('Gespeichert.','ذخیره شد.','Saved.')}
   }catch(e){
    await cleanup(uploaded);
    status.textContent=e.code==='23505'||e.message===conflict?conflict:t('Speichern fehlgeschlagen. Bitte erneut versuchen.','ذخیره نشد. دوباره تلاش کن.','Save failed. Please retry.');
   }finally{enabled.forEach(x=>x.disabled=false);busy=false}
  }
  if(row)control(actions,t('Original wiederherstellen','بازگردانی نسخهٔ اصلی','Restore original'),()=>{
   if(confirm(t('Alle eigenen Änderungen in allen Sprachen und neue Anhänge entfernen?','تمام ویرایش‌های سه زبان و پیوست‌های جدید حذف شود؟','Remove all edits in all languages and new attachments?')))save(true)
  });
  form.onsubmit=e=>{e.preventDefault();save(false)};
  showFiles();host.firstElementChild.hidden=true;host.append(form);form.scrollIntoView({block:'start'});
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
    apply(article,tr);
    const extra=document.createElement('section');extra.className='catalog-extra lesson-files';
    if(tr?.extra){const p=document.createElement('p');p.dir='auto';p.textContent=tr.extra;extra.append(p)}
    if(tr?.extra||row?.media?.length)article.querySelector('.lesson-feed').before(extra);
    for(const path of row?.media||[])LessonStudio.present(extra,path);
    if(account.role==='admin'){
     const b=LessonStudio.control(tools,'✎ '+label(),()=>formFor(id,row,tools));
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

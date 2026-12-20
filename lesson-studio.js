// Uploaded classroom material stays separate from the built-in lesson and quiz data.
window.LessonStudio=(()=>{
 const bucket='lernova-media';
 const types={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov'};
 const say=(de,fa,en)=>state.lang==='fa'?fa:state.lang==='en'?en:de;
 const sb=()=>window.LernovaSB;
 const studioLabel=()=>say('Unterricht erstellen','افزودن درس','Create lesson');
 const block=(c,key='')=>'<section class="lesson-feed" data-course="'+esc(c.id)+'" data-parent="'+esc(key)+'"></section>';
 const route=(c,key='')=>'studio/'+c.id+(key?'/'+key:'');
 const option=(value,text)=>'<option value="'+esc(value)+'">'+esc(text)+'</option>';
 const notice=()=>say('Verbindung prüfen und erneut versuchen.','اتصال را بررسی و دوباره تلاش کن.','Check your connection and retry.');
 async function mediaRequest(path,options){
  const res=await sb().authorized('/storage/v1/'+path,options,account.id);
  if(!res.ok)throw Error('Storage '+res.status);
  return res.json();
 }
 async function present(container,path){
  if(!/^[a-f0-9-]{36}\/[a-f0-9-]{36}\.(jpg|png|gif|webp|mp4|mov|webm)$/.test(path))return;
  const video=/\.(mp4|mov|webm)$/.test(path);
  const elem=document.createElement(video?'video':'img');container.append(elem);
  if(video){elem.controls=true;elem.preload='metadata';elem.playsInline=true}
  else {elem.loading='lazy';elem.alt=container.closest('details')?.querySelector('summary')?.textContent||'Bild'}
  try{
   const data=await mediaRequest('object/sign/'+bucket+'/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expiresIn:3600})});
   if(!data.signedURL?.startsWith('/object/sign/'))throw Error();
   elem.src=window.LERNOVA_SUPABASE.url+'/storage/v1'+data.signedURL;
  }catch{elem.replaceWith(document.createTextNode(notice()))}
 }
 async function feed(host){
  const c=byId(host.dataset.course),parent=host.dataset.parent;
  if(!c||!sb())return;
  const add=account.role==='admin'?link(route(c,parent),'+ '+studioLabel(),'secondary'):'';
  host.innerHTML=add;
  try{
   const records=await sb().rest('GET','lernova_lessons?course=eq.'+encodeURIComponent(c.id)+'&published=eq.true&order=created_at.desc'+(parent?'&parent_key=eq.'+encodeURIComponent(parent):''));
   if(!host.isConnected)return;
   for(const r of records){
    const d=document.createElement('details');
    d.innerHTML='<summary dir="auto">'+esc(r.title)+'</summary>';
    d.addEventListener('toggle',()=>{
     if(!d.open||d.dataset.loaded)return;
     d.dataset.loaded='1';
     const content=document.createElement('div');content.className='lesson-files';
     if(!parent&&c.keys.includes(c.id+'/'+r.parent_key))content.innerHTML=link('lesson/'+c.id+'/'+r.parent_key,esc(title(c.id+'/'+r.parent_key)),'textlink');
     const text=document.createElement('p');text.dir='auto';text.textContent=r.body;content.append(text);
     d.append(content);
     for(const file of r.media)present(content,file);
    });
    host.append(d);
   }
  }catch{
   if(host.isConnected){const retry=document.createElement('button');retry.type='button';retry.className='textlink';retry.textContent=notice();retry.onclick=()=>feed(host);host.append(retry)}
  }
 }
 function template(){
  if(account.role!=='admin')return head(say('Nur für Administratoren','فقط برای مدیران','Administrators only'));
  return head(studioLabel(),say('Als Entwurf sichern oder für freigegebene Konten veröffentlichen.','پیش‌نویس ذخیره کن یا برای کاربران تأییدشده منتشر کن.','Save a draft or publish for approved users.'))+
  `<form id="studioForm" class="studio-panel">
    <div class="studio-fields">
    <label>${say('Klasse','صنف','Class')}<select id="sg">${['10','11','12'].map(g=>option(g,g)).join('')}</select></label>
    <label>${say('Fach','مضمون','Subject')}<select id="sc" required></select></label></div>
    <label>${say('Zuordnung','محل نمایش','Placement')}<select id="sp"></select></label>
    <label>${say('Titel','عنوان','Title')}<input id="st" dir="auto" maxlength="180" required></label>
    <label>${say('Lektionstext','متن درس','Lesson text')}<textarea id="sbText" rows="8" dir="auto" maxlength="100000"></textarea></label>
    <label>${say('Bilder und Videos','عکس و ویدیو','Images and videos')}<input id="sf" multiple type="file" accept="${Object.keys(types).join(',')}"></label>
    <small>${say('Bis zu 12 Dateien, je 50 MB','حداکثر ۱۲ فایل، هرکدام تا ۵۰ مگابایت','Up to 12 files, 50 MB each')} · JPG, PNG, GIF, WebP, MP4, MOV, WebM</small>
    <div id="sFiles" class="lesson-files"></div>
    <div class="actions"><button type="submit" class="primary" value="publish">${say('Veröffentlichen','انتشار','Publish')}</button>
    <button class="secondary" type="submit" value="draft">${say('Als Entwurf speichern','ذخیرهٔ پیش‌نویس','Save as draft')}</button>
    <button type="button" class="textlink" id="sNew">${say('Neu','درس تازه','New')}</button></div>
    <div role="status" id="sMsg"></div></form>
    <section class="studio-panel"><h2>${say('Eigene Lektionen im Fach','درس‌های افزوده‌شده در این مضمون','Added lessons in this subject')}</h2><div id="sList"></div></section>`;
 }
 function mount(id){
  document.querySelectorAll('.lesson-feed').forEach(feed);
  const form=document.querySelector('#studioForm');
  if(!form||!sb())return;
  const get=id=>document.getElementById(id);
  const [g,c,p,t,b,f,msg,list,files]=['sg','sc','sp','st','sbText','sf','sMsg','sList','sFiles'].map(get);
  const [subject,...keys]=id.split('/');
  let existing=null,kept=[],busy=false,version=0;
  const placement=()=>{
   p.innerHTML=option('',say('Neue Lektion im Fach','درس تازه در مضمون','New lesson in subject'))+
    byId(c.value).keys.map(k=>option(k.split('/').slice(1).join('/'),title(k))).join('');
  };
  function reset(){
   existing=null;kept=[];t.value=b.value=f.value=msg.textContent='';files.replaceChildren();p.value='';
   g.disabled=c.disabled=false;
  }
  function displayFiles(){
   files.replaceChildren();
   for(const path of kept){
    const item=document.createElement('details');
    item.innerHTML='<summary>'+say('Anhang','پیوست','Attachment')+' '+(kept.indexOf(path)+1)+'</summary><button type="button" class="textlink">'+say('Entfernen','حذف','Remove')+'</button>';
    item.querySelector('button').onclick=()=>{kept=kept.filter(k=>k!==path);displayFiles()};
    files.append(item);present(item,path);
   }
  }
  async function reload(){
   const n=++version;
   list.textContent='…';
   try{
    const rows=await sb().rest('GET','lernova_lessons?course=eq.'+encodeURIComponent(c.value)+'&order=created_at.desc');
    if(n!==version||!form.isConnected)return;
    list.textContent=rows.length?'':say('Noch keine Einträge.','هنوز درسی اضافه نشده است.','No lessons yet.');
    for(const row of rows){
     const edit=document.createElement('button');edit.type='button';edit.className='secondary';
     edit.textContent=(row.published?say('Online','منتشرشده','Published'):say('Entwurf','پیش‌نویس','Draft'))+' · '+row.title+' ✎';
     edit.onclick=()=>{
      if(busy)return;
      existing=row;g.disabled=c.disabled=true;t.value=row.title;b.value=row.body;p.value=row.parent_key;
      kept=[...row.media];f.value=msg.textContent='';displayFiles();t.focus();
     };
     list.append(edit);
    }
   }catch{list.textContent=notice()}
  }
  const subjects=()=>{c.innerHTML=coursesIn(g.value).map(x=>option(x.id,courseName(x))).join('')};
  g.value=byId(subject)?.grade||state.grade;subjects();
  if(byId(subject))c.value=subject;
  placement();if(keys.length)p.value=keys.join('/');
  g.onchange=()=>{subjects();placement();reload()};
  c.onchange=()=>{placement();reload()};
  get('sNew').onclick=reset;
  reload();
  form.onsubmit=async e=>{
   e.preventDefault();if(busy)return;
   const pending=Array.from(f.files),published=e.submitter?.value==='publish';
   if(!t.value.trim()||(!b.value.trim()&&!pending.length&&!kept.length)){msg.textContent=say('Titel und Text oder Datei fehlen.','عنوان و متن یا فایل لازم است.','Add a title and text or a file.');return}
   if(pending.length+kept.length>12||pending.some(x=>!Object.hasOwn(types,x.type)||x.size>52428800||!x.size)){msg.textContent=say('Format, Anzahl oder Größe prüfen.','نوع، تعداد یا حجم فایل‌ها را بررسی کن.','Check file types, count and size.');return}
   if(existing?.published&&!published&&!confirm(say('Lektion ausblenden?','درس از دید کاربران پنهان شود؟','Hide the lesson?')))return;
   const controls=[...form.elements].filter(x=>!x.disabled);controls.forEach(x=>x.disabled=true);
   busy=true;
   const uuid=existing?.id||crypto.randomUUID(),uploaded=[];
   const cleanup=paths=>paths.length?mediaRequest('object/'+bucket,{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:paths})}).catch(()=>{}):null;
   try{
    for(const file of pending){
     msg.textContent=say('Hochladen','در حال بارگذاری','Uploading')+' '+(uploaded.length+1)+' / '+pending.length+' · '+file.name;
     const path=uuid+'/'+crypto.randomUUID()+'.'+types[file.type];
     await mediaRequest('object/'+bucket+'/'+path,{method:'POST',headers:{'Content-Type':file.type,'x-upsert':'false'},body:file});
     uploaded.push(path);
    }
    msg.textContent='…';
    const row={grade:Number(g.value),course:c.value,parent_key:p.value,title:t.value.trim(),body:b.value,media:kept.concat(uploaded),published};
    if(!existing)row.id=uuid;
    const saved=await sb().rest(existing?'PATCH':'POST','lernova_lessons'+(existing?'?id=eq.'+uuid:''),row,{Prefer:'return=representation'});
    if(saved?.[0]?.id!==uuid)throw Error();
    const removed=(existing?.media||[]).filter(x=>!kept.includes(x));
    existing=saved[0];kept=existing.media;uploaded.length=0;f.value='';displayFiles();
    msg.textContent=published?say('Veröffentlicht. ','منتشر شد. ','Published. '):say('Entwurf gespeichert.','پیش‌نویس ذخیره شد.','Draft saved.');
    if(published){const a=document.createElement('a');a.href='#course/'+c.value;a.className='textlink';a.textContent=courseName(byId(c.value));msg.append(a)}
    await cleanup(removed);await reload();
   }catch(err){
    await cleanup(uploaded);
    msg.textContent=say('Speichern fehlgeschlagen. ','ذخیره نشد. ','Save failed. ')+notice()+(err.status?' ('+err.status+')':'');
   }finally{busy=false;controls.forEach(x=>x.disabled=false);g.disabled=c.disabled=!!existing}
  };
 }
 return {template,mount,block,studioLabel};
})();

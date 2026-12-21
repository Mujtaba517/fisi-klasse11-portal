// Uploaded classroom material stays separate from the built-in lesson and quiz data.
window.LessonStudio=(()=>{
 const bucket='lernova-media';
 const types={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov'};
 const say=(de,fa,en)=>state.lang==='fa'?fa:state.lang==='en'?en:de;
 const sb=()=>window.LernovaSB;
 const studioLabel=()=>say('Unterricht erstellen','افزودن درس','Create lesson');
 const block=(c,key='')=>'<section class="lesson-feed" data-course="'+esc(c.id)+'" data-parent="'+esc(key)+'"></section>';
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
 const langs={de:'Deutsch',fa:'فارسی',en:'English'};
 const localized=r=>r.translations?.[state.lang]||r;
 const draft=()=>say('Entwurf','پیش‌نویس','Draft');
 const edit=()=>say('Bearbeiten','ویرایش','Edit');
 const up=()=>say('Nach oben','بالاتر','Move up');
 const down=()=>say('Nach unten','پایین‌تر','Move down');
 function control(parent,text,fn,disabled=false,label=text){
  const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=text;
  b.title=label;b.setAttribute('aria-label',label);b.disabled=disabled;b.onclick=fn;parent.append(b);return b;
 }
 function template(c){
  if(account.role!=='admin')return '';
  return `<button type="button" class="primary" id="sAdd">＋ ${studioLabel()}</button>
   <form id="studioForm" class="studio-panel" hidden>
    <h2 id="sHeading"></h2>
    <label>${say('Position im Fach','جایگاه در مضمون','Position in subject')}<select id="sPos"></select></label>
    <label>${say('Zusätzlich anzeigen bei','نمایش در درس مرتبط','Also show in')}<select id="sp">${option('',say('Nur im Fach','فقط در مضمون','Subject only'))}${c.keys.map(k=>option(k.slice(c.id.length+1),title(k))).join('')}</select></label>
    ${Object.entries(langs).map(([code,name])=>`<details class="s-language" ${state.lang===code?'open':''}><summary>${name}</summary>
     <label>${say('Titel','عنوان','Title')}<input lang="${code}" dir="${code==='fa'?'rtl':'ltr'}" id="st-${code}" maxlength="180"></label>
     <label>${say('Lektionstext','متن درس','Lesson text')}<textarea id="sb-${code}" lang="${code}" dir="${code==='fa'?'rtl':'ltr'}" rows="7" maxlength="100000"></textarea></label></details>`).join('')}
    <label>${say('Bilder und Videos für alle Sprachen','عکس و ویدیو برای هر سه زبان','Images and videos for all languages')}<input id="sf" multiple type="file" accept="${Object.keys(types).join(',')}"></label>
    <small>${say('Bis zu 12 Dateien, je 50 MB','حداکثر ۱۲ فایل، هرکدام تا ۵۰ مگابایت','Up to 12 files, 50 MB each')} · JPG, PNG, GIF, WebP, MP4, MOV, WebM</small>
    <div id="sFiles" class="lesson-files"></div>
    <div class="actions"><button type="submit" class="primary" value="publish">${say('Veröffentlichen','انتشار','Publish')}</button>
    <button class="secondary" type="submit" value="draft">${say('Als Entwurf speichern','ذخیرهٔ پیش‌نویس','Save as draft')}</button>
    <button type="button" class="textlink" id="sClose">${say('Schließen','بستن','Close')}</button></div>
    <div role="status" id="sMsg"></div></form>`;
 }
 function mount(){
  document.querySelectorAll('.lesson-feed').forEach(host=>{
   const c=byId(host.dataset.course),parent=host.dataset.parent,admin=!parent&&account.role==='admin';
   if(!c||!sb())return;
   host.innerHTML=(admin?template(c):'')+'<div role="status" class="s-status"></div>';
   const status=host.querySelector('.s-status'),get=id=>host.querySelector('#'+id);
   const form=get('studioForm'),pos=get('sPos'),msg=get('sMsg'),files=get('sFiles'),input=get('sf');
   const anchors=parent?[]:Array.from(host.nextElementSibling?.querySelectorAll('a[href^="#lesson/"]')||[]);
   const base=anchors.map((a,i)=>({anchor:a,position:i+1,title:a.querySelector('h3').textContent}));
   let all=base,existing=null,items=[],busy=false,request=0,dirty=false;
   const inserted=[];
   function positions(){
    const choices=all.filter(x=>x.anchor||x.id!==existing?.id);
    pos.innerHTML=option('0',say('Ganz oben','ابتدای فهرست','At the top'))+choices.map((x,i)=>option(String(i+1),(i+2)+' · '+say('Nach','پس از','After')+' '+localized(x).title)).join('');
    pos.value=String(existing?choices.filter(x=>x.position<existing.position).length:choices.length);
   }
   function positionAt(list,index){
    const l=list[index-1]?.position,h=list[index]?.position;
    return l==null?(h??1)-1:h==null?l+1:(l+h)/2;
   }
   const discard=()=>!busy&&(!dirty||confirm(say('Ungespeicherte Eingaben verwerfen?','تغییرات ذخیره‌نشده کنار گذاشته شود؟','Discard unsaved changes?')));
   function open(row=null){
    if(!discard())return;
    existing=row;dirty=false;
    form.hidden=false;get('sAdd').hidden=true;
    get('sHeading').textContent=(row?edit():studioLabel())+' · '+courseName(c);
    get('sp').value=row?.parent_key||'';
    for(const code of Object.keys(langs)){
     const tr=row?.translations?.[code]||(code==='de'&&!Object.keys(row?.translations||{}).length?row:null);
     get('st-'+code).value=tr?.title||'';get('sb-'+code).value=tr?.body||'';
    }
    items=[...(row?.media||[])];input.value='';msg.textContent='';positions();displayFiles();
    form.scrollIntoView({block:'start'});
   }
   function displayFiles(){
    files.replaceChildren();
    items.forEach((item,i)=>{
     const box=document.createElement('div'),bar=document.createElement('div');bar.className='actions';
     const name=document.createElement('b');name.textContent=(i+1)+' · '+(item.name||item.split('.').pop().toUpperCase());box.append(name,bar);
     const move=delta=>{if(busy)return;dirty=true;items.splice(i,1);items.splice(i+delta,0,item);displayFiles()};
     control(bar,'↑',()=>move(-1),!i,up());control(bar,'↓',()=>move(1),i===items.length-1,down());
     control(bar,say('Entfernen','حذف','Remove'),()=>{if(!busy){dirty=true;items.splice(i,1);displayFiles()}});
     files.append(box);if(typeof item==='string')present(box,item);
    });
   }
   async function move(row,delta){
    if(busy||dirty){status.textContent=say('Zuerst speichern.','اول ذخیره کن.','Save first.');status.scrollIntoView();return}
    const index=all.indexOf(row)+delta;
    const position=positionAt(all.filter(x=>x!==row),index);
    busy=true;
    try{
     const result=await sb().rest('PATCH','lernova_lessons?id=eq.'+row.id+'&deleted_at=is.null&revision=eq.'+row.revision,{position,revision:crypto.randomUUID()},{Prefer:'return=representation'});
     if(result?.[0]?.id!==row.id)throw Error();
     if(existing?.id===row.id)existing=result[0];
     await reload(row.id);
    }catch{status.textContent=notice();status.scrollIntoView()}finally{busy=false}
   }
   function show(row,i,focus){
    const box=document.createElement('section');box.className='s-row';
    const d=document.createElement('details'),text=localized(row);
    d.innerHTML='<summary dir="auto">'+(row.published?'':draft()+' · ')+esc(text.title)+'</summary>';
    d.addEventListener('toggle',()=>{
     if(!d.open||d.dataset.loaded)return;
     d.dataset.loaded='1';
     const content=document.createElement('div');content.className='lesson-files';
     if(!parent&&c.keys.includes(c.id+'/'+row.parent_key))content.innerHTML=link('lesson/'+c.id+'/'+row.parent_key,esc(title(c.id+'/'+row.parent_key)),'textlink');
     const p=document.createElement('p');p.dir='auto';p.textContent=text.body;content.append(p);d.append(content);
     for(const file of row.media)present(content,file);
    });
    box.append(d);
    if(admin){
     const bar=document.createElement('div');bar.className='actions';box.append(bar);
     control(bar,edit(),()=>open(row));window.LessonTrash?.remove(bar,row);control(bar,'↑',()=>move(row,-1),!i,up());control(bar,'↓',()=>move(row,1),i===all.length-1,down());
    }
    const next=all.slice(i+1).find(x=>x.anchor)?.anchor,last=anchors.at(-1);
    if(next)next.before(box);else if(last)last.parentElement.append(box);else host.append(box);
    inserted.push(box);
    if(focus===row.id){const group=box.closest('.fu-group');if(group)group.open=true;box.scrollIntoView({block:'center'})}
   }
   async function reload(focus){
    const seq=++request;
    status.textContent='…';
    try{
     const rows=await sb().rest('GET','lernova_lessons?deleted_at=is.null&builtin_key=is.null&course=eq.'+encodeURIComponent(c.id)+'&order=position.asc,id.asc'+(admin?'':'&published=eq.true')+(parent?'&parent_key=eq.'+encodeURIComponent(parent):''));
     if(seq!==request||!host.isConnected)return;
     inserted.splice(0).forEach(el=>el.remove());
     all=base.concat(rows).sort((a,b)=>a.position-b.position);
     status.textContent='';
     all.forEach((r,i)=>{if(!r.anchor)show(r,i,focus)});
     if(admin){get('sAdd').disabled=false;if(!form.hidden&&!dirty)positions()}
    }catch{status.textContent='';control(status,notice(),()=>reload())}
   }
   if(admin){
    window.LessonTrash?.mount(host,c);
    get('sAdd').disabled=true;get('sAdd').onclick=()=>open();
    get('sClose').onclick=()=>{if(discard()){dirty=false;form.hidden=true;get('sAdd').hidden=false}};
    form.canLeave=discard;
    form.oninput=()=>dirty=true;
    input.onchange=()=>{items.push(...input.files);input.value='';dirty=true;displayFiles()};
    form.onsubmit=async e=>{
     e.preventDefault();if(busy)return;
     const published=e.submitter?.value==='publish',translations={};
     for(const code of Object.keys(langs)){
      const title=get('st-'+code).value.trim(),body=get('sb-'+code).value.trim();
      if(!title&&!body)continue;
      if(!title||(!body&&!items.length)){msg.textContent=langs[code]+' · '+say('Titel und Text oder Datei fehlen.','عنوان و متن یا فایل لازم است.','Add a title and text or a file.');return}
      translations[code]={title,body};
     }
     const fallback=Object.values(translations)[0];
     if(!fallback){msg.textContent=say('Mindestens eine Sprache ausfüllen.','حداقل یک زبان را تکمیل کن.','Complete at least one language.');return}
     const pending=items.filter(x=>typeof x!=='string');
     if(items.length>12||pending.some(x=>!Object.hasOwn(types,x.type)||x.size>52428800||!x.size)){msg.textContent=say('Format, Anzahl oder Größe prüfen.','نوع، تعداد یا حجم فایل‌ها را بررسی کن.','Check file types, count and size.');return}
     if(existing?.published&&!published&&!confirm(say('Lektion ausblenden?','درس از دید کاربران پنهان شود؟','Hide the lesson?')))return;
     const position=positionAt(all.filter(x=>x.anchor||x.id!==existing?.id),Number(pos.value));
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
      let j=0;
      const media=items.map(x=>typeof x==='string'?x:uploaded[j++]);
      const row={revision:crypto.randomUUID(),grade:Number(c.grade),course:c.id,parent_key:get('sp').value,...fallback,translations,position,media,published};
      if(!existing)row.id=uuid;
      const saved=await sb().rest(existing?'PATCH':'POST','lernova_lessons'+(existing?'?id=eq.'+uuid+'&deleted_at=is.null&revision=eq.'+existing.revision:''),row,{Prefer:'return=representation'});
      if(saved?.[0]?.id!==uuid)throw Error();
      const removed=(existing?.media||[]).filter(x=>!media.includes(x));
      existing=saved[0];items=media;uploaded.length=0;dirty=false;
      await cleanup(removed);
      form.hidden=true;get('sAdd').hidden=false;
      await reload(uuid);
      if(!status.textContent)status.textContent=published?say('Veröffentlicht.','منتشر شد.','Published.'):say('Entwurf gespeichert.','پیش‌نویس ذخیره شد.','Draft saved.');
     }catch(err){
      await cleanup(uploaded);
      msg.textContent=say('Speichern fehlgeschlagen. ','ذخیره نشد. ','Save failed. ')+notice()+(err.status?' ('+err.status+')':'');
     }finally{busy=false;controls.forEach(x=>x.disabled=false)}
    };
   }
   reload();
  });
 }
 return {template,mount,block,studioLabel,control,types,present,mediaRequest,bucket};
})();

window.LessonTrash=(()=>{
 const t=(de,fa,en)=>state.lang==='fa'?fa:state.lang==='en'?en:de;
 const label=()=>t('Lektion löschen','حذف درس','Delete lesson');
 const restore=()=>t('Wiederherstellen','بازیابی','Restore');
 const bin=()=>t('Papierkorb','سطل زباله','Trash');
 const retry=()=>t('Bitte erneut versuchen.','دوباره تلاش کن.','Please retry.');
 const cacheKey='lernova-removed-keys-v1';
 function filter(keys){
  const hidden=new Set(keys.filter(k=>currentKeys.has(k)));
  if(!hidden.size)return;
  for(const key of hidden)currentKeys.delete(key);
  for(const c of courses)c.keys=c.keys.filter(k=>!hidden.has(k));
  for(const bank of [cards,archiveCards]){
   for(let i=bank.length-1;i>=0;i--)if(hidden.has(bank[i].lesson)){
    cardById.delete(bank[i].id);bank.splice(i,1);
   }
  }
  for(const g of ['10','11','12'])if(hidden.has(state.last[g])){
   state.last[g]=coursesIn(g).find(c=>c.keys.length)?.keys[0]||'';
  }
 }
 function cache(keys){
  try{localStorage.setItem(cacheKey,JSON.stringify(keys))}catch{}
 }
 function cached(){
  try{const a=JSON.parse(localStorage.getItem(cacheKey));return Array.isArray(a)?a:[]}catch{return []}
 }
 async function start(){
  if(!window.LernovaSB?.getSession?.())return;
  let timeout;
  try{
   const keys=await Promise.race([LernovaSB.rest('POST','rpc/lernova_removed_keys',{}),new Promise((_,reject)=>{timeout=setTimeout(reject,5000)})]);
   if(!Array.isArray(keys))throw Error();
   cache(keys);filter(keys);
  }catch{filter(cached())}finally{clearTimeout(timeout)}
 }
 function button(host,text,fn){
  const b=document.createElement('button');b.type='button';b.textContent=text;b.className='secondary';
  b.onclick=async()=>{if(b.disabled)return;b.disabled=true;try{await fn()}catch{alert(retry())}finally{b.disabled=false}};
  host.append(b);return b;
 }
 function nameOf(row,key){
  return row?.translations?.[state.lang]?.title||(key?title(key):row?.title);
 }
 async function change(row,key,undo=false){
  if(account.role!=='admin'||document.querySelector('#studioForm')?.canLeave?.()===false)return;
  const name=nameOf(row,key),course=key?courseOf(key).id:row.course;
  const question=undo?t('Lektion wiederherstellen?','درس بازیابی شود؟','Restore lesson?'):
   t('Lektion in den Papierkorb verschieben? Sie wird für alle ausgeblendet.','درس به سطل زباله منتقل و برای همه پنهان شود؟','Move lesson to trash and hide it for everyone?');
  if(!confirm(name+'\n\n'+question))return;
  const id=row?.id||crypto.randomUUID();
  const data={deleted_at:undo?null:new Date().toISOString(),revision:crypto.randomUUID()};
  if(!row)Object.assign(data,{id,grade:Number(courseOf(key).grade),course,builtin_key:key,title:lessons[key].de.title,body:key,published:true});
  const path='lernova_lessons'+(row?'?id=eq.'+id+'&revision=eq.'+row.revision+'&deleted_at='+(undo?'not.is.null':'is.null'):'');
  let saved;
  try{saved=await LernovaSB.rest(row?'PATCH':'POST',path,data,{Prefer:'return=representation'})}
  catch(e){if(e.code!=='23505')throw e}
  if(saved?.[0]?.id!==id){
   alert(t('Inzwischen geändert. Bitte Seite neu laden.','درس تغییر کرده است. صفحه را دوباره بارگذاری کن.','Lesson changed. Reload the page.'));return;
  }
  if(key){
   const keys=new Set(cached());if(undo)keys.delete(key);else keys.add(key);cache([...keys]);
  }
  history.replaceState(null,'','#course/'+course);
  location.reload();
 }
 function remove(host,row,key=null){
  if(account.role!=='admin')return;
  const b=button(host,label(),()=>change(row,key));
  b.classList.add('delete-lesson');
 }
 function mount(host,c){
  if(account.role!=='admin')return;
  const details=document.createElement('details'),summary=document.createElement('summary'),list=document.createElement('div');
  details.className='lesson-bin';summary.textContent=bin();details.append(summary,list);host.append(details);
  async function load(){
   list.textContent='…';
   try{
    const rows=await LernovaSB.rest('GET','lernova_lessons?deleted_at=not.is.null&course=eq.'+encodeURIComponent(c.id)+'&order=deleted_at.desc&select=id,course,builtin_key,title,revision,de:translations->de->>title,fa:translations->fa->>title,en:translations->en->>title');
    list.textContent=rows.length?'':t('Papierkorb ist leer.','سطل زباله خالی است.','Trash is empty.');
    for(const row of rows){
     row.translations={[state.lang]:{title:row[state.lang]}};
     const line=document.createElement('div'),name=document.createElement('bdi');
     name.textContent=nameOf(row,row.builtin_key);line.append(name);
     button(line,restore(),()=>change(row,row.builtin_key,true));list.append(line);
    }
   }catch{list.textContent='';button(list,retry(),load)}
  }
  details.ontoggle=()=>{if(details.open)load()};
 }
 return {start,filter,mount,remove,change};
})();

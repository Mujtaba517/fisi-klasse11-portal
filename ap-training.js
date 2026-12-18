/* Mount the same-origin AP client while private questions remain outside GitHub. */
(() => {
 let current=null;
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin||!current||event.source!==current.contentWindow||event.data?.type!=='lernova-ap-height')return;
  const h=Number(event.data.height);
  if(Number.isFinite(h)&&h>=200&&h<=120000)current.style.height=Math.ceil(h)+'px';
 });
 const frameTitle=code=>LernovaLocale.translate(code,'AP-Training','تمرین AP');
 window.LernovaAP={
  mount(root,ctx){
   this.unmount();
   const frame=document.createElement('iframe');
   const url=new URL('ap-training.html',location.href);
   const lang=LernovaLocale.valid(ctx.lang)?ctx.lang:'de';
   url.searchParams.set('embed','1');
   url.searchParams.set('lang',lang);
   url.searchParams.set('theme',document.body.classList.contains('dark')?'dark':'light');
   frame.src=url.href;
   frame.title=frameTitle(lang);
   frame.className='ap-training-frame';
   frame.referrerPolicy='strict-origin';
   frame.addEventListener('load',()=>{
    const active=document.documentElement.lang;
    if(current===frame&&lang!==active)this.setLanguage(active);
   });
   current=frame;
   root.append(frame);
  },
  setLanguage(code){
   if(!current||!LernovaLocale.valid(code))return;
   current.title=frameTitle(code);
   current.contentWindow.postMessage({type:'lernova-language',lang:code},location.origin);
  },
  unmount(){current?.remove();current=null;}
 };
})();

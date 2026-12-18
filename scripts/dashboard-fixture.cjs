const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
module.exports = (sandbox = {}) => {
 const root = path.resolve(__dirname,'..');
 const read = f => fs.readFileSync(path.join(root,f),'utf8');
 const ctx = vm.createContext({
  console, URLSearchParams, location:{hash:'', search:''},
  localStorage:{getItem:()=>null,setItem(){}},
  sessionStorage:{getItem:()=>null,setItem(){}},
  ...sandbox, document:{querySelector(){return {}},addEventListener(){}}
 });
 ctx.window=ctx;
 const html=read('index.html');
 for(const [,file] of html.matchAll(/<script defer src="([^"?]+)/g)) {
  if(file==='ap-training.js'||file==='mascot.js')continue;
  const src=read(file);
  vm.runInContext(file==='lernraum.js'?src.slice(0,src.indexOf('function startNavigation()')):src,ctx,{filename:file});
 }
 return ctx;
};

const assert=require('node:assert/strict'),vm=require('node:vm');
const ctx=require('./dashboard-fixture.cjs')({assert});
vm.runInContext(`
const prior=state.lang;
let rendered=0;
for(const id of currentKeys){
 for(const language of ['de','fa','en']){
  const html=CatalogEditor.source(id,language);
  assert.match(html,/<article class="reader">/);
  assert.match(html,/<h1>.+?<\\/h1>/);
  assert.match(html,/class="trail"/);
  assert.match(html,/class="lesson-feed"/);
  assert.equal(state.lang,prior);
  rendered++;
 }
}
console.log(rendered,'original lesson views available across three languages');
`,ctx);
const nodes=[];
function el(tag){
 const x={tag,children:[],dataset:{},isConnected:true,attributes:{},elements:[],value:'',classList:{add(){}},
  append(...items){this.children.push(...items);this.firstElementChild=this.children[0]},
  setAttribute(k,v){this.attributes[k]=v},closest(){return null},matches(){return false},
  replaceChildren(...items){this.children=items},scrollIntoView(){},click(){this.onclick()},remove(){},before(){},after(...a){this.follow=a},
  querySelector(k){return this.map??={},this.map[k]??=el(k)},querySelectorAll(){return []}};
 if(tag==='template'){x.content=el('fragment');x.content.querySelector('article').querySelector('h1').textContent='Old'}
 nodes.push(x);return x;
}
const article=el('article');
const text=['Repeated','Repeated','Example'].map(data=>({data,parentElement:el('p')}));
ctx.document.createTreeWalker=()=>{let i=0;return {nextNode(){return text[i++]}}};
ctx.document.createElement=el;ctx.document.createTextNode=s=>({data:s});
ctx.document.querySelector=()=>article;
ctx.crypto=require('node:crypto').webcrypto;
let row=null,saved=0;
ctx.LernovaSB={getSession:()=>true,rest:async(method,url,body)=>{
 assert.match(url,/lernova_lessons/);
 if(method==='GET')return row?[row]:[];
 if(method==='PATCH')assert.ok(url.includes('revision=eq.'+row.revision));
 row={...row,...body};saved++;return [row]
}};
ctx.render=()=>{};
ctx.confirm=()=>true;
async function load(role){
 vm.runInContext("account.role='"+role+"';state.lang='de';CatalogEditor.mount('lesson','k10-fuit/nic')",ctx);
 await new Promise(resolve=>setImmediate(resolve));
 return article.querySelector('.trail').follow[0];
}
(async()=>{
 const tools=await load('admin');
 tools.firstElementChild.click();
 const form=tools.children.at(-1);
 const titles=nodes.filter(n=>n.tag==='input'&&n.maxLength===180);
 assert.equal(titles[0].value,'Old');
 titles[0].value='Neuer Titel';
 const changed=nodes.filter(n=>n.tag==='textarea'&&n.value==='Repeated')[1];
 changed.value='<i>Text</i>';
 form.querySelector('.catalog-languages').children[1].click();
 nodes.filter(n=>n.tag==='input'&&n.maxLength===180)[1].value='شبکه';
 form.onsubmit({preventDefault(){}});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(saved,1);assert.equal(row.builtin_key,'k10-fuit/nic');assert.equal(row.translations.fa.title,'شبکه');
 assert.equal(row.translations.de.edits.length,1);
 const viewer=await load('student');assert.equal(viewer.children.length,0);
 assert.equal(article.querySelector('h1').textContent,'Neuer Titel');
 assert.deepEqual(text.map(n=>n.data),['Repeated','<i>Text</i>','Example']);
 const admin=await load('admin');admin.firstElementChild.click();
 admin.children.at(-1).querySelector('.actions').children.at(-1).click();
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(saved,2);assert.equal(Object.keys(row.translations).length,0);
 console.log('Edit, publish, student view, revision check and restore passed with simulated DOM and storage.');
})().catch(err=>{console.error(err);process.exitCode=1});

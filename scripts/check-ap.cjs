const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');const root=path.resolve(__dirname,'..');
function fixture(){return {banks:[{id:'sample-bank',title:'Sample bank',phase:'AP1',year:'2024',subject:'Practice',source:'User fixture',coverage:'Test',questions:[{id:'sample-question',type:'mc',ref:'1a',topic:'Test',prompt:'Which item?',answer:2,options:['One','Two','Three','Four'],explain:'MODEL_SECRET',hints:['Start by identifying the requested property.','Compare the remaining candidates carefully.'],unit:'',context:''}]}],pending:[],legacy:''};}
let loader=fs.readFileSync(path.join(root,'ap-private-loader.js'),'utf8');const coreSource=loader.slice(0,loader.indexOf('let account='))+'})();';const coreSandbox={window:{},URL};vm.runInNewContext(coreSource,coreSandbox);const {validate,progressValid}=coreSandbox.window.APPrivateCore;
const normalized=validate(fixture());assert.equal(normalized.audit.readyQuestions,1);
for(const mutate of [c=>c.banks[0].questions.push(c.banks[0].questions[0]),c=>c.banks[0].questions[0].answer=6,c=>c.banks[0].questions[0].hints=[],c=>c.banks[0].id='../unsafe',c=>c.banks[0].references=['javascript:alert(1)']]){const c=fixture();mutate(c);assert.throws(()=>validate(c));}
const b=normalized.banks[0];const state={session:{bank:b.id,ids:['sample-question'],index:0,answers:{},marks:{},order:{'sample-question':[2,0,1,3]},mode:'learn',deadline:100,started:0}};assert.equal(progressValid(state,b),true);assert.equal(progressValid({...state,session:{...state.session,index:3}},b),false);
let source=fs.readFileSync(path.join(root,'ap-question-trainer.js'),'utf8');source=source.slice(0,source.indexOf('const params=new URLSearchParams'));const gstart=source.indexOf('function guidance(');const original=fs.readFileSync(path.join(root,'ap-question-trainer.js'),'utf8');const guidance=original.slice(original.indexOf('function exercise(){'),original.indexOf('function bind(){'));source+='\n'+guidance+'\nwindow.test={set:(b,s,l)=>{bank=b;session=s;language=l||"de";},render:exercise};})();';const sand={window:{APPrivate:{scope:'test:'}},document:{querySelector(){return null;}}};vm.runInNewContext(fs.readFileSync(path.join(root,'lernraum-languages.js'),'utf8'),sand);vm.runInNewContext(source,sand);
const q=b.questions[0];function render(a,mode='learn',finished=false){sand.window.test.set(b,{ids:[q.id],index:0,answers:{[q.id]:a},marks:{},order:{[q.id]:[2,0,1,3]},mode,finished});return sand.window.test.render();}
let html=render({});assert.ok(!html.includes('MODEL_SECRET'));assert.ok(html.includes('id="hint"'));assert.ok(!html.includes('id="reveal"'));
html=render({value:0,checked:true});assert.ok(!html.includes('MODEL_SECRET'));assert.ok(html.includes('Noch nicht richtig'));
html=render({hintLevel:1});assert.ok(html.includes(q.hints[0]));assert.ok(!html.includes('id="reveal"'));
html=render({hintLevel:2});assert.ok(html.includes('id="reveal"'));assert.ok(!html.includes('MODEL_SECRET'));
assert.ok(render({hintLevel:2,revealed:true}).includes('MODEL_SECRET'));assert.ok(render({value:2,checked:true}).includes('MODEL_SECRET'));
html=render({value:0,checked:true,hintLevel:2},'exam');assert.ok(!html.includes('MODEL_SECRET'));assert.ok(!html.includes('id="hint"'));
q.type='short';q.answer='OPEN_MODEL';q.rubric=['A criterion'];html=render({value:'Own work',checked:true});assert.ok(!html.includes('OPEN_MODEL'));assert.ok(!html.includes('MODEL_SECRET'));
assert.ok(loader.includes('event.origin!==SOURCE||event.source!==popup'));assert.ok(loader.includes('event.data.request!==nonce'));assert.ok(loader.includes('await record(collection)'));assert.ok(original.includes('window.APPrivate.scope+bank?.id'));
console.log('AP: package validation, hostile links, progress validation, account scoping and staged-answer rendering passed.');

// Optional text overlays must never supply a machine-graded answer or change the question identity.
const translated=fixture();
const translatedQ=translated.banks[0].questions[0];
translatedQ.i18n={
 fa:{id:'other',type:'short',answer:0,topic:'تمرین',prompt:'کدام رنگ؟',explain:'توضیح پاسخ',hints:['نکتهٔ یک','نکتهٔ دو'],options:['قرمز','زرد','آبی','سبز']},
 en:{topic:'Practice',prompt:'Which colour?',explain:'Answer details',hints:['First clue','Second clue'],options:['Red','Yellow','Blue','Green']}
};
const bankCopy=validate(validate(translated)).banks[0];
assert.equal(bankCopy.questions[0].i18n.fa.answer,undefined);
assert.equal(bankCopy.questions[0].i18n.fa.id,undefined);
for(const lang of ['fa','en']){
 const row=translatedQ.i18n[lang],session={...state.session,answers:{'sample-question':{hintLevel:1,value:2}}};
 sand.window.test.set(bankCopy,session,lang);
 const first=sand.window.test.render();
 assert.ok(first.includes(row.prompt)&&first.includes(row.hints[0])&&!first.includes(row.explain));
 assert.ok(!first.includes(translatedQ.prompt)&&first.includes(row.options[2]));
 session.answers['sample-question'].checked=true;
 assert.ok(sand.window.test.render().includes(row.explain));
}
translatedQ.i18n.fa.options.pop();
assert.throws(()=>validate(translated));

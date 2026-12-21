const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('login.html','utf8');
assert.match(html,/<html lang="en" dir="ltr"/);
assert.doesNotMatch(html+fs.readFileSync('login-lumo.js','utf8'),/Anmelden|Passwort|Benutzername|Registrieren|Schülernummer|Hallo!|fisi-lang/);
for(const label of ['Register','Sign in','First name','Last name','Student ID','Forgot password?','Confirm password'])assert.ok(html.includes('>'+label+'<'));
for(const pref of ['fa','de','en']){
 const nodes={},node=id=>nodes[id]??={classList:{toggle(){}},setAttribute(){},focus(){},value:''};
 const ctx=vm.createContext({URLSearchParams,window:{location:{hash:'',search:''}},localStorage:{getItem:k=>k==='fisi-lang'?pref:'dark'},document:{documentElement:node('root'),querySelector:node,getElementById:node}});
 for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(script,ctx);
 assert.equal(nodes.root.lang,'en');
 vm.runInContext("showTab('register')",ctx);
 assert.equal(nodes.registerForm.hidden,false);
 assert.match(nodes.registerHint.textContent,/verify your email/);
 assert.equal(vm.runInContext("mapErr({status:401})",ctx),'Incorrect username, email address or password.');
}
console.log('English login and registration passed for all three portal language preferences.');

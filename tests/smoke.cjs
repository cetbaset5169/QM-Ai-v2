const vm=require('vm'),fs=require('fs'),assert=require('assert');
const els={};const mk=id=>({id,innerHTML:'',textContent:'',classList:{remove(){},toggle(){}},addEventListener(){},querySelectorAll(){return[]},focus(){},hidden:false,value:'',dataset:{}});
const doc={querySelector(s){return els[s]??=mk(s)},getElementById(s){return this.querySelector('#'+s)},body:mk('body'),documentElement:{},addEventListener(){},createTreeWalker(){return{nextNode(){return null}}}};
const ctx=vm.createContext({document:doc,NodeFilter:{SHOW_TEXT:4},localStorage:{getItem(){return null},setItem(){}},crypto:require('crypto').webcrypto,window:{scrollTo(){}},console,setTimeout,clearTimeout,TextEncoder,Blob,Date,atob,Uint8Array,URL,confirm:()=>true});
for(const f of ['i18n.js','duties.js','folder.js','app.js'])vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..',f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('language'),'dual');assert.equal(run('state.people.every(p=>p.name==="")'),true);assert.equal(run('state.checks.length'),18);assert(run('state.tasks.length')>150);assert(run('state.tasks.every(t=>t.reference&&t.templateKey)'));assert(run('assignedDuties("qm").length')>=25);assert(run('assignedDuties("ex-ae").length')>=8);
assert.equal(run('translate("Belum mula")'),'Not started / Belum mula');
run('language="en"');assert.equal(run('translate("Belum mula")'),'Not started');
assert.equal(run('english("3 daripada 12 tugas")'),'3 of 12 tasks');
const outputs={};run('recordFiles=async()=>[]');
for(const id of ['dashboard','people','folder','tasks','calendar','checklist','audit','competency','mrm','exports','glossary','settings']){
 run('go('+JSON.stringify(id)+')');outputs[id]=els['#content'].innerHTML;assert(outputs[id].includes('<h1>'),id+' failed');
}
for(const id of ['person','task','check','event','audit','meeting']){
 run('dialog('+JSON.stringify(id)+')');outputs['dialog-'+id]=els['#dialogTitle'].textContent+els['#dialogFields'].innerHTML;assert(outputs['dialog-'+id].includes('required'),id+' dialog failed');
}
assert.equal(run('reports()[0].head[0]'),'Name');assert.equal(run('reports()[0].name'),'Personnel');
assert.equal(run('validData(state)'),true);
const actual=run('reports()');assert(actual.length===6);
const count=run('state.tasks.length'); run('addDutyTemplates()');assert.equal(run('state.tasks.length'),count);console.log('PASS: all 12 views, six dialogs, bilingual status, report data, '+count+' reference duties, no duplicate on template merge');

// Verify all individual record sections, references and generated markup.
assert.equal(run('RECORD_PAGES.length'),10);
run('folderPerson="qm"');
for(let i=0;i<10;i++){const html=run('renderFolderSheet(selectedPerson(),'+i+')');assert(html.includes('record-sheet'),i);if(i===0){assert(html.includes('passport-frame'));for(const key of ['appointmentDate','initialAssessment','nextDue'])assert(html.includes(key))}else if(i===1){assert(html.includes('tor-list'));assert(html.includes('record-upload'));}else assert(html.includes('record-upload'));}
assert.equal(run('fileKind("sample.webp",true)'),"image/webp");assert.equal(run('fileKind("script.html",false)'),"");
assert.throws(()=>run('decodeAttachment({id:"x",personId:"qm",category:"cover",name:"a.html",base64:"YQ=="},state.people)'));
assert.equal(run('decodeAttachment({id:"x",personId:"qm",category:"cover",name:"a.webp",base64:"YQ=="},state.people).blob.size'),1);
run('state.people[0].nextDue="2027-01-01"');assert(run('allCalendar().some(x=>x.kind==="person"&&x.date==="2027-01-01")'));
console.log("PASS: 10 personnel folder sections, passport photo controls, bilingual English-first order, next assessment calendar, attachment type validation");

"use strict";
const RECORD_PAGES=[
 {key:"cover",bm:"Muka hadapan",en:"Cover Page",ref:"TIM 5.10 / MSTAR 147.A.110"},
 {key:"tor",bm:"Terma rujukan",en:"Terms of Reference (TOR)",ref:"TIM 2.4 / MTOE 2.4.3 / MSTAR 147.A.110(b)"},
 {key:"record",bm:"Rekod personel & QTE",en:"Personnel Record & QTE",ref:"TIM 2.5, 2.6, 5.10 / AMC 147.A.110"},
 {key:"qualification",bm:"Sijil kelayakan",en:"Qualification Certificates",ref:"TIM 5.10.5 / AMC 147.A.110"},
 {key:"appointment",bm:"Memo pelantikan",en:"Appointment Letter / Memo",ref:"TIM 5.6.6, 5.7.6, 5.8.6"},
 {key:"certificate",bm:"Sijil kompetensi & autorisasi",en:"Certificate of Competency / Authorisation",ref:"TIM 5.6.6, 5.7.6, 5.8.6"},
 {key:"assessment",bm:"Borang penilaian",en:"Assessment / Approval Forms",ref:"TIM 2.6, 5.6.6, 5.7.6, 5.8.6"},
 {key:"training",bm:"Sejarah latihan & latihan susulan",en:"Training History & Subsequent Training",ref:"TIM 2.7, 5.10.5 / MSTAR 147.A.105(h)"},
 {key:"audit",bm:"Rekod audit",en:"Audit Record",ref:"TIM 5.9.6 / 5.10.6"},
 {key:"other",bm:"Dokumen sokongan lain",en:"Other Supporting Documents",ref:"TIM 5.10 / role-specific approved records"}
];
for(const d of RECORD_PAGES)dictionary.set(d.bm,d.en);
const folderTranslations={
 "Fail Rekod Personel":"Personnel Record Folder",
 "Buka fail personel":"Open Personnel Record Folder",
 "Pilih personel":"Select personnel",
 "Muka hadapan dan rekod sokongan mengikut jawatan.":"Cover page and supporting records by appointment.",
 "Kembali ke senarai personel":"Back to personnel list",
 "Cetak halaman":"Print page",
 "Cetak folder":"Print folder",
 "Gambar pasport":"Passport photograph",
 "Muat naik gambar":"Upload photograph",
 "Padam gambar":"Remove photograph",
 "Import pakej gambar":"Import photo pack",
 "Nama / pangkat":"Name / Rank",
 "Jawatan":"Appointment",
 "Nombor personel":"Personnel Number",
 "Tarikh lantikan":"Date of Appointment",
 "Tarikh Initial Assessment":"Initial Assessment Date",
 "Tarikh penilaian terakhir":"Last Assessment Date",
 "Tarikh penilaian seterusnya":"Next Due Date",
 "Tarikh lahir":"Date of Birth",
 "Tarikh mula penugasan / kontrak":"Start Date of Employment / Contract",
 "Tarikh tamat penugasan / kontrak":"End Date of Employment / Contract",
 "Pengalaman":"Experience",
 "Kelayakan berkaitan kelulusan":"Qualifications Relevant to Approval",
 "Skop aktiviti / autorisasi":"Scope of Activity / Authorisation",
 "Sejarah latihan":"Training History",
 "Latihan susulan / updating training":"Subsequent Training / Updating Training",
 "Rekod latihan kompetensi":"Competency Training Record",
 "Rujukan rekod":"Record Reference",
 "Catatan TOR tambahan":"Additional TOR Notes",
 "Tarikh pengesahan TOR":"TOR Acknowledgement Date",
 "Tarikh kelulusan TOR":"TOR Approval Date",
 "Tugas dan tanggungjawab":"Duties and Responsibilities",
 "Tarikh hendaklah disahkan mengikut dokumen terkawal.":"Dates must be verified against approved controlled documents.",
 "Simpan rekod":"Save record",
 "Dokumen dilampirkan":"Attached Documents",
 "Tambah dokumen":"Add Documents",
 "＋ Tambah dokumen":"＋ Add Documents",
 "Dokumen TOR yang disahkan":"Approved TOR document",
 "Next assessment":"Next assessment",
 "Muat turun":"Download",
 "Buang lampiran":"Remove Attachment",
 "Tiada lampiran lagi.":"No attachments yet.",
 "Memuatkan lampiran…":"Loading attachments…",
 "Penyimpanan fail gagal. Semak storan browser.":"File storage failed. Check browser storage.",
 "Lampiran disimpan pada peranti.":"Attachment saved on this device.",
 "Gambar disimpan pada peranti.":"Photograph saved on this device.",
 "Fail tidak dibenarkan atau terlalu besar.":"Unsupported or oversized file.",
 "Padam lampiran ini?":"Remove this attachment?",
 "Lampiran dipadam.":"Attachment removed.",
 "Rekod personel disimpan.":"Personnel record saved.",
 "Gambar import telah disimpan.":"Imported photographs saved.",
 "Import gambar akan menggantikan gambar jawatan sepadan sahaja. Teruskan?":"Import replaces photographs for matching appointments only. Continue?",
 "Fail gambar import tidak sah.":"Invalid photograph import file.",
 "Fail tidak dihantar ke GitHub. Simpan rekod sebenar hanya dalam persekitaran yang diluluskan. Storan browser tidak disulitkan atau disegerakkan.":"Files are not uploaded to GitHub. Use actual records only in an approved environment. Browser storage is neither encrypted nor synchronised.",
 "Tarikh belum ditetapkan":"Date not set",
 "Akan datang":"Upcoming",
 "Tarikh hari ini":"Due today",
 "Lampiran disenaraikan sebagai indeks; buka atau cetak fail asal secara berasingan.":"Attachments are indexed; open or print original files separately.",
 "Fail PDF, imej, Word atau Excel; maksimum 20 MB setiap dokumen.":"PDF, image, Word or Excel; maximum 20 MB per document.",
 "JPG, PNG atau WEBP; maksimum 5 MB.":"JPG, PNG or WEBP; maximum 5 MB.",
 "Dokumen asal":"Original document",
 "Senarai semak kelayakan":"Qualification checklist",
 "Simpan sandaran termasuk foto dan dokumen. Fail sandaran tidak disulitkan.":"Save a backup including photographs and documents. The backup is not encrypted.",
 "Fail sandaran ini akan menghapuskan dan menggantikan rekod serta lampiran sedia ada. Teruskan?":"This backup will delete and replace existing records and attachments. Continue?",
 "Sandaran versi lama tidak mengandungi lampiran. Import akan menghapuskan lampiran sedia ada. Teruskan?":"An older backup has no attachments. Import will remove existing attachments. Continue?",
 "Padam semua rekod termasuk foto dan lampiran?":"Delete all records, including photographs and attachments?",
 "Sandaran penuh dijana.":"Full backup created.",
 "Sandaran gagal.":"Backup failed.",
 "Tiada fail dalam storan browser.":"No files in browser storage.",
 "Fail rekod personel (templat kerja)":"Personnel record folder (working template)",
 "Dokumen bagi jawatan berkenaan":"Documents applicable to the appointment",
 "Bukti latihan dan penilaian":"Training and assessment evidence",
 "Borang penilaian Instructor / Jurulatih":"Instructor Assessment Form",
 "Borang kelulusan Knowledge Examiner":"Knowledge Examiner Approval Form",
 "Borang kelulusan Practical Assessor":"Practical Assessor Approval Form",
 "Rekod penilaian auditor":"Auditor Assessment Record",
 "Rekod penilaian personel mengikut autorisasi":"Personnel assessment record within authorisation",
 "Sijil kompetensi":"Certificate of Competency",
 "Sijil autorisasi":"Certificate of Authorisation",
 "Muat turun foto":"Download photograph",
 "Sila pilih personel terlebih dahulu.":"Select personnel first."
};for(const [bm,en] of Object.entries(folderTranslations))dictionary.set(bm,en);
// Personal metadata is kept in state; photos and documents are stored as Blob records in IndexedDB.
const RECORD_DB="qm-ai-personnel-files-v1",RECORD_STORE="attachments",MAX_FILE=20*1024*1024,MAX_PHOTO=5*1024*1024;
const IMG_TYPES={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp"};
const FILE_TYPES={...IMG_TYPES,pdf:"application/pdf",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"};
let folderPerson="",folderPageIndex=0,folderLoadSeq=0,photoUrl="",dbPromise;
function fileKind(name,photo=false){return (photo?IMG_TYPES:FILE_TYPES)[String(name).split(".").pop().toLowerCase()]||""}
function openRecordDB(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
   if(typeof indexedDB==="undefined"){reject(Error("IndexedDB unavailable"));return;}
   const r=indexedDB.open(RECORD_DB,1);
   r.onupgradeneeded=()=>{let db=r.result;if(!db.objectStoreNames.contains(RECORD_STORE)){const store=db.createObjectStore(RECORD_STORE,{keyPath:"id"});store.createIndex("personId","personId",{unique:false})}};
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error("Storage blocked"));
 }).catch(e=>{dbPromise=null;throw e});
 return dbPromise;
}
async function recordFiles(personId=null){
 const db=await openRecordDB();return new Promise((res,rej)=>{
  const tx=db.transaction(RECORD_STORE,"readonly"),store=tx.objectStore(RECORD_STORE);
  const request=personId===null?store.getAll():store.index("personId").getAll(personId);
  request.onsuccess=()=>res(request.result||[]);request.onerror=()=>rej(request.error);
 });
}
async function fileTransaction(write){
 const db=await openRecordDB();return new Promise((res,rej)=>{let tx=db.transaction(RECORD_STORE,"readwrite");tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||Error("Transaction aborted"));try{write(tx.objectStore(RECORD_STORE))}catch(err){tx.abort();rej(err)}});
}
function selectedPerson(){return state.people.find(p=>p.id===folderPerson)||state.people[0]||null}
function chooseFolder(id){if(!state.people.some(p=>p.id===id))return;folderPerson=id;folderPageIndex=0;go("folder")}
function coverFields(p){return [
 ["name","Nama / pangkat","text"],["role","Jawatan","text"],["serviceNo","Nombor personel","text"],
 ["appointmentDate","Tarikh lantikan","date"],["initialAssessment","Tarikh Initial Assessment","date"],
 ["lastAssessment","Tarikh penilaian terakhir","date"],["nextDue","Tarikh penilaian seterusnya","date"],["folderRef","Rujukan rekod","text"]
]}
function qteFields(p){return [
 ["birthDate","Tarikh lahir","date"],["serviceNo","Nombor personel","text"],["assignmentStart","Tarikh mula penugasan / kontrak","date"],["assignmentEnd","Tarikh tamat penugasan / kontrak","date"],
 ["experience","Pengalaman","textarea"],["qualification","Kelayakan berkaitan kelulusan","textarea"],["scope","Skop aktiviti / autorisasi","textarea"],["notes","Catatan","textarea"]
]}
const trainingFields=[["trainingHistory","Sejarah latihan","textarea"],["subsequentTraining","Latihan susulan / updating training","textarea"],["competencyTraining","Rekod latihan kompetensi","textarea"]];
const torFields=[["torNotes","Catatan TOR tambahan","textarea"],["torAcknowledged","Tarikh pengesahan TOR","date"],["torApproved","Tarikh kelulusan TOR","date"]];
function folderForm(p,fields,printing=false){
 const rows=fields.map(([key,label,type])=>{
   const value=p[key]||"";
   if(printing)return '<div class="record-field"><label>'+esc(label)+'</label><div class="record-value">'+esc(value||"—")+'</div></div>';
   return '<div class="record-field '+(type==="textarea"?"full":"")+'"><label for="r-'+esc(key)+'">'+esc(label)+'</label>'+
     (type==="textarea"?'<textarea id="r-'+esc(key)+'" name="'+esc(key)+'" rows="4">'+esc(value)+'</textarea>':'<input id="r-'+esc(key)+'" name="'+esc(key)+'" type="'+type+'" value="'+esc(value)+'">')+'</div>'
 }).join("");
 return printing?'<div class="record-grid">'+rows+'</div>':'<form class="record-form" data-record-person="'+esc(p.id)+'"><div class="record-grid">'+rows+'</div><div class="record-save"><button type="submit" class="btn primary">Simpan rekod</button></div></form>';
}
function dueLabel(p){
 if(!p.nextDue)return "Tarikh belum ditetapkan";
 return p.nextDue<today()?"Lewat":p.nextDue===today()?"Tarikh hari ini":"Akan datang";
}
function fileSize(n){return n>=1024*1024?(n/1024/1024).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB"}
function attachmentList(files,printing=false){
 if(!files.length)return '<div class="empty">Tiada lampiran lagi.</div>';
 return '<div class="attachment-list">'+files.map(f=>'<div class="attachment-row"><div class="file-symbol" aria-hidden="true">▤</div><div class="file-meta"><strong>'+esc(f.name)+'</strong><small>'+esc(fileSize(f.blob.size))+' · '+esc(dateText(String(f.added||"").slice(0,10)))+'</small></div>'+
 (printing?"":'<div class="file-actions">'+btn("Muat turun","recordDownload","light",f.id)+btn("Buang lampiran","recordDelete","danger",f.id)+'</div>')+'</div>').join("")+'</div>';
}
function categoryGuidance(p,key){
 const role=roleCatalogKey(p.id),pa=role==="pa",ex=role==="ex"||role==="ce",ins=role==="in"||role==="ci",au=role==="au";
 if(key==="tor")return "Dokumen TOR yang disahkan";
 if(key==="assessment")return pa?"Borang kelulusan Practical Assessor":ex?"Borang kelulusan Knowledge Examiner":ins?"Borang penilaian Instructor / Jurulatih":au?"Rekod penilaian auditor":"Rekod penilaian personel mengikut autorisasi";
 if(key==="certificate")return pa||ex?"Sijil autorisasi":"Sijil kompetensi";
 if(key==="audit")return "Rekod audit";
 if(key==="training")return "Bukti latihan dan penilaian";
 return "Dokumen bagi jawatan berkenaan";
}
function pageHeading(p,d,index){
 return '<header class="record-sheet-head"><div class="record-brand">QM<span>Ai</span></div><div><h2>'+esc(d.bm)+'</h2><p>'+esc(p.role)+'</p></div><div class="record-page-no">'+(index+1)+' / '+RECORD_PAGES.length+'</div></header><div class="record-ref">'+esc(d.ref)+'</div>';
}
function attachmentSection(p,d,files,printing){
 return '<section class="record-attachments"><h3>Dokumen dilampirkan</h3><p class="muted">'+esc(categoryGuidance(p,d.key))+'</p>'+
 (printing?attachmentList(files.filter(f=>f.category===d.key),true):
 '<label class="upload-box"><span>＋ Tambah dokumen</span><small>Fail PDF, imej, Word atau Excel; maksimum 20 MB setiap dokumen.</small><input class="record-upload" type="file" data-category="'+esc(d.key)+'" data-person="'+esc(p.id)+'" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"></label><div id="folder-file-list">Memuatkan lampiran…</div>')+'</section>';
}
function renderFolderSheet(p,index,printing=false,files=[],printPhoto=""){
 const d=RECORD_PAGES[index];let content="";
 if(d.key==="cover"){
   content='<div class="cover-title"><p>QUALITY MANAGEMENT SYSTEM</p><h2>Fail rekod personel (templat kerja)</h2><p class="cover-unit">'+esc(state.settings.unit)+'</p></div>'+
   '<div class="cover-layout"><div class="photo-column"><div class="passport-frame" id="'+(printing?"print-passport":"folder-passport")+'">'+(printPhoto?'<img src="'+esc(printPhoto)+'" alt="Passport photograph">':'<div class="photo-placeholder"><span aria-hidden="true">♙</span><strong>Gambar pasport</strong><small>35 × 50 mm</small></div>')+'</div>'+
   (printing?"":'<label class="btn light photo-upload">Muat naik gambar<input type="file" class="record-upload" data-category="cover" data-person="'+esc(p.id)+'" accept=".jpg,.jpeg,.png,.webp"></label><small>JPG, PNG atau WEBP; maksimum 5 MB.</small><div id="photo-buttons"></div>')+'</div><div class="cover-fields">'+folderForm(p,coverFields(p),printing)+'<div class="due-status '+(p.nextDue&&p.nextDue<today()?"overdue":"")+'"><strong>Tarikh penilaian seterusnya</strong><span>'+esc(p.nextDue?dateText(p.nextDue):"—")+'</span><span>'+esc(dueLabel(p))+'</span></div><p class="muted">Tarikh hendaklah disahkan mengikut dokumen terkawal.</p></div></div>';
 }else if(d.key==="tor"){
   let duties=String(p.duties||"").split("; ").filter(Boolean);
   content='<section class="tor-body"><h3>Tugas dan tanggungjawab</h3><ol class="tor-list">'+duties.map(t=>{let match=assignedDuties(p.id).find(x=>x.bm===t);return '<li><div>'+esc(t)+'</div>'+(match?'<small class="tor-ref">'+esc(match.reference)+'</small>':'')+'</li>'}).join("")+'</ol>'+(!duties.length?'<p>Tiada tugas ditetapkan</p>':'')+folderForm(p,torFields,printing)+'</section>'+attachmentSection(p,d,files,printing);
 }else if(d.key==="record"){content=folderForm(p,qteFields(p),printing)+attachmentSection(p,d,files,printing)}
 else if(d.key==="training"){content=folderForm(p,trainingFields,printing)+attachmentSection(p,d,files,printing)}
 else content=attachmentSection(p,d,files,printing);
 return '<article class="record-sheet '+(printing?"print-record-sheet":"")+'">'+pageHeading(p,d,index)+content+'<footer class="record-footer"><span>QM-Ai · '+esc(p.role)+'</span><span>'+String(index+1).padStart(2,"0")+' / '+RECORD_PAGES.length+'</span></footer></article>';
}
function personnelFolder(){
 const p=selectedPerson();if(!p)return pagehead("Fail Rekod Personel","Sila pilih personel terlebih dahulu.")+btn("Personel","nav","primary","people");
 folderPerson=p.id;
 return pagehead("Fail Rekod Personel","Muka hadapan dan rekod sokongan mengikut jawatan.",btn("Kembali ke senarai personel","nav","light","people"))+
 '<div class="notice privacy-note"><b>Local storage</b> Fail tidak dihantar ke GitHub. Simpan rekod sebenar hanya dalam persekitaran yang diluluskan. Storan browser tidak disulitkan atau disegerakkan.</div>'+
 '<div class="folder-toolbar card"><div class="field"><label for="folder-person">Pilih personel</label><select id="folder-person">'+opt(state.people.map(x=>[x.id,x.role+(x.name?" — "+x.name:"")]),p.id)+'</select></div><div class="actions">'+btn("Import pakej gambar","recordPhotoPack","light")+btn("Cetak halaman","folderPrint","light")+btn("Cetak folder","folderPrintAll","primary")+'</div></div>'+
 '<div class="folder-workspace"><nav class="folder-pages" aria-label="Personnel record pages">'+RECORD_PAGES.map((d,i)=>'<button class="folder-tab '+(i===folderPageIndex?"active":"")+'" data-action="folderPage" data-id="'+i+'" '+(i===folderPageIndex?'aria-current="page"':'')+'><span class="folder-num">'+String(i+1).padStart(2,"0")+'</span><span>'+esc(d.bm)+'</span></button>').join("")+'</nav><div class="folder-sheet-wrap">'+renderFolderSheet(p,folderPageIndex)+'</div></div>';
}
async function refreshFolderMedia(){
 const token=++folderLoadSeq;
 if(photoUrl){URL.revokeObjectURL(photoUrl);photoUrl=""}
 if(current!=="folder")return;
 const p=selectedPerson(),d=RECORD_PAGES[folderPageIndex];if(!p)return;
 try{
  const files=await recordFiles(p.id);if(token!==folderLoadSeq||current!=="folder")return;
  if(d.key==="cover"){
    const photo=files.find(f=>f.category==="cover"),frame=$("#folder-passport"),buttons=$("#photo-buttons");
    if(photo&&frame){photoUrl=URL.createObjectURL(photo.blob);frame.innerHTML='<img src="'+esc(photoUrl)+'" alt="Passport photograph">';buttons.innerHTML=btn("Padam gambar","recordDelete","danger",photo.id)+btn("Muat turun foto","recordDownload","light",photo.id);localiseUI(buttons)}
  }else{
    let node=$("#folder-file-list");if(node){node.innerHTML=attachmentList(files.filter(f=>f.category===d.key));localiseUI(node)}
  }
 }catch(e){const node=$("#folder-file-list");if(node){node.textContent="Penyimpanan fail gagal. Semak storan browser.";localiseUI(node)}else toast("Penyimpanan fail gagal. Semak storan browser.")}
}
async function addRecordFiles(input){
 const personId=input.dataset.person,category=input.dataset.category,photo=category==="cover",files=[...input.files];input.value="";
 if(!state.people.some(p=>p.id===personId)||!RECORD_PAGES.some(p=>p.key===category)||!files.length)return;
 if(files.some(f=>!fileKind(f.name,photo)||f.size===0||f.size>(photo?MAX_PHOTO:MAX_FILE))){toast("Fail tidak dibenarkan atau terlalu besar.");return}
 try{
  const old=photo?await recordFiles(personId):[];
  const records=(photo?files.slice(0,1):files).map(f=>({id:uid(),personId,category,name:f.name,added:new Date().toISOString(),blob:new Blob([f],{type:fileKind(f.name,photo)})}));
  await fileTransaction(store=>{if(photo)old.filter(f=>f.category==="cover").forEach(f=>store.delete(f.id));records.forEach(f=>store.put(f))});
  toast(photo?"Gambar disimpan pada peranti.":"Lampiran disimpan pada peranti.");refreshFolderMedia();
 }catch(e){toast("Penyimpanan fail gagal. Semak storan browser.")}
}
async function downloadRecordFile(id){try{const p=selectedPerson(),f=(await recordFiles(p.id)).find(x=>x.id===id);if(f)download(f.blob,f.name)}catch(e){toast("Penyimpanan fail gagal. Semak storan browser.")}}
async function removeRecordFile(id){if(!confirm(translate("Padam lampiran ini?")))return;try{let p=selectedPerson(),f=(await recordFiles(p.id)).find(x=>x.id===id);if(!f)return;await fileTransaction(store=>store.delete(f.id));toast("Lampiran dipadam.");render()}catch(e){toast("Penyimpanan fail gagal. Semak storan browser.")}}
async function printPersonnelFolder(all=false){
 const p=selectedPerson();if(!p)return;
 try{let files=await recordFiles(p.id),photo=files.find(f=>f.category==="cover"),url=photo?URL.createObjectURL(photo.blob):"";
 const indexes=all?RECORD_PAGES.map((_,i)=>i):[folderPageIndex];
 const print=$("#printarea");print.innerHTML='<style>@page{size:A4 portrait;margin:14mm}</style>'+indexes.map(i=>renderFolderSheet(p,i,true,files,url)).join("")+'<p class="print-attachment-note">Lampiran disenaraikan sebagai indeks; buka atau cetak fail asal secara berasingan.</p>';localiseUI(print);
 const img=print.querySelector("img");if(img&&img.decode)await img.decode().catch(()=>{});
 window.print();if(url)setTimeout(()=>URL.revokeObjectURL(url),30000);
 }catch(e){toast("Penyimpanan fail gagal. Semak storan browser.")}
}
function blobBase64(blob){return new Promise((res,rej)=>{let r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.onerror=()=>rej(r.error);r.readAsDataURL(blob)})}
function decodeAttachment(x,people){
 if(!x||typeof x.id!=="string"||typeof x.personId!=="string"||!people.some(p=>p.id===x.personId)||!RECORD_PAGES.some(p=>p.key===x.category)||typeof x.name!=="string"||typeof x.base64!=="string")throw Error("Invalid attachment");
 let photo=x.category==="cover",type=fileKind(x.name,photo),limit=photo?MAX_PHOTO:MAX_FILE;
 if(!type||x.base64.length>Math.ceil(limit/3)*4+4)throw Error("Unsupported attachment");
 let raw=atob(x.base64),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
 if(!bytes.length||bytes.length>limit)throw Error("Unsupported attachment size");
 return {id:x.id,personId:x.personId,category:x.category,name:x.name,added:typeof x.added==="string"?x.added:new Date().toISOString(),blob:new Blob([bytes],{type})};
}
async function fullBackup(){
 try{
  let all=await recordFiles(),attachments=[];
  for(let f of all)attachments.push({id:f.id,personId:f.personId,category:f.category,name:f.name,added:f.added,base64:await blobBase64(f.blob)});
  download(new Blob([JSON.stringify({...state,attachments},null,2)],{type:"application/json"}),"QM-Ai-Full-Backup-"+today()+".json");toast("Sandaran penuh dijana.");
 }catch(e){toast("Sandaran gagal.")}
}
async function restoreFullBackup(file){
 const data=JSON.parse(await file.text());if(!validData(data))throw Error("Invalid backup");
 let old=!Object.prototype.hasOwnProperty.call(data,"attachments");
 if(!old&&!Array.isArray(data.attachments))throw Error("Invalid attachments");
 const files=(data.attachments||[]).map(x=>decodeAttachment(x,data.people));
 if(!confirm(translate(old?"Sandaran versi lama tidak mengandungi lampiran. Import akan menghapuskan lampiran sedia ada. Teruskan?":"Fail sandaran ini akan menghapuskan dan menggantikan rekod serta lampiran sedia ada. Teruskan?")))return;
 delete data.attachments;
 // Check before changing IndexedDB; roll back metadata if database transaction fails.
 const previous=localStorage.getItem(STORAGE);localStorage.setItem(STORAGE,JSON.stringify(data));
 try{await fileTransaction(store=>{store.clear();files.forEach(x=>store.put(x))})}
 catch(e){if(previous===null)localStorage.removeItem(STORAGE);else localStorage.setItem(STORAGE,previous);throw e}
 state=data;folderPerson="";folderPageIndex=0;save("Sandaran berjaya diimport.");go("dashboard");
}
async function resetWithAttachments(){if(!confirm(translate("Padam semua rekod termasuk foto dan lampiran?")))return;try{await fileTransaction(s=>s.clear());state=seed();folderPerson="";folderPageIndex=0;save("Templat dipulihkan.");go("dashboard")}catch(e){toast("Penyimpanan fail gagal. Semak storan browser.")}}
async function importPhotoPack(file){
 try{
  const data=JSON.parse(await file.text());if(data.kind!=="qm-ai-photo-pack-v1"||!Array.isArray(data.photos))throw Error("Invalid pack");
  const photos=data.photos.map(x=>decodeAttachment({...x,category:"cover",id:uid()},state.people));
  if(!photos.length||new Set(photos.map(p=>p.personId)).size!==photos.length)throw Error("Invalid photo roles");
  if(!confirm(translate("Import gambar akan menggantikan gambar jawatan sepadan sahaja. Teruskan?")))return;
  const previous=await recordFiles(),ids=new Set(photos.map(f=>f.personId));
  await fileTransaction(s=>{previous.filter(f=>f.category==="cover"&&ids.has(f.personId)).forEach(f=>s.delete(f.id));photos.forEach(f=>s.put(f))});
  toast("Gambar import telah disimpan.");render();
 }catch(e){toast("Fail gambar import tidak sah.")}
}
function initPersonnelFolder(){
 document.addEventListener("submit",e=>{
   const form=e.target;if(!form.matches?.(".record-form"))return;e.preventDefault();
   const p=state.people.find(x=>x.id===form.dataset.recordPerson);if(!p)return;
   Object.assign(p,Object.fromEntries(new FormData(form)));save("Rekod personel disimpan.");render();
 });
 document.addEventListener("change",e=>{
  const el=e.target;if(el.id==="folder-person")chooseFolder(el.value);
  else if(el.classList?.contains("record-upload"))addRecordFiles(el);
  else if(el.id==="photoPackInput"&&el.files?.length){const file=el.files[0];el.value="";importPhotoPack(file)}
 });
 document.addEventListener("click",e=>{
   const el=e.target.closest?.("[data-action]");if(!el)return;const {action,id}=el.dataset;
   if(action==="personFolder")chooseFolder(id);
   else if(action==="folderPage"){const n=Number(id);if(n>=0&&n<RECORD_PAGES.length){folderPageIndex=n;render()}}
   else if(action==="recordDownload")downloadRecordFile(id);
   else if(action==="recordDelete")removeRecordFile(id);
   else if(action==="folderPrint")printPersonnelFolder(false);
   else if(action==="folderPrintAll")printPersonnelFolder(true);
   else if(action==="recordPhotoPack")$("#photoPackInput").click();
 });
}

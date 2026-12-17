"use strict";
// UI translations only. Regulatory terminology is kept in English; free-text data stays as entered.
const pairs = `Ruang kerja peribadi|Personal workspace
Unit|Unit
PIC|Person responsible
Updating training|Updating training
Continued validity|Continued validity
Navigasi utama|Main navigation
Buka menu|Open menu
Tutup|Close
Disimpan pada peranti|Saved on this device
Gagal menyimpan|Unable to save
▤ Cetak|▤ Print
＋ Tugas|＋ Task
Batal|Cancel
Simpan|Save
Semak semua rekod dengan dokumen terkawal sebelum kegunaan rasmi.|Verify all records against controlled documents before official use.
Dashboard|Dashboard
Personel & Auditor|Personnel & Auditors
Senarai Tugas|Task Register
Kalendar|Calendar
Checklist Pematuhan|Compliance Checklist
Audit & CAP|Audit & CAP
Kompetensi|Competence
MRM & Mesyuarat|MRM & Meetings
Laporan & Eksport|Reports & Export
Tetapan & Sandaran|Settings & Backup
Glosari & Rujukan|Glossary & References
Rekod disimpan.|Record saved.
Storan peranti tidak tersedia. Eksport sandaran sekarang.|Device storage is unavailable. Export a backup now.
Tiada PIC|No person responsible
Belum ditetapkan|Not assigned
Kosong|Vacant
Belum mula|Not started
Dalam tindakan|In progress
Selesai|Completed
Lewat|Overdue
Patuh|Compliant
Tidak patuh|Non-compliant
Dalam semakan|Under review
Belum disemak|Not reviewed
Tidak berkaitan|Not applicable
Ditutup|Closed
Terbuka|Open
Sah|Valid
Tamat tempoh|Expired
Perlu tindakan|Action required
Dirancang|Planned
Edit|Edit
Padam|Delete
Padam rekod|Delete record
Tiada rekod untuk dipaparkan.|No records to display.
Tiada tugas dengan tarikh buat masa ini.|No tasks with due dates yet.
＋ Rekod audit|＋ Audit record
＋ Tugas baharu|＋ New task
Selamat bertugas, QM.|Welcome, QM.
Pantau tindakan, pematuhan dan kesiapsiagaan audit dalam satu tempat.|Monitor actions, compliance and audit readiness in one place.
Personel diisi|Filled personnel positions
Tugas aktif|Active tasks
Checklist patuh|Compliant checklist items
Berdasarkan semakan QM|Based on QM review
Findings terbuka|Open findings
Tindakan mengikut tarikh|Actions by due date
Semua tugas|All tasks
Status pematuhan|Compliance status
Buka checklist|Open checklist
Kalendar akan datang|Upcoming events
Belum ada acara. Tambah aktiviti atau tetapkan tarikh akhir tugas.|No events yet. Add an activity or set a task due date.
Fokus QM|QM priorities
Rujuk AMC 147.A.130(b)|Refer to AMC 147.A.130(b)
Rujuk 147.A.130(c)|Refer to 147.A.130(c)
Semak|Review
Pantau|Monitor
Tarikh sebenar mengikut finding dan ketetapan pihak berkuasa|Actual dates depend on the finding and authority requirements
Perhatian QM|QM notice
Tugas asal dan checklist ialah templat cadangan. Tiada keputusan audit, autorisasi atau status pematuhan diandaikan. Sahkan dengan dokumen terkawal.|Initial tasks and checklists are suggested templates. No audit decision, authorisation or compliance status is assumed. Verify against controlled documents.
Senarai pelantikan dan tanggungjawab; rekod boleh dikemas kini.|Appointment and responsibility register; records can be updated.
＋ Auditor|＋ Auditor
＋ Personel|＋ Personnel
Semua|All
Personel|Personnel
Auditor|Auditor
Belum dilantik|Not appointed
Slot kosong · isi nama personel yang diluluskan|Vacant position · enter approved personnel name
Tiada tugas ditetapkan|No duties assigned
Tugas selesai|Completed tasks
Tugas personel|Personnel tasks
Urus tanggungjawab, PIC, tarikh akhir, rujukan dan pelaksanaan.|Manage responsibilities, persons responsible, due dates, references and implementation.
Cari tugas, nama atau klausa…|Search tasks, names or clauses…
Tapis PIC|Filter by person responsible
Semua personel|All personnel
Tapis status|Filter by status
Semua status|All statuses
Tugas / rujukan|Task / reference
Tarikh akhir|Due date
Keutamaan|Priority
Status|Status
Tindakan|Actions
Buka semula|Reopen
Tandakan selesai|Mark as completed
Semak bukti objektif terhadap klausa dan rekod keputusan sebenar.|Review objective evidence against clauses and record actual results.
＋ Item checklist|＋ Checklist item
Templat awal|Initial template
Ini bukan senarai pematuhan menyeluruh. QM perlu menyemak semua klausa yang berkenaan dan mengesahkan bukti sebelum menandakan Patuh.|This is not an exhaustive compliance checklist. The QM must review applicable clauses and verify evidence before recording compliance.
Cari klausa atau keperluan…|Search clauses or requirements…
Tapis keputusan|Filter by result
Semua keputusan|All results
Klausa / keperluan|Clause / requirement
Bukti|Evidence
Tarikh semakan|Review date
Keputusan|Result
Acara|Event
Tugas|Tasks
Mesyuarat|Meeting
Perancangan tugas, mesyuarat, audit, perjalanan dan aktiviti AMTO.|Plan tasks, meetings, audits, travel and AMTO activities.
＋ Aktiviti|＋ Activity
Hari ini|Today
Isn|Mon
Sel|Tue
Rab|Wed
Kha|Thu
Jum|Fri
Sab|Sat
Aha|Sun
Tiada aktiviti pada tarikh ini.|No activities on this date.
＋ Tambah|＋ Add
Audit, CAR & CAP|Audit, CAR & CAP
Jejak findings, pembetulan, RCA, pencegahan, bukti dan pengesahan.|Track findings, Corrective Action, RCA, Preventive Action, evidence and verification.
＋ Finding|＋ Finding
Semak tempoh penghantaran CAP, keutamaan tindakan dan tarikh closure yang dipersetujui dengan DGTA dalam dokumen terkawal.|Verify CAP submission deadlines, action priorities and closure dates agreed with DGTA against controlled documents.
Cari finding atau rujukan…|Search findings or references…
Finding / klausa|Finding / clause
Sumber / level|Source / level
Tindakan due|Action due
Panduan aliran CAP|CAP workflow
1. Finding & pembetulan|1. Finding & Corrective Action
Rekodkan bukti dan tindakan segera.|Record evidence and immediate Corrective Action.
2. RCA & preventive action|2. Root Cause Analysis & Preventive Action
Kenal pasti punca sebenar dan langkah mencegah berulang.|Identify the root cause and measures to prevent recurrence.
3. Endorsement & penghantaran|3. Endorsement & submission
AM endorse; DGTA menyemak CAP bagi finding luar.|Obtain AM endorsement; DGTA reviews CAP for external findings.
4. Pengesahan & closure|4. Verification & closure
Rekod bukti keberkesanan dan tarikh penutupan sah.|Record evidence of effectiveness and verified closure date.
Kompetensi & Autorisasi|Competence & Authorisation
Rekod kelayakan, skop peranan dan tarikh semakan/luput jika berkaitan.|Record qualifications, scope of roles and review/expiry dates where applicable.
Jawatan|Position
Kelayakan / latihan|Qualifications / training
Skop autorisasi|Scope of authorisation
Tarikh semakan / luput|Review / expiry date
Belum direkod|Not recorded
Belum disahkan|Not verified
Autorisasi|Authorisation
Staff yang menjalankan beberapa fungsi tertakluk pada kelayakan yang diterima. Auditor tidak mengaudit fungsi di bawah tanggungjawab sendiri.|Staff performing multiple functions are subject to accepted qualifications. Auditors do not audit functions for which they are responsible.
Catat mesyuarat, keputusan, tindakan susulan dan status.|Record meetings, decisions, follow-up actions and status.
＋ Mesyuarat|＋ Meeting
Pengerusi / PIC|Chairperson / person responsible
Keputusan & tindakan|Decisions & actions
MRM tahunan|Management Review Meeting (MRM)
Rekod hasil audit, tindakan pembetulan, keberkesanan latihan, feedback, sumber dan keputusan AM.|Record audit results, corrective action, training effectiveness, feedback, resources and AM decisions.
Eksport rekod semasa yang tersimpan dalam peranti ini.|Export current records stored on this device.
Fail Excel dengan helaian berasingan untuk personel, tugas, checklist, aktiviti, audit dan MRM.|Excel workbook with separate sheets for personnel, tasks, compliance checklist, activities, audits and MRM.
Eksport Excel|Export Excel
Laporan berhalaman dalam format PDF, sesuai untuk rujukan atau simpanan.|Paginated PDF report for reference or archiving.
Muat turun PDF|Download PDF
Cetak laporan|Print report
Paparan cetak berformat jadual; gunakan cetakan atau pilihan Save as PDF pada peranti.|Tabular print view; print or use the device's Save as PDF option.
Cetak / Simpan PDF|Print / Save as PDF
Sandaran JSON|JSON backup
Simpan semua data untuk dipindah atau dipulihkan ke PC atau Android.|Save all data to transfer or restore on PC or Android.
Muat turun sandaran|Download backup
Import sandaran|Import backup
Muatkan semula data daripada fail sandaran QM-Ai. Rekod peranti ini akan digantikan.|Restore data from a QM-Ai backup file. Existing device records will be replaced.
Import data|Import data
Data disimpan pada browser peranti ini; pindah data menggunakan sandaran.|Data is stored in this device's browser; use backups to transfer it.
Profil workspace|Workspace profile
Profil|Profile
Tajuk laporan|Report title
Simpan tetapan|Save settings
Pengurusan data|Data management
Data tidak disegerakkan secara automatik antara PC dan Android. Eksport sandaran sebelum membersihkan data browser. Import hanya fail daripada sumber yang dipercayai.|Data is not automatically synchronised between PC and Android. Export a backup before clearing browser data. Import only files from trusted sources.
Eksport sandaran|Export backup
Reset akan menghapuskan rekod pada peranti ini dan kembali ke templat asal.|Reset deletes records on this device and restores the original template.
Reset templat|Reset template
Tambah auditor|Add auditor
Tambah personel|Add personnel
Edit personel / auditor|Edit personnel / auditor
Nama / pangkat|Name / rank
Singkatan|Abbreviation
No. tentera (pilihan)|Service number (optional)
Isi hanya jika dibenarkan untuk rekod pada peranti ini.|Enter only if authorised for storage on this device.
Senarai tugas (pisahkan dengan ; )|Duty list (separate with semicolons)
Tarikh semakan / luput (jika ada)|Review / expiry date (if applicable)
Catatan|Notes
Tambah tugas|Add task
Edit tugas|Edit task
Personel bertanggungjawab|Person responsible
Rendah|Low
Normal|Normal
Tinggi|High
Kritikal|Critical
Rujukan klausa / dokumen|Clause / document reference
Catatan / bukti|Notes / evidence
Tambah item checklist|Add checklist item
Edit checklist|Edit checklist
Rujukan klausa|Clause reference
Keperluan|Requirement
Perkara disemak|Items reviewed
Bukti objektif / rujukan fail|Objective evidence / file reference
Tambah aktiviti|Add activity
Edit aktiviti|Edit activity
Nama aktiviti|Activity name
Tarikh|Date
Jenis|Type
Aktiviti|Activity
Latihan|Training
Kemaskini dokumen|Document update
Lain-lain|Other
Tambah finding / CAR|Add finding / CAR
Edit finding / CAP|Edit finding / CAP
Finding / problem statement|Finding / Problem Statement
No. CAR / klausa|CAR number / clause
Sumber|Source
Kategori|Category
Pemerhatian|Observation
Belum ditentukan|Not determined
Tarikh dilaporkan|Date reported
Tarikh akhir CAP|CAP due date
Tarikh akhir tindakan|Action due date
Endorsement AM / rujukan|AM endorsement / reference
Bukti / verifikasi keberkesanan|Evidence / effectiveness verification
Tarikh closure disahkan|Verified closure date
Catatan / rujukan DGTA|Notes / DGTA reference
Tambah mesyuarat|Add meeting
Edit mesyuarat|Edit meeting
Keputusan & tindakan susulan|Decisions & follow-up actions
Isi tarikh closure dan bukti verifikasi sebelum menutup finding.|Enter closure date and verification evidence before closing the finding.
Padam rekod ini?|Delete this record?
Rekod dipadam.|Record deleted.
Sandaran dijana.|Backup generated.
Import akan menggantikan semua rekod pada peranti ini. Teruskan?|Import will replace all records on this device. Continue?
Sandaran berjaya diimport.|Backup imported successfully.
Fail tidak sah. Gunakan sandaran JSON daripada QM-Ai.|Invalid file. Use a JSON backup from QM-Ai.
Nama|Name
No. tentera|Service number
Kelayakan|Qualifications
Rujukan|Reference
Klausa|Clause
Checklist|Checklist
Dilaporkan|Reported
Endorsement AM|AM endorsement
Keputusan / tindakan|Decisions / actions
Rekod dari peranti ini|Records from this device
Tiada rekod.|No records.
Fail Excel dijana.|Excel file generated.
Fail PDF dijana.|PDF file generated.
Padam semua perubahan dan kembali ke templat asal?|Delete all changes and restore the original template?
Templat dipulihkan.|Template restored.
Laporan Pengurusan Kualiti AMTO|AMTO Quality Management Report
Instructor / Examiner / Assessor — sahkan autorisasi individu|Instructor / Examiner / Assessor — verify individual authorisation
MTOE / TIM — semak klausa|MTOE / TIM — verify clause
Tugas cadangan untuk pengesahan QM.|Suggested task for QM verification.
Pastikan sumber dan dasar kualiti mencukupi|Ensure adequate resources and quality policy
Pengerusi MRM|Chair the Management Review Meeting (MRM)
Semak dan endorse CAP sebelum dihantar kepada DGTA|Review and endorse CAP before submission to DGTA
Pantau pelaksanaan latihan dan kurikulum|Monitor training and curriculum implementation
Semak autorisasi tenaga pengajar|Review instructor authorisation
Pastikan tindakan pembetulan bahagian latihan dilaksanakan|Ensure implementation of training corrective actions
Rancang IQA tahunan dan pantau kebebasan audit|Plan Internal Quality Audit (IQA) and monitor audit independence
Selaras CAR, RCA dan CAP|Coordinate CAR, RCA and CAP
Selaras MRM dan pantau pematuhan MTOE/TIM|Coordinate MRM and monitor MTOE/TIM compliance
Semak pelaksanaan polisi keselamatan|Review safety policy implementation
Pantau penilaian risiko dan tindakan pembetulan|Monitor risk assessment and corrective action
Laporkan isu keselamatan kepada pengurusan|Report safety issues to management
Selaras penyeliaan tenaga pengajar dan rekod latihan|Coordinate instructor supervision and training records
Laksanakan fungsi instructor, examiner dan assessor mengikut autorisasi|Perform instructor, examiner and assessor functions within authorisation
Selaras pengajaran, pelan pelajaran dan kurikulum|Coordinate instruction, lesson plans and curriculum
Pantau kompetensi instructor|Monitor instructor competence
Semak kesiapsiagaan bahan latihan|Review training material readiness
Selaras penyediaan dan moderasi peperiksaan|Coordinate examination preparation and moderation
Pastikan integriti dan keselamatan rekod peperiksaan|Ensure examination record integrity and security
Pantau proses penilaian|Monitor assessment processes
Laksana penilaian praktikal avionics mengikut autorisasi|Conduct practical assessment (Avionics) within authorisation
Laksana penilaian praktikal aeromech mengikut autorisasi|Conduct practical assessment (Aeromechanical) within authorisation
Sahkan rekod penilaian|Verify assessment records
Laporkan isu standard|Report standards issues
Laksanakan latihan avionics|Conduct Avionics training
Laksanakan latihan aeromech|Conduct Aeromechanical training
Kemas kini rekod pengajaran|Update instructional records
Jalankan pemeriksaan dan penilaian dalam skop autorisasi|Conduct examinations and assessments within scope of authorisation
Laksana IQA secara bebas mengikut penugasan|Conduct independent IQA as assigned
Dokumentasi bukti dan findings|Document evidence and findings
Sahkan keberkesanan tindakan jika bebas daripada fungsi diaudit|Verify action effectiveness where independent of the audited function
Kemudahan dan peralatan latihan|Facility requirements
Semak kesesuaian kemudahan, akses bahan teknikal serta penyimpanan rekod.|Review suitability of facilities, technical material access and record storage.
Personel dan kompetensi|Personnel requirements
Semak pelantikan, kelayakan dan autorisasi personel.|Review personnel appointments, qualifications and authorisation.
Semak rekod updating training berdasarkan tarikh pelantikan dan keperluan terkini.|Review updating training records against appointment dates and current requirements.
Rekod instructor, examiner & assessor|Records of instructors, examiners, and assessors
Semak rekod kompetensi dan autorisasi.|Review competence and authorisation records.
Peralatan latihan|Instructional equipment
Semak sumber latihan yang memenuhi skop kelulusan.|Review training resources against the scope of approval.
Bahan latihan|Maintenance training material
Pastikan bahan dan kurikulum diluluskan serta terkawal.|Ensure materials and curriculum are approved and controlled.
Rekod pelajar|Records of students
Semak penyimpanan rekod latihan, peperiksaan dan assessment mengikut keperluan tempoh penyimpanan yang diluluskan.|Review retention of training, examination and assessment records against approved requirements.
QMS dan IQA bebas|Quality Management System & independent Internal Quality Audit
Semak audit semua aspek berkaitan mengikut kitaran yang diluluskan, audit independence dan feedback kepada AM.|Review audit coverage, approved audit cycle, audit independence and feedback to AM.
Semak pelaksanaan MRM mengikut jadual yang diluluskan.|Review MRM implementation against the approved schedule.
TIM, keselamatan dan kesedaran|TIM, safety and procedural awareness
Semak TIM dan semua personel memahami prosedur yang diluluskan.|Review TIM and personnel awareness of approved procedures.
Peperiksaan dan penilaian|Examinations and assessment
Semak kawalan soalan, autorisasi dan integriti peperiksaan.|Review question control, authorisation and examination integrity.
MTOE terkawal|Maintenance Training Organisation Exposition (MTOE)
Semak perubahan, kelulusan serta senarai halaman berkuat kuasa.|Review amendments, approvals and List of Effective Pages.
Skop kelulusan AMTO|Privileges of the maintenance training organisation
Semak latihan hanya dalam skop yang diluluskan.|Verify training remains within the approved scope.
Perubahan organisasi|Changes to the maintenance training organisation
Semak notifikasi dan kelulusan DGTA sebelum perubahan yang menjejaskan kelulusan.|Review DGTA notification and approval for changes affecting approval.
Semak sijil, terma kelulusan dan status oversight.|Review certificate, terms of approval and oversight status.
Findings dan tindakan|Findings
Semak klasifikasi, RCA, tindakan dan tarikh dipersetujui pihak berkuasa.|Review classification, RCA, actions and dates agreed with the authority.
Semak standard latihan, kurikulum dan penilaian berkaitan.|Review applicable training, curriculum and assessment standards.
CAP untuk findings DGTA|Corrective Action Plan (CAP) for DGTA findings
Semak CAP: pembetulan, RCA, pencegahan, endorsement AM dan bukti keberkesanan.|Review CAP: Corrective Action, Root Cause Analysis, Preventive Action, AM endorsement and evidence of effectiveness.
`;
const dictionary = new Map(pairs.trim().split("\n").map(row=>row.split("|")));
let language = "dual";
try { language = localStorage.getItem("qm-ai-lang") || "dual"; } catch {}
if (!["ms","en","dual"].includes(language)) language="dual";
function english(value){
  if(typeof value!=="string")return value;
  if(dictionary.has(value))return dictionary.get(value);
  if(value.includes(" · ") && /^(147\.A\.|MSTAR 66|TAAC-G-005)/.test(value)) {
    const parts=value.split(" · ");return parts.shift()+" · "+english(parts.join(" · "));
  }
  if(value.endsWith(" *"))return english(value.slice(0,-2))+" *";
  if(value.includes(" · ") && value.endsWith(" · Kosong"))return value.replace(/ · Kosong$/," · Vacant");
  if(value.endsWith(" — Kosong"))return value.replace(/ — Kosong$/," — Vacant");
  if(value.includes("; "))return value.split("; ").map(english).join("; ");
  return value.replace(/^(\d+) slot · (\d+) auditor kosong$/,"$1 positions · $2 vacant auditor positions")
  .replace(/^(\d+) selesai · (\d+) lewat$/,"$1 completed · $2 overdue")
  .replace(/^(\d+) rekod keseluruhan$/,"$1 total records")
  .replace(/^(\d+) daripada (\d+) tugas$/,"$1 of $2 tasks")
  .replace(/^(\d+) acara$/,"$1 events")
  .replace(/, (\d+) acara$/,", $1 events")
  .replace(/ · Rekod dari peranti ini$/," · Records from this device");
}
function translate(value) {
  if(typeof value!=="string")return value;
  const en=english(value);
  return language==="en"?en:language==="ms"||en===value?value:en+" / "+value;
}
function locale(){return language==="en"?"en-GB":"ms-MY";}
const localisedNodes=new WeakMap(),localisedAttrs=new WeakMap();
function updateLanguagePair(el){
 const bm=el.dataset.original,en=english(bm);
 el.replaceChildren();
 if(language!=="ms"){let e=document.createElement("span");e.className="lang-en";e.lang="en";e.textContent=en;el.append(e)}
 if(language!=="en"){let m=document.createElement("span");m.className="lang-ms";m.lang="ms";m.textContent=bm;el.append(m)}
}
function localiseUI(root=document.body){
 if(!root)return;
 for(const pair of root.querySelectorAll(".lang-pair[data-original]"))updateLanguagePair(pair);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 let node;
 while(node=walker.nextNode())nodes.push(node);
 for(node of nodes){
  const par=node.parentElement;
  if(!par || par.closest("script,style,textarea,#language,.glossary-table,.lang-pair,.file-meta,.record-value") || (root===document.body && par.closest("#printarea")))continue;
  const old=localisedNodes.get(node),original=old&&node.nodeValue===old.last?old.original:node.nodeValue,core=original.trim();
  if(!core)continue;
  const en=english(core);
  // Native select options cannot display multi-line rich text. Keep English first in plain text.
  if(par.closest("option,title")){
    const last=original.replace(core,translate(core));if(node.nodeValue!==last)node.nodeValue=last;localisedNodes.set(node,{original,last});continue;
  }
  if(en===core)continue;
  const pair=document.createElement("span");pair.className="lang-pair";pair.dataset.original=core;updateLanguagePair(pair);
  const leading=original.match(/^\s*/)[0],trailing=original.match(/\s*$/)[0];
  if(leading||trailing){const frag=document.createDocumentFragment();if(leading)frag.append(document.createTextNode(leading));frag.append(pair);if(trailing)frag.append(document.createTextNode(trailing));node.replaceWith(frag)}else node.replaceWith(pair);
 }
 for(const el of root.querySelectorAll("[placeholder],[aria-label],[title]")){
  if(el.id==="language")continue;let known=localisedAttrs.get(el)||{};
  for(const attr of ["placeholder","aria-label","title"]){if(!el.hasAttribute(attr))continue;let val=el.getAttribute(attr),prev=known[attr],original=prev&&val===prev.last?prev.original:val,last=translate(original);if(last!==val)el.setAttribute(attr,last);known[attr]={original,last}}
  localisedAttrs.set(el,known);
 }
 document.documentElement.lang=language==="ms"?"ms":"en";document.body.dataset.language=language;
}
function initLanguage(){
  const select=document.getElementById("language");select.value=language;
  select.addEventListener("change",()=>{
    language=select.value;
    try{localStorage.setItem("qm-ai-lang",language);}catch{}
    render();
    document.getElementById("saved").innerHTML="<i></i> Disimpan pada peranti";localiseUI(document.getElementById("saved"));
  });
}
const glossaryRows = [
["Quality Management System (QMS)","Sistem Pengurusan Kualiti","MSTAR 147.A.130(b)"],
["Aircraft Maintenance Training Organisation (AMTO)","Organisasi Latihan Penyelenggaraan Pesawat","MSTAR 147"],
["Maintenance Training Organisation Exposition (MTOE)","Dokumen penerangan organisasi latihan penyelenggaraan","MSTAR 147.A.140"],
["Training Instruction Manual (TIM)","Manual Arahan Latihan","MSTAR 147.A.130(d)"],
["State Aircraft Maintenance Licence (SAML)","Lesen penyelenggaraan pesawat negara","MSTAR 66"],
["Accountable Manager (AM)","Pengurus Bertanggungjawab","MSTAR 147.A.105(a)"],
["Training Manager (TM)","Pengurus Latihan","MTOE / TIM"],
["Quality Manager (QM)","Pengurus Kualiti","MTOE / TIM"],
["Internal Quality Audit (IQA)","Audit Kualiti Dalaman","MSTAR 147.A.130(b)"],
["Management Review Meeting (MRM)","Mesyuarat Kajian Semula Pengurusan","MSTAR 147.A.130(c)"],
["Instructor","Tenaga pengajar","MSTAR 147.A.105"],
["Knowledge Examiner","Pemeriksa pengetahuan","MSTAR 147.A.105"],
["Practical Assessor","Penilai praktikal","MSTAR 147.A.105"],
["Updating training","Latihan pengemaskinian","MSTAR 147.A.105(h)"],
["Finding","Penemuan audit","MSTAR 147.A.160 / TAAC-G-005"],
["Non-Conformance (NC)","Ketidakpatuhan","TAAC-G-005"],
["Corrective Action Request (CAR)","Permintaan tindakan pembetulan","MTOE / TIM"],
["Corrective Action Plan (CAP)","Pelan Tindakan Pembetulan","TAAC-G-005"],
["Corrective Action","Tindakan pembetulan","TAAC-G-005"],
["Root Cause Analysis (RCA)","Analisis Punca Akar","TAAC-G-005"],
["Preventive Action","Tindakan pencegahan","TAAC-G-005"],
["Objective evidence","Bukti objektif","Audit / CAP"],
["List of Effective Pages","Senarai Halaman Berkuat Kuasa","MTOE / TIM"],
["Type Training","Latihan jenis pesawat","MSTAR 66"],
["On the Job Training (OJT)","Latihan di tempat kerja","MSTAR 66"],
["Occupational Safety and Health (OSH)","Keselamatan dan Kesihatan Pekerjaan","MSTAR 147.A.130(e)"]
];
function glossary(){
 return pagehead("Glosari & Rujukan","Istilah English dikekalkan; padanan BM ialah bantuan pemahaman. / English terminology is retained; Malay equivalents are explanatory.")+
 '<div class="notice"><b>Document control / Kawalan dokumen</b> Rujuk naskhah terkawal yang diluluskan. / Refer to approved controlled copies. This is a working glossary, not a regulatory publication.</div>'+
 '<section class="card glossary-table">'+table(["English (reference terminology)","Bahasa Melayu (padanan)","Reference / Rujukan"],glossaryRows.map(row=>row.map(esc)))+'</section>';
}

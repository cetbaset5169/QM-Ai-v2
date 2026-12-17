"use strict";
// Administrative working task summaries; not verbatim controlled procedures.
// Each row: task in BM, English, source override (optional), evidence prompt (optional).
const dutyText = {
am:`Merangka pelan strategik, objektif dan pembangunan organisasi|Develop strategic plans, objectives and organisational development
Memantau pelaksanaan visi, pelan dan objektif organisasi|Monitor implementation of organisational vision, plans and objectives
Memastikan operasi AMTO mematuhi keperluan DGTA|Ensure AMTO operations comply with DGTA requirements
Memastikan latihan dan peperiksaan memenuhi standard yang diluluskan|Ensure training and examinations meet approved standards
Memastikan sumber manusia, kemudahan, peralatan dan pembiayaan mencukupi|Ensure adequate personnel, facilities, equipment and funding
Mempengerusikan Management Review Meeting (MRM)|Chair the Management Review Meeting (MRM)|TIM 2.4 (AM); TIM 5.1.5(b); MSTAR 147.A.130(c)
Memastikan kesinambungan tanggungjawab TM ketika ketiadaan AM|Ensure continuity of TM responsibility during AM absence
Memantau prestasi dan motivasi pengurusan serta personel|Monitor management and personnel performance and motivation
Menggalakkan pembangunan pengetahuan, teknologi dan profesionalisme|Promote knowledge development, technology and professionalism
Memastikan penilaian prestasi key appointment dijalankan mengikut jadual diluluskan|Ensure performance assessment of key appointments follows the approved schedule
Membina hubungan kerja dengan pihak berkepentingan yang berkaitan|Maintain effective relationships with relevant stakeholders
Memantau kemajuan pelan latihan dan tindakan terhadap varians|Monitor progress of training plans and action on variances
Memastikan operasi mematuhi keperluan berkanun dan peraturan|Ensure operations comply with statutory and regulatory requirements
Meluluskan dan menggalakkan dasar kualiti serta keselamatan latihan|Establish and promote training quality and safety policies|MTOE 2.4.3 (AM); TIM 2.4
Memastikan Quality Management System (QMS) diwujudkan dan disokong|Ensure the Quality Management System (QMS) is established and supported|MTOE 2.4.3 (AM); MSTAR 147.A.130(b)
Memastikan kefahaman terhadap keperluan Technical Airworthiness|Demonstrate understanding of Technical Airworthiness requirements|MTOE 2.4.3 (AM)
Menyemak endorsement CAP bagi finding yang berkaitan|Review CAP endorsement for applicable findings|TAAC-G-005
Menandatangani sijil kursus dalam skop kuasa diluluskan|Sign course certificates within approved authority|TIM 4.12; TIM 5.5.9`,
tm:`Merancang dan melaksanakan program latihan tahunan mengikut skop yang diluluskan|Plan and implement the annual training programme within approved scope
Memastikan kelulusan kurikulum latihan dan memaklumkan perubahan kepada authority|Ensure curriculum approval and notify the authority of changes
Memastikan kemudahan dan training aids mencukupi|Ensure adequate facilities and training aids
Memastikan instructor, examiner dan practical assessor yang layak ditugaskan|Ensure suitably qualified instructors, examiners and practical assessors are assigned
Mempengerusikan MRM apabila tanggungjawab didelegasikan oleh AM|Chair MRM when delegated by AM
Mengenal pasti keperluan Training Support Network (TSN) dan berhubung dengan agensi berkaitan|Identify Training Support Network (TSN) requirements and coordinate with relevant agencies
Memastikan soalan peperiksaan dan kriteria assessment relevan dengan objektif latihan|Ensure examination questions and assessment criteria align with training objectives
Menentukan skop dan tahap setiap program latihan berdasarkan keperluan pelanggan|Determine scope and level of training programmes based on customer requirements
Mengenal pasti training needs dan menyelaras kursus yang diperlukan|Identify training needs and coordinate required courses
Memastikan sistem penyimpanan dan pengurusan rekod berkesan|Ensure an effective records-management system
Mengurus pengeluaran sijil kompetensi kepada calon yang memenuhi syarat|Manage competency certification for candidates meeting requirements
Memastikan training notes dan training material tersedia dan disemak|Ensure training notes and training material are available and reviewed|MTOE 2.4.3 (TM)
Mengemukakan keperluan sumber kursus melalui AM|Submit course resource requirements through AM|MTOE 2.4.3 (TM)
Menyelaras pembangunan, semakan dan pembentangan kurikulum kepada pihak kelulusan|Coordinate curriculum development, review and submission for approval|MTOE 2.4.3 (TM)
Memastikan question bank dikemas kini|Ensure the question bank is maintained and updated|MTOE 2.4.3 (TM); TIM 4.5
Menyelaras aktiviti quality control bagi keberkesanan pengajaran dan pembelajaran|Coordinate quality control activities to evaluate teaching and learning effectiveness|MTOE 2.4.3 (TM)
Memastikan rekod latihan individu dikemas kini dan selamat|Ensure individual training records are current and secure|MTOE 2.4.3 (TM); TIM 5.5
Menilai standard pengajaran dan merancang updating training untuk instructor|Assess teaching standards and arrange updating training for instructors|MTOE 2.4.3 (TM); MSTAR 147.A.105(h)
Menyelaras perancangan On the Job Training (OJT)|Coordinate planning of On the Job Training (OJT)|MTOE 2.4.3 (TM)
Menunjukkan kefahaman terhadap training standards requirements|Demonstrate understanding of training standards requirements|MTOE 2.4.3 (TM)
Memastikan tindakan pembetulan finding oleh Training Department direkod dan disusuli|Ensure Training Department corrective actions are documented and followed up|TIM 5.1.4; TIM 5.4.4
Menganalisis hasil audit dalaman sebagai input MRM|Analyse internal audit results as an MRM input|TIM 5.1.4
Memastikan perancangan dan kawalan peperiksaan dilaksanakan|Oversee examination planning and control|TIM 4.4
Menyemak dan meluluskan bahan peperiksaan mengikut autorisasi|Review and approve examination materials within authorisation|TIM 4.5
Mengesahkan dan endorse keputusan examination dan assessment|Verify and endorse examination and assessment results|TIM 4.11
Memastikan pengeluaran dan autorisasi sijil kursus terkawal|Ensure course certification and authorisation are controlled|TIM 4.12; TIM 5.5.9
Mengurus penilaian dan Certificate of Competency bagi instructor|Manage instructor assessment and Certificate of Competency|TIM 5.6
Mengurus penilaian dan Certificate of Competency bagi examiner|Manage examiner assessment and Certificate of Competency|TIM 5.7
Mengurus kelayakan dan autorisasi Practical Assessor|Manage Practical Assessor qualification and authorisation|TIM 5.8
Menyemak dan mengemas kini prosedur serta kurikulum bersama QM|Review and update procedures and curriculum with QM|TIM 5.4.4`,
qm:`Mewujudkan dan menyelenggara Quality Management System (QMS)|Establish and maintain the Quality Management System (QMS)
Memastikan latihan, knowledge examination dan practical assessment memenuhi standard MSTAR|Monitor training, knowledge examinations and practical assessments against MSTAR standards
Merancang Internal Quality Audit (IQA) mengikut kitaran audit diluluskan|Plan Internal Quality Audit (IQA) within the approved audit cycle
Mewujudkan feedback system bagi audit findings kepada personel dan AM|Establish the audit finding feedback system to personnel and AM
Menyelaras Corrective Action, Root Cause Analysis (RCA) dan Preventive Action|Coordinate Corrective Action, Root Cause Analysis (RCA) and Preventive Action
Menyelaras pelaksanaan Management Review Meeting (MRM)|Coordinate the Management Review Meeting (MRM)
Merancang dan menyelaras Internal Quality Audit serta Training Evaluation Audit|Plan and coordinate Internal Quality Audit and Training Evaluation Audit
Memastikan proses appointment dan assessment bagi instructor, examiner dan assessor diwujudkan|Ensure appointment and assessment processes for instructors, examiners and assessors are established
Memastikan pembangunan dan endorsement kurikulum mengikut peraturan|Ensure curriculum development and endorsement comply with requirements
Menilai kesesuaian organisasi Training Support Network (TSN)|Assess suitability of Training Support Network (TSN) organisations
Memantau kecukupan personel berkelayakan bagi latihan sokongan|Monitor availability of qualified personnel for supported training
Memastikan retention rekod student training, examination dan assessment mengikut dokumen terkawal|Ensure retention of student training, examination and assessment records follows controlled requirements
Memastikan pematuhan dan keberkesanan dasar kualiti latihan|Ensure compliance with and effectiveness of the training quality policy|MTOE 2.4.3 (QM)
Menunjukkan kefahaman terhadap Technical Airworthiness Requirements|Demonstrate understanding of Technical Airworthiness Requirements|MTOE 2.4.3 (QM)
Mengurus semakan, kawalan pindaan dan edaran MTOE serta TIM|Manage review, amendment control and distribution of MTOE and TIM|TIM 2.3 Quality Department; MTOE Part 1
Memastikan semua aspek audit yang terpakai diliputi dalam audit programme|Ensure the audit programme covers all applicable aspects|TIM 5.1.4
Menyediakan dan menyemak IQA checklist|Prepare and review the IQA checklist|TIM 5.1.4
Menyelaras audit tambahan apabila terdapat kebimbangan terhadap standard|Coordinate additional audits when standards concerns arise|TIM 5.1.4
Mencalonkan auditor yang kompeten dan bebas daripada fungsi diaudit|Nominate competent auditors independent of the audited function|TIM 5.1.4
Memastikan laporan audit dan briefing kepada pengurusan berkaitan dilaksanakan|Ensure audit reporting and briefing to relevant management|TIM 5.1.4
Memastikan fail audit, bukti dan tindakan pembetulan dikawal|Ensure audit files, evidence and corrective actions are controlled|TIM 5.1.4; TIM 5.1.6
Memastikan Corrective Action Request (CAR) dikeluarkan bagi discrepancy yang dikenal pasti|Ensure Corrective Action Requests (CAR) are raised for identified discrepancies|TIM 5.1.4; TIM 5.1.6
Merancang dan menyelaras audit peperiksaan|Plan and coordinate examination audits|TIM 5.2.4
Menganalisis audit results dan trend sebagai input Management Review Meeting|Analyse audit results and trends as Management Review Meeting inputs|TIM 5.4.5
Mengesahkan pelaksanaan tindakan pembetulan dan keberkesanannya|Verify implementation and effectiveness of corrective action|TIM 5.4.4
Memantau status tindakan pembetulan untuk management review|Monitor corrective action status for management review|TIM 5.4.4
Menyemak dan mengemas kini prosedur bersama Training Manager|Review and update procedures with the Training Manager|TIM 5.4.4
Menyelaras siasatan pelanggaran integriti examination mengikut prosedur diluluskan|Coordinate investigations into examination integrity breaches under approved procedures|TIM Part 3; TIM 4.9
Mengawal kemas kini rekod kelayakan dan autorisasi personel|Control updates to personnel qualification and authorisation records|TIM 5.5.7; TIM 5.10
Memastikan susulan pembetulan dan CAP terhadap DGTA findings direkodkan|Ensure corrective follow-up and CAP for DGTA findings are recorded|MSTAR 147.A.160; TAAC-G-005
Menyemak bukti closure dan kelulusan pihak berkuasa apabila terpakai|Review closure evidence and authority acceptance where applicable|TAAC-G-005`,
so:`Membangunkan, melaksana dan menyelenggara safety policies dan procedures|Develop, implement and maintain safety policies and procedures
Memastikan pematuhan Occupational Safety and Health (OSH)|Monitor compliance with Occupational Safety and Health (OSH)
Menggalakkan safety culture dan kesedaran keselamatan|Promote safety culture and safety awareness
Menjalankan pemeriksaan keselamatan kemudahan dan peralatan|Conduct safety inspections of facilities and equipment
Menjalankan risk assessment dan mengenal pasti hazard|Conduct risk assessments and identify hazards
Mencadangkan dan memantau tindakan pembetulan bagi hazard|Recommend and monitor corrective action for hazards
Menyelaras emergency drills dan latihan keselamatan|Coordinate emergency drills and safety training exercises
Memantau pematuhan dasar keselamatan semasa aktiviti latihan|Monitor implementation of safety policy during training activities|TIM Part 1; MSTAR 147.A.130(e)`,
ci:`Mengurus pelaksanaan harian course training programme dan personel latihan|Manage day-to-day course training programme delivery and training staff
Memastikan persediaan kursus menepati training standards|Ensure course readiness against training standards
Memastikan instructor mempunyai kelayakan yang sesuai|Ensure instructors hold suitable qualifications
Mereka bentuk dan menambah baik kurikulum untuk keperluan SAML|Design and improve curriculum to meet SAML requirements
Menyemak input instructor dan assessor serta mengemukakan cadangan kepada TM|Review feedback from instructors and assessors and recommend improvements to TM
Menyelaras jadual bilik darjah dan On the Job Training (OJT)|Coordinate classroom and On the Job Training (OJT) schedules
Menyediakan lesson plans instructor untuk kelulusan|Prepare instructor lesson plans for approval
Memastikan Qualification, Training and Experience (QTE) sepadan dengan skop latihan|Ensure Qualification, Training and Experience (QTE) match the training scope
Menyediakan laporan latihan tahunan untuk pihak yang diberi kuasa|Prepare the annual training report for the authorised authority
Memaklumkan dan merekod perubahan Standard Operating Procedure (SOP) kepada instructor|Communicate and record Standard Operating Procedure (SOP) changes to instructors
Memberi sokongan, bimbingan dan latihan berterusan kepada instructor|Provide support, guidance and continuing training to instructors
Menyelaras dokumentasi kursus dan penugasan instructor|Coordinate course documentation and instructor assignments
Menyediakan sokongan pengetahuan dan kemahiran apabila ditugaskan secara sah|Provide knowledge and skills support when duly assigned
Memastikan training notes disenggara dan dikemas kini|Ensure training notes are maintained and updated
Memastikan training media, lesson plans dan instructor guides tersedia|Ensure training media, lesson plans and instructor guides are available
Melaksanakan curriculum effectiveness evaluation|Conduct curriculum effectiveness evaluation
Menganalisis hasil penilaian dan mencadangkan penambahbaikan kurikulum|Analyse evaluation results and recommend curriculum improvements
Memastikan rekod kurikulum terkini dikawal oleh Training Department|Ensure current curriculum records are controlled by the Training Department
Menjalankan fungsi System School Warrant Officer jika ditugaskan|Perform System School Warrant Officer duties when assigned|MTOE 2.4.3 (CI); TIM 2.4 (CI)
Menyemak rekod kehadiran harian pelatih|Verify daily trainee attendance records|TIM 3.5.4`,
ce:`Merancang, menyelaras dan menyelia knowledge examination serta practical assessment|Plan, coordinate and supervise knowledge examinations and practical assessments
Menugaskan examining staff mengikut Qualification, Training and Experience (QTE)|Assign examining staff based on Qualification, Training and Experience (QTE)
Membangunkan dan mengemas kini question bank setiap module dan subject|Develop and update the question bank for each module and subject
Menjalankan semakan berkala question bank mengikut dokumen diluluskan|Review the question bank periodically in accordance with approved documents
Memastikan persediaan bahan peperiksaan mencukupi mengikut jadual|Ensure examination materials are ready for the examination schedule
Memastikan keselamatan dan kerahsiaan question bank|Ensure question bank security and confidentiality
Menyelaras invigilation serta kawalan examination papers mengikut prosedur|Coordinate invigilation and control of examination papers in accordance with procedures
Menyelaras marking, ringkasan markah dan penghantaran keputusan kepada TM|Coordinate marking, score summaries and submission of results to TM
Memastikan keputusan examination dan practical assessment dikemas kini dalam student records|Ensure examination and practical assessment results are updated in student records
Melaksanakan updating training bagi examining staff|Implement updating training for examining staff
Menyelaras practical training dan skill assessment dengan pihak yang diluluskan|Coordinate practical training and skill assessment with authorised parties
Melaksanakan tugas instructor atau assessor hanya apabila diluluskan dan ditugaskan|Perform instructor or assessor functions only when authorised and assigned
Membantu TM mengurus Examination Department documentation|Assist TM in managing Examination Department documentation
Menyiasat discrepancy laporan keputusan peperiksaan dan tindakan remedial apabila diarahkan|Investigate examination result discrepancies and remedial actions when directed
Menyediakan examination papers dan marking templates untuk kelulusan TM|Prepare examination papers and marking templates for TM approval|TIM 4.5
Memastikan moderation dan kelulusan soalan sebelum dimasukkan ke question bank|Ensure question moderation and approval before admission to the question bank|TIM 4.5; TIM 4.8
Memastikan marking and grading dilaksanakan serta direkodkan|Ensure marking and grading are performed and recorded|TIM 4.10
Menyelaras analysis of examination results|Coordinate analysis of examination results|TIM 4.11; TIM 5.3
Memastikan kawalan akses dan penyimpanan examination records|Ensure access control and storage of examination records|TIM 4.11; TIM 5.5.8`,
in:`Menyediakan lesson plan dan menyampaikan pembelajaran mengikut approved curriculum|Prepare lesson plans and deliver instruction in accordance with the approved curriculum
Menyediakan assessment plan yang sesuai dengan hasil pembelajaran|Prepare assessment plans aligned with learning outcomes
Memastikan lesson plan dan assessment plan dikemas kini|Maintain current lesson plans and assessment plans
Membantu penyediaan curriculum materials|Assist in preparing curriculum materials
Menilai dan memberikan gred kepada practical tasks, assignments dan projects dalam skop diluluskan|Evaluate and grade practical tasks, assignments and projects within approved scope
Mengumpul trainee feedback dan mengemukakan komen kursus kepada TM|Collect trainee feedback and submit course comments to TM
Mengesahkan rekod OJT dalam Schedule of Experience (SOE) apabila terpakai|Verify OJT records in the Schedule of Experience (SOE) where applicable
Melaksanakan fungsi examiner atau assessor jika ditugaskan dan layak|Perform examiner or assessor duties if assigned and qualified
Memastikan learning environment kondusif|Maintain a conducive learning environment
Memantau kehadiran dan penghantaran tugasan pelatih|Monitor trainee attendance and assignment submission
Menyelenggara attendance dan course performance dalam student records|Maintain attendance and course performance in student records
Mengekalkan kompetensi serta rekod updating training|Maintain competence and updating training records|MSTAR 147.A.105(h); TIM 2.5; TIM 5.6`,
ex:`Melaksanakan knowledge examination mengikut standard yang diluluskan|Conduct knowledge examinations in accordance with approved standards
Menilai prestasi pelatih selepas practical projects dan OJT apabila diberi autorisasi|Assess trainee performance after practical projects and OJT when authorised
Menyediakan examination papers dan answer templates berdasarkan assessment plan|Prepare examination papers and answer templates based on assessment plans
Melaksanakan invigilation dan kawalan bahan peperiksaan mengikut prosedur|Perform invigilation and control examination materials according to procedures
Melaksanakan marking dan assessment dalam skop autorisasi serta mengemukakan skor kepada TM|Perform marking and assessment within authorised scope and submit scores to TM
Melaksanakan Examination and Assessment Analysis serta menyediakan Analysis Report|Conduct Examination and Assessment Analysis and prepare the Analysis Report
Menyemak discrepancies peperiksaan dan melaksanakan remedial action yang diluluskan|Review examination discrepancies and implement approved remedial action
Menyemak question bank dan practical worksheets mengikut jadual yang disahkan|Review the question bank and practical worksheets against the verified schedule
Menyelenggara examination and assessment documentation|Maintain examination and assessment documentation
Mengekalkan kompetensi serta rekod updating training examiner|Maintain examiner competence and updating training records|MSTAR 147.A.105(h); TIM 5.7`,
pa:`Menilai bukti pemerolehan kemahiran dan pengalaman pelatih|Assess evidence of trainee skill and experience acquisition
Menilai penggunaan peralatan yang sesuai dalam skop practical assessment|Assess appropriate use of equipment within the practical assessment scope
Menilai pematuhan terhadap approved maintenance documentation dan situational awareness|Assess adherence to approved maintenance documentation and situational awareness
Menyediakan atau memilih practical tasks dan assessment criteria yang diluluskan|Prepare or select approved practical tasks and assessment criteria
Melaksanakan practical assessment secara bebas daripada tugas yang dinilai|Conduct practical assessments independently of tasks being assessed
Menilai kefahaman dan penggunaan maintenance documentation yang terpakai|Assess understanding and use of applicable maintenance documentation
Mengesahkan pencapaian kriteria practical inspection dan testing mengikut kriteria yang diluluskan|Verify achievement of practical inspection and testing criteria
Mengesahkan pencapaian kriteria pengendalian komponen dalam assessment diluluskan|Verify achievement of component handling criteria in approved assessments
Memastikan housekeeping dan safety precautions dipatuhi sepanjang assessment|Ensure housekeeping and safety precautions are observed during assessment
Menilai sikap tanggungjawab terhadap flight safety dan airworthiness|Assess responsible attitudes towards flight safety and airworthiness
Melaksanakan OJT assessment dan merekod keputusan yang disahkan|Conduct OJT assessment and record verified results
Mengekalkan kompetensi dan autorisasi Practical Assessor|Maintain competence and authorisation as a Practical Assessor|MSTAR 147.A.105(h); TIM 5.8`,
au:`Memastikan skop, appointment dan audit independence sebelum menjalankan IQA|Confirm scope, appointment and audit independence before conducting IQA|TIM 5.1.4; MSTAR 147.A.130(b)
Menyemak checklist dan rujukan dokumen audit yang diluluskan|Review approved audit checklists and reference documents|TIM 5.1.4
Menjalankan audit mengikut skop dan mengumpul objective evidence|Conduct audit within scope and collect objective evidence|TIM 5.1.4; TIM 5.2.4
Merekod dan mengklasifikasikan finding berdasarkan keperluan yang berkaitan|Record and classify findings against applicable requirements|TIM 5.1.4; MSTAR 147.A.160
Menyediakan audit report dan brief Department Manager atau Section Head berkaitan|Prepare the audit report and brief the relevant Department Manager or Section Head|TIM 5.1.4
Menyediakan Corrective Action Request (CAR) bagi discrepancy yang dikenal pasti|Raise a Corrective Action Request (CAR) for identified discrepancies|TIM 5.1.4; TIM 5.1.6
Menyimpan atau mengemukakan audit evidence dan documentation kepada QM|Retain or submit audit evidence and documentation to QM|TIM 5.1.4; TIM 5.1.6
Mendapatkan bantuan specialist jika diperlukan dengan mengekalkan objectivity|Seek specialist assistance if required while maintaining objectivity|TIM 5.1.4
Melaksanakan follow-up dan verification apabila bebas daripada fungsi diaudit|Conduct follow-up and verification when independent of the audited function|TIM 5.4; MSTAR 147.A.130(b)`,
pw:`Menjalankan tugas System School Warrant Officer mengikut pelantikan yang disahkan|Perform System School Warrant Officer duties according to the verified appointment|TIM 2.4 (Chief Instructor); MTOE 2.4.3 (CI)`
};
const dutyRoleName={am:"Accountable Manager",tm:"Training Manager",qm:"Quality Manager",so:"Safety Officer",ci:"Chief Instructor",ce:"Chief Examiner",in:"Instructor",ex:"Examiner",pa:"Practical Assessor",au:"Auditor",pw:"System School Warrant Officer"};
const dutyCatalog=Object.fromEntries(Object.entries(dutyText).map(([role,txt])=>[role,txt.split("\n").map((line,i)=>{
 const [bm,en,reference]=line.split("|");
 dictionary.set(bm,en);
 return {key:role+"-"+String(i+1).padStart(2,"0"),bm,en,reference:reference||"TIM 2.4 ("+dutyRoleName[role]+"); MTOE 2.4.3",role};
})]));
const roleCatalogKey=id=>id.startsWith("in-")||id.startsWith("i-")?"in":id.startsWith("ex-")?"ex":id.startsWith("pa-")?"pa":id.startsWith("aud-")?"au":id;
function assignedDuties(personId){return dutyCatalog[roleCatalogKey(personId)]||[];}
function dutyTemplateTasks(people){return people.flatMap(p=>assignedDuties(p.id).map(d=>({id:uid(),templateKey:p.id+":"+d.key,title:d.bm,owner:p.id,due:"",priority:"Normal",status:"Belum mula",reference:d.reference,notes:"Cadangan rekod tugas. QM sahkan skop, bukti dan tarikh mengikut dokumen terkawal."})));}
dictionary.set("Cadangan rekod tugas. QM sahkan skop, bukti dan tarikh mengikut dokumen terkawal.","Suggested task record. QM to verify scope, evidence and dates against controlled documents.");
dictionary.set("Lihat semua tugas","View all duties");
dictionary.set("Tugas rujukan TIM & MTOE","Duties referenced to TIM & MTOE");
dictionary.set("Senarai tugas rujukan merangkumi pelantikan dalam TIM 2.4 dan MTOE 2.4.3, termasuk tugas audit, latihan dan peperiksaan. Sahkan skop serta kekerapan mengikut naskhah terkawal.","The reference duty register covers TIM 2.4 and MTOE 2.4.3 appointments, including audit, training and examination duties. Verify scope and frequency against controlled copies.");
dictionary.set("Tugas template tambahan","Additional template duties");
dictionary.set("Tambah tugas template rujukan","Add reference duty templates");
dictionary.set("Tugas rujukan ditambah.","Reference duties added.");
dictionary.set("Tiada tugas rujukan baharu.","No new reference duties.");

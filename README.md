# QM-Ai v3 | Quality Management System (QMS)

A bilingual browser-based AMTO quality management workspace. / Ruang kerja pengurusan kualiti AMTO dalam dua bahasa.

## Use / Penggunaan

1. Open `index.html` in a modern browser, or serve this folder using `python -m http.server 8000`.
2. Choose **BM**, **EN** or **EN + BM** at the top. The default is bilingual: English in black above the Malay translation in green.
3. Enter approved personnel, appointments, evidence and audit/meeting records locally.
4. Export Excel, PDF or full JSON backup (including local attachments) when authorised. Import a trusted JSON backup to restore the workspace.

## GitHub repository / Repositori GitHub

The source is dependency-free static HTML/CSS/JavaScript. Extract the ZIP and upload these files to the root of an authorised repository. No build step or external services are required.

Use a **private repository** (or organisation-approved internal hosting) when appropriate. Before publishing any deployment, obtain the necessary information-security and document-control approvals. A public or private source repository does not make a GitHub Pages deployment access-controlled; do not use a publicly reachable deployment to handle controlled records. This template itself has no authentication, encryption at rest, access-control system, server database or cross-device sync.

## Reference terminology / Istilah rujukan

English technical terminology and clause identifiers are based on the supplied MSTAR 147, MSTAR 66, MTOE, TIM (front matter and Parts 1–6), and TAAC-G-005. The glossary distinguishes English terms from explanatory Malay equivalents. Audit documentation, appointment and training certificates inform the record categories, not actual populated records. Source files, individual evidence, names, service numbers, insignia and internal records are deliberately excluded. Only generic prompts and reference identifiers are included; this is **not** a translation or reproduction of controlled publications.

The initial checklist and duty list are working templates, not approved procedures and not proof of compliance. Confirm English terms, clause details, approval scope, retention periods, audit cycles, deadlines, appointment/authorisation and effective revisions against the organisation's approved controlled copies. Refer to the Quality Manager for validation and release.

## Expanded duty register / Senarai tugas terperinci

The initial task register is built from the administrative duty and responsibility headings of TIM 2.4 and MTOE 2.4.3, with relevant supplementary responsibilities from TIM Parts 1, 3, 4 and 5, MSTAR 147/66 and TAAC-G-005. Each item is a concise Malay/English task summary with a reference, editable owner, due date, status and notes. Similar or duplicated clauses are consolidated where appropriate. It does not reproduce controlled procedure instructions.

- Examiner and Practical Assessor positions can be held by the same individual only when appropriately qualified and authorised; the role slots are separated to make their duties visible. The System School Warrant Officer slot is conditional: the TIM identifies the Chief Instructor as performing that function; confirm local appointment before allocating duties.
- The TIM and MTOE differ on the periodic review of the examiner question bank and practical worksheets. No conflicting review interval has been hard-coded; obtain an approved interpretation before setting deadlines.
- Existing version-1 records can be retained. Select **Tambah tugas template rujukan / Add reference duty templates** in the Task Register to merge the new role templates without deleting existing records. Previously entered task descriptions are retained and additional template tasks are appended.
- Due dates and recurrence are not assumed. Set them after confirming the actual controlled requirements.

## Data / Data

- Personal and audit record metadata entered in the application are stored in the browser's localStorage on the current origin. Uploaded photographs and documents are stored as local IndexedDB Blob records. They are not transmitted by the app. Browser storage is not an approved classified-information system.
- No actual people or certificates are pre-populated. Do not enter controlled or personal data unless the device and deployment are approved for that information.
- The language selector changes interface labels, recognised template phrases and report headings. Free-text entries remain as entered; the app does not automatically translate arbitrary user-written records.
- Full backups include attached files and photographs as plain JSON; treat them as sensitive and keep them outside the repository. PDF/Excel exports contain local records.
- Existing QM-Ai JSON backup schema version 1 remains compatible, but importing a backup replaces local records and attached files after confirmation. Review the data and only import it into an approved environment.

## Structure

- `index.html`: interface
- `style.css`: responsive layout
- `app.js`: working registers, persistence, search, exports and operations
- `duties.js`: expanded role-by-role bilingual reference task catalogue
- `folder.js`: individual personnel record folder, local file storage, passport photo import, print and attachment backup
- `i18n.js`: bilingual terminology dictionary and glossary
- `manifest.webmanifest`: application metadata
- `.gitignore`: excludes common exports, backup files and raw documents
- `tests/smoke.cjs`: Node-based checks for view generation, forms, translations and report data

Run `node tests/smoke.cjs` in the repository root. This test uses a mocked DOM; full visual/browser acceptance testing is required before release.

**Status / Status:** Draft working template; subject to QM validation. Not an official controlled document.

## Version 3: individual Personnel Record Folder

Open **Personnel & Auditors → Open Personnel Record Folder**, or select **Personnel Record Folder** in the navigation. The folder consists of 10 logical sections:

1. Cover Page — 35 × 50 mm passport photograph layout, appointment details, Initial Assessment Date, Last Assessment Date, Next Due Date and record reference.
2. Terms of Reference (TOR) — referenced duties for the selected role, additional notes, acknowledgement/approval dates and signed TOR attachment.
3. Personnel Record & QTE — date of birth, personnel number, experience, qualifications, scope of activity, assignment dates and supporting records.
4. Qualification Certificates.
5. Appointment Letter / Memo.
6. Certificate of Competency / Authorisation.
7. Assessment / Approval Forms.
8. Training History & Subsequent Training, including competency training record.
9. Audit Record (where applicable).
10. Other Supporting Documents.

The arrangement is a working folder template inspired by supplied record categories in TIM 5.6–5.10, TIM 2.4–2.7, MTOE 2.4.3 and MSTAR 147.A.110/AMC. It is not an officially approved cover page or controlled form; use authentic approved documents as attachments. Next Due is entered manually, and appears in the calendar; no approval or deadline is inferred.

**Do not commit the private photo pack, backup JSON, actual personnel names, service numbers or supporting documents to GitHub.** The application provides a local import function for a separate photo pack so photos can be selected by role without transmitting them to GitHub. Actual personnel records should use an approved environment; the local browser database is not encrypted or authenticated by this application.

For each document, choose the applicable page and add one or more PDF, JPG, PNG, WEBP, Word or Excel files (20 MB per file, 5 MB per passport photo; also subject to available browser storage). Use Print page or Print folder for an A4 portrait record layout; printed documents are indexed rather than embedded, and lengthy TOR may flow onto multiple physical sheets. Office/PDF files are downloadable separately. Only the web UI and browser print layouts use coloured bilingual styling; spreadsheet/direct PDF exports use plain text with English first. In select menus, browser limitations mean the bilingual text is shown on one line.

### Updating an existing v2 site

1. Export a v2 JSON backup first. Keep it private and local.
2. Replace the source files with the v3 package at the **same URL/origin**. The localStorage key was intentionally preserved, so existing saved records are retained when using the same browser.
3. Refresh the site. Open a personnel folder and enter verified dates; upload local files only if authorised.
4. For the separate photo pack, use the **Import photo pack** button within Personnel Record Folder. It replaces only the ten matching roles' photographs, not personnel metadata, duties, dates or documents.
5. Use Full JSON Backup for subsequent updates. It includes photo and document bytes, unlike the v2 backup.

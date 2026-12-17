# QM-Ai | Quality Management System (QMS)

A bilingual browser-based AMTO quality management workspace. / Ruang kerja pengurusan kualiti AMTO dalam dua bahasa.

## Use / Penggunaan

1. Open `index.html` in a modern browser, or serve this folder using `python -m http.server 8000`.
2. Choose **BM**, **EN** or **BM + EN** at the top. The default is bilingual.
3. Enter approved personnel, appointments, evidence and audit/meeting records locally.
4. Export Excel, PDF or JSON backup when authorised. Import a trusted JSON backup to restore the workspace.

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

- Personal and audit records entered in the application are stored in the browser's localStorage on the current origin. They are not transmitted by the app. Browser storage is not an approved classified-information system.
- No actual people or certificates are pre-populated. Do not enter controlled or personal data unless the device and deployment are approved for that information.
- The language selector changes interface labels, recognised template phrases and report headings. Free-text entries remain as entered; the app does not automatically translate arbitrary user-written records.
- Backups are plain JSON; treat them as sensitive and keep them outside the repository. PDF/Excel exports contain local records.
- Existing QM-Ai JSON backup schema version 1 remains compatible, but import replaces local records. Review the data and only import it into an approved environment.

## Structure

- `index.html`: interface
- `style.css`: responsive layout
- `app.js`: working registers, persistence, search, exports and operations
- `duties.js`: expanded role-by-role bilingual reference task catalogue
- `i18n.js`: bilingual terminology dictionary and glossary
- `manifest.webmanifest`: application metadata
- `.gitignore`: excludes common exports, backup files and raw documents
- `tests/smoke.cjs`: Node-based checks for view generation, forms, translations and report data

Run `node tests/smoke.cjs` in the repository root. This test uses a mocked DOM; full visual/browser acceptance testing is required before release.

**Status / Status:** Draft working template; subject to QM validation. Not an official controlled document.

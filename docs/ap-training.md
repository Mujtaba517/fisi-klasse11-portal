# Private AP practice

The #ap-training route imports personal `lernova-ap-v1` JSON packages. No exam pages, Drive inventory, source identifiers, solutions or learner responses are committed to this public repository. All imported data stays in IndexedDB on the current origin and browser profile, scoped by the signed-in account identifier. This is browser storage, not encrypted account storage: people who can access the same browser profile can inspect it.

Packages contain id, title, phase (AP1/AP2/Alt), year, subject, minutes, examSafe, notes and pages. Each page has a unique id, kind (question/solution/reference), title, source, page number, text, OCR flag and an inline base64 JPEG. Validation rejects external images and SVG/HTML payloads. Limit: 160 MB per package, 300 pages, 100000 text characters per page. `examSafe: false` disables time mode for annotated originals with visible solutions.

Learning mode reveals the entire subject solution only on demand. Time mode uses a persisted absolute deadline, continues across reloads, hides solutions until completion and archives responses when expired. It is self-study, not a secure/proctored examination. Open answers use self-assessment rather than automatic scoring. Pages may contain multiple subquestions. Original images remain authoritative when OCR is wrong.

The learner can import multiple packages, filter by phase/year/subject, mark pages for repetition, review prior attempts and export/restore response backups. Backups exclude source packages; keep package files separately. Private browser storage can be evicted; no cloud sync is implied. AP deletion removes only this learner scope. Shared-device users should remove imported data afterwards.

Validation: `node scripts/check-ap.cjs`, existing learning and IHK checks. Browser QA exercised private pack import, answer editing, bookmarks, reload persistence, timer continuity, original-page zoom and expiry.

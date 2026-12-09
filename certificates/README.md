# Quiz → automatic certificates (Google Forms + Apps Script)

**Drive folder:** "Lucknow AI Workshop 2026 · Certificates". It holds the two Slides templates; the script adds the forms, the log sheet and the PDFs there.

## Setup (10 minutes, once)
1. Open script.google.com → **New project** → delete the sample code → paste `Code.gs` → **Save**.
2. In the function menu pick **setup** → **Run** → **Review permissions** → choose your account → **Allow**. ("Google hasn't verified this app" is normal for your own script: Advanced → Go to project.)
3. **Execution log** shows three links: Teacher quiz, Student quiz, Responses & certificate log.
4. Run **testCertificate** once: two sample PDFs appear in `Samples/`. Check the look.
5. Submit each quiz once yourself with a pass score. The teacher certificate should arrive by e-mail within a minute or two.

## On the day
- **Teachers:** show the teacher-quiz QR at the end of the session (slide "Post-quiz & feedback"). Score ≥ 3/5 → certificate PDF e-mailed + saved in `Teachers/`.
- **Students:** they have no phones, so use the computer lab or let them do it at home. Score ≥ 3/5 → PDF saved in `Students/<School>/`. No student e-mail is collected; share the folder with the school coordinator to print or distribute.

## Notes
- Edit the design in the Slides templates. Keep the `{{NAME}}`, `{{SCHOOL}}`, `{{CLASS}}`, `{{SCORE}}`, `{{CERT_ID}}`, `{{DATE}}` placeholders. Add a scanned signature or the school's logo as an image if you want.
- Pass mark, school lists and classes are in `CONFIG` at the top of the script.
- E-mail limit on a personal Gmail account is about 100 recipients a day: fine for two teacher sessions on different days.
- Certificate IDs: `MITWPU-LKO-T-2026-0001` (teachers), `…-S-…` (students). Every certificate is logged with a link.

## Signature & seal
- The templates use a **temporary generated signature** (`assets/img/cert/signature-temp-2.png`) and an **MIT-WPU School Outreach seal** (`assets/img/cert/mitwpu-seal-outreach-2026.png`).
- To use your real signature: open each Slides template → right-click the signature → **Replace image** → upload a PNG with a transparent background. The automation picks it up automatically.
- Please confirm with MIT-WPU that a digital seal is acceptable on outreach certificates, or swap in the official one the same way.

## Locking after the workshop
- `CONFIG.CLOSE_AT` sets when each quiz closes (India time). Defaults: teachers 12 Dec 2026, 23:59; students 15 Dec 2026, 23:59.
- After pasting the updated `Code.gs`, run **scheduleLocks** once. It schedules the automatic close and logs the times.
- At closing time the form stops accepting responses and shows a closed message. The script also refuses to issue anything after that moment.
- One certificate per person: teachers by e-mail, students by name + school + class. Repeats are logged as "Duplicate".
- Emergency stop: run **lockAllNow**. To reopen: change `CLOSE_AT`, run **unlockAll**, then **scheduleLocks**.

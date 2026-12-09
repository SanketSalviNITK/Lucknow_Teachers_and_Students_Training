/**
 * Lucknow AI Workshop 2026 · Quiz → automatic certificates
 * MIT World Peace University, Pune · Resource Person: Dr. Sanket Salvi
 *
 * ONE-TIME SETUP
 *   1. Go to script.google.com → New project → paste this whole file → Save.
 *   2. Choose the function `setup` in the toolbar → Run → allow the permissions.
 *   3. Open View → Logs (or Execution log): it prints the two quiz links and the results sheet.
 *   4. Make a test submission on each form; check the certificate arrives.
 *
 * WHAT IT DOES
 *   Teachers: quiz → score ≥ PASS → certificate PDF e-mailed to the teacher + saved in Drive.
 *   Students: quiz → score ≥ PASS → certificate PDF saved in Drive, in a folder per school
 *             (no e-mail is collected from students; the school prints or shares the PDFs).
 *   Every certificate is logged in the "Certificate log" sheet with a unique ID.
 */

const CONFIG = {
  FOLDER_ID: '1ZA52Rfg3yHrVkYDfkEfKVLEd3QHhIacn',                         // "Lucknow AI Workshop 2026 · Certificates"
  TEACHER_TEMPLATE_ID: '1ipZoT90D8CS9Aidg8rQwEW7XtnhNohpFupzEER7OIyc',     // TEMPLATE · Teacher Certificate (TTP)
  STUDENT_TEMPLATE_ID: '1PDnaGvh6WFdkh__aai-EJEgX5TqqmW2Qalpp8Gnvhsg',     // TEMPLATE · Student Certificate
  PASS_MARK: 3,                       // out of 5
  TEACHER_SCHOOLS: ['Greenberry World School', 'Greenland Public School', 'Other'],
  STUDENT_SCHOOLS: ['Army Public School, SP Marg', 'Army Public School, LBS Marg', 'Greenberry World School', 'Other'],
  CLASSES: ['XI', 'XII'],
  SENDER_NAME: 'Dr. Vishwanath Karad MIT-WPU · Dr. Sanket Salvi',
  REPLY_TO: '',                       // optional reply-to e-mail address
  TIMEZONE: 'Asia/Kolkata',
  // Certificate window (India time). After these moments the quiz stops accepting responses
  // and no certificate is issued, even if a response slips through. Change, save, then run scheduleLocks().
  CLOSE_AT: {
    teacher: '2026-12-12T23:59:00+05:30',
    student: '2026-12-15T23:59:00+05:30',
  },
  CLOSED_MESSAGE: 'The certificate quiz for the MIT-WPU Lucknow workshop has closed. For help, contact Dr. Sanket Salvi, MIT World Peace University, Pune.',
};

// ---------------- quiz content (same as the printed pre/post quiz) ----------------
const TEACHER_QUIZ = [
  ['In the R-T-C-F prompt formula, what does "C" stand for?', ['Check', 'Content', 'Context', 'Criteria'], 2],
  ['An AI detector says a student\'s essay is "90% AI-written". What is the right first step?', ['Give zero marks', 'Treat the score as proof and report it', 'Talk to the student and look at their drafts and process', 'Ignore it, because AI use is always allowed'], 2],
  ['Which of these is safe to paste into an AI tool?', ['A class list with marks', 'A student\'s photo', 'A paragraph from an NCERT chapter you want simplified', 'Parents\' phone numbers'], 2],
  ['Under India\'s DPDP Act 2023 and DPDP Rules 2025, a "child" is anyone below the age of:', ['14', '16', '18', '21'], 2],
  ['Which tool is designed to answer only from documents you upload, such as an NCERT chapter PDF?', ['Canva', 'NotebookLM', 'Gamma', 'Google Forms'], 1],
];
const STUDENT_QUIZ = [
  ['How does an AI chatbot produce its answers?', ['It looks up the answer in one big book', 'It predicts likely next words from patterns in its training data', 'It thinks and understands like a human', 'It copies the first Google result'], 1],
  ['The WEF Future of Jobs Report 2025 expects that by 2030, worldwide:', ['More jobs will be lost than created', 'More jobs will be created than lost', 'The number of jobs will not change', 'Almost all jobs will be done by AI'], 1],
  ['Which students can build an AI-integrated career?', ['Only PCM students', 'Only students who learn coding', 'Students from any stream: science, commerce or humanities', 'Only students who go abroad'], 2],
  ['An AI tool gives you a confident statistic for your project. What should you do?', ['Use it exactly as written', 'Check it against a reliable source before using it', 'Ask a friend if it sounds right', 'Use it and do not mention AI'], 1],
  ['Which is the best way to use AI for studying?', ['"Do my homework on photosynthesis."', '"photosynthesis?"', '"I am a Class XI student. Explain photosynthesis in 5 simple steps, then ask me 3 questions to check I understood."', 'Copy a friend\'s AI answer'], 2],
];

// ---------------- setup: builds both forms, the log sheet and the triggers ----------------
function setup() {
  const folder = DriveApp.getFolderById(CONFIG.FOLDER_ID);
  const ss = SpreadsheetApp.create('Lucknow AI Workshop 2026 · Quiz responses & certificate log');
  DriveApp.getFileById(ss.getId()).moveTo(folder);
  const log = ss.getSheets()[0].setName('Certificate log');
  log.appendRow(['Timestamp', 'Type', 'Certificate ID', 'Name', 'School', 'Class', 'Score', 'Status', 'PDF link', 'E-mailed to']);
  log.setFrozenRows(1);

  const tf = buildForm_('Teacher Quiz · Empowering Teachers with AI Tools (MIT-WPU, Lucknow 2026)',
    'Score 3 or more out of 5 to receive your Certificate of Achievement by e-mail. Your name appears on the certificate exactly as you type it.',
    TEACHER_QUIZ, 'teacher');
  const sf = buildForm_('AI Careers Quiz · Class XI–XII (MIT-WPU, Lucknow 2026)',
    'Score 3 or more out of 5 to earn your certificate. Your school will give it to you. We only ask for your name (as it should appear on the certificate), class and school.',
    STUDENT_QUIZ, 'student');
  [tf, sf].forEach(f => { f.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId()); DriveApp.getFileById(f.getId()).moveTo(folder); });

  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('onTeacherSubmit').forForm(tf).onFormSubmit().create();
  ScriptApp.newTrigger('onStudentSubmit').forForm(sf).onFormSubmit().create();

  const p = PropertiesService.getScriptProperties();
  p.setProperties({ LOG_ID: ss.getId(), TEACHER_FORM: tf.getId(), STUDENT_FORM: sf.getId() });
  Logger.log('Teacher quiz (share this): ' + tf.getPublishedUrl());
  Logger.log('Student quiz (share this): ' + sf.getPublishedUrl());
  Logger.log('Responses & certificate log: ' + ss.getUrl());
}

function buildForm_(title, desc, quiz, type) {
  const f = FormApp.create(title).setDescription(desc).setIsQuiz(true)
    .setAllowResponseEdits(false).setLimitOneResponsePerUser(false).setProgressBar(false)
    .setConfirmationMessage(type === 'teacher'
      ? 'Thank you! If you scored 3 or more, your certificate will arrive by e-mail within a few minutes (check Spam too).'
      : 'Thank you! If you scored 3 or more, your certificate will be shared through your school.');
  if (type === 'teacher') {
    try { f.setEmailCollectionType(FormApp.EmailCollectionType.RESPONDER_INPUT); } catch (e) { f.setCollectEmail(true); }
  }
  f.addTextItem().setTitle('Full name (as it should appear on the certificate)').setRequired(true);
  f.addListItem().setTitle('School').setChoiceValues(type === 'teacher' ? CONFIG.TEACHER_SCHOOLS : CONFIG.STUDENT_SCHOOLS).setRequired(true);
  f.addTextItem().setTitle('If "Other", school name').setRequired(false);
  if (type === 'student') {
    f.addListItem().setTitle('Class').setChoiceValues(CONFIG.CLASSES).setRequired(true);
    f.addCheckboxItem().setTitle('Consent').setChoiceValues(['I understand my name, class and school are used only to make my certificate.']).setRequired(true);
  }
  f.addPageBreakItem().setTitle('Quiz · 5 questions');
  quiz.forEach(([q, opts, ans]) => {
    const it = f.addMultipleChoiceItem();
    it.setTitle(q).setChoices(opts.map((o, i) => it.createChoice(o, i === ans))).setPoints(1).setRequired(true);
  });
  return f;
}

// ---------------- triggers ----------------
function onTeacherSubmit(e) { handle_(e, 'teacher'); }
function onStudentSubmit(e) { handle_(e, 'student'); }

function handle_(e, type) {
  const r = e.response, a = {};
  r.getItemResponses().forEach(ir => a[ir.getItem().getTitle()] = ir.getResponse());
  const score = r.getGradableItemResponses().reduce((s, g) => s + (g.getScore() || 0), 0);
  const name = tidyName_(a['Full name (as it should appear on the certificate)'] || '');
  let school = a['School'] || '';
  if (school === 'Other' && a['If "Other", school name']) school = String(a['If "Other", school name']).trim();
  const cls = a['Class'] || '';
  const email = type === 'teacher' ? r.getRespondentEmail() : '';
  const log = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('LOG_ID')).getSheetByName('Certificate log');
  const now = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'yyyy-MM-dd HH:mm');

  if (new Date() > new Date(CONFIG.CLOSE_AT[type])) {          // window over: record, issue nothing
    log.appendRow([now, type, '', name, school, cls, score + '/5', 'Closed: after ' + CONFIG.CLOSE_AT[type], '', '']);
    return;
  }
  const key = type === 'teacher' ? String(email).toLowerCase() : [name, school, cls].join('|').toLowerCase();
  const issued = log.getDataRange().getValues().some(row => row[1] === type && row[7] === 'Issued' &&
    (type === 'teacher' ? String(row[9]).toLowerCase() === key : [row[3], row[4], row[5]].join('|').toLowerCase() === key));
  if (issued) {                                                 // one certificate per person
    log.appendRow([now, type, '', name, school, cls, score + '/5', 'Duplicate: already issued', '', email]);
    return;
  }
  if (score < CONFIG.PASS_MARK) {
    log.appendRow([now, type, '', name, school, cls, score + '/5', 'Below pass mark', '', '']);
    if (email) MailApp.sendEmail({ to: email, name: CONFIG.SENDER_NAME, subject: 'Your AI quiz result: ' + score + '/5',
      htmlBody: 'Dear ' + name + ',<br><br>Thank you for taking the quiz. You scored <b>' + score + '/5</b>. The certificate needs 3 or more. You are welcome to review the prompt library and try again: <a href="' + FormApp.openById(PropertiesService.getScriptProperties().getProperty('TEACHER_FORM')).getPublishedUrl() + '">quiz link</a>.<br><br>Regards,<br>Dr. Sanket Salvi, MIT-WPU' });
    return;
  }
  const id = nextId_(type);
  const pdf = makePdf_(type, { NAME: name, SCHOOL: school, CLASS: cls, SCORE: score + '/5', CERT_ID: id,
    DATE: Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'd MMMM yyyy') });
  const folder = subfolder_(type === 'teacher' ? 'Teachers' : 'Students', type === 'student' ? school : null);
  const file = folder.createFile(pdf);
  if (email) {
    MailApp.sendEmail({ to: email, name: CONFIG.SENDER_NAME, replyTo: CONFIG.REPLY_TO || undefined,
      subject: 'Your Certificate · Empowering Teachers with AI Tools (MIT-WPU)',
      htmlBody: 'Dear ' + name + ',<br><br>Congratulations! You scored <b>' + score + '/5</b>. Your Certificate of Achievement is attached (ID ' + id + ').<br><br>' +
        'Your prompt library and checklist: <a href="https://sanketsalvinitk.github.io/Lucknow_Teachers_and_Students_Training/teachers.html">teachers page</a>.<br><br>Warm regards,<br>Dr. Sanket Salvi<br>Dr. Vishwanath Karad MIT World Peace University, Pune',
      attachments: [pdf] });
  }
  log.appendRow([now, type, id, name, school, cls, score + '/5', 'Issued', file.getUrl(), email]);
}

// ---------------- helpers ----------------
function makePdf_(type, data) {
  const tpl = DriveApp.getFileById(type === 'teacher' ? CONFIG.TEACHER_TEMPLATE_ID : CONFIG.STUDENT_TEMPLATE_ID);
  const copy = tpl.makeCopy('tmp ' + data.CERT_ID, DriveApp.getFolderById(CONFIG.FOLDER_ID));
  const deck = SlidesApp.openById(copy.getId());
  const slide = deck.getSlides()[0];
  slide.getShapes().forEach(s => {       // shrink long names so they stay on one line
    if (s.getText && s.getText().asString().indexOf('{{NAME}}') >= 0 && data.NAME.length > 26)
      s.getText().getTextStyle().setFontSize(data.NAME.length > 36 ? 30 : 36);
  });
  Object.keys(data).forEach(k => deck.replaceAllText('{{' + k + '}}', data[k] || ''));
  deck.saveAndClose();
  const pdf = copy.getAs(MimeType.PDF).setName(data.CERT_ID + ' · ' + data.NAME + '.pdf');
  copy.setTrashed(true);                   // remove the temporary Slides copy (the PDF is kept)
  return pdf;
}

function nextId_(type) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  const p = PropertiesService.getScriptProperties(), key = 'N_' + type;
  const n = Number(p.getProperty(key) || 0) + 1; p.setProperty(key, String(n)); lock.releaseLock();
  return 'MITWPU-LKO-' + (type === 'teacher' ? 'T' : 'S') + '-2026-' + ('0000' + n).slice(-4);
}

function subfolder_(name, inner) {
  const root = DriveApp.getFolderById(CONFIG.FOLDER_ID);
  const get = (parent, n) => { const it = parent.getFoldersByName(n); return it.hasNext() ? it.next() : parent.createFolder(n); };
  const f = get(root, name);
  return inner ? get(f, inner) : f;
}

function tidyName_(s) {
  return String(s).trim().replace(/\s+/g, ' ').toLowerCase().replace(/(^|[\s.'-])\S/g, c => c.toUpperCase()).slice(0, 48);
}

// ---------------- lock the platform after the workshop ----------------
// Run once after pasting this version (and again whenever you change CLOSE_AT).
function scheduleLocks() {
  ScriptApp.getProjectTriggers().filter(t => ['lockTeacher', 'lockStudent'].includes(t.getHandlerFunction())).forEach(t => ScriptApp.deleteTrigger(t));
  ['teacher', 'student'].forEach(type => {
    const at = new Date(CONFIG.CLOSE_AT[type]);
    if (at > new Date()) ScriptApp.newTrigger(type === 'teacher' ? 'lockTeacher' : 'lockStudent').timeBased().at(at).create();
    else lock_(type);
    Logger.log(type + ' quiz closes at ' + Utilities.formatDate(at, CONFIG.TIMEZONE, 'd MMM yyyy, HH:mm') + ' IST');
  });
}
function lockTeacher() { lock_('teacher'); }
function lockStudent() { lock_('student'); }
function lockAllNow() { lock_('teacher'); lock_('student'); }       // emergency stop
function unlockAll() {                                               // reopen both (also update CLOSE_AT, or new responses are refused)
  ['teacher', 'student'].forEach(t => form_(t).setAcceptingResponses(true));
}
function lock_(type) {
  form_(type).setAcceptingResponses(false).setCustomClosedFormMessage(CONFIG.CLOSED_MESSAGE);
  Logger.log(type + ' quiz locked');
}
function form_(type) {
  return FormApp.openById(PropertiesService.getScriptProperties().getProperty(type === 'teacher' ? 'TEACHER_FORM' : 'STUDENT_FORM'));
}

// ---------------- optional: re-send or re-make a certificate by hand ----------------
function testCertificate() {   // makes one sample of each certificate in the folder, without any form
  ['teacher', 'student'].forEach(t => subfolder_('Samples').createFile(makePdf_(t, { NAME: 'Anjali Srivastava', SCHOOL: 'Greenberry World School', CLASS: 'XI', SCORE: '5/5', CERT_ID: 'SAMPLE-' + t.toUpperCase(), DATE: '10 December 2026' })));
}

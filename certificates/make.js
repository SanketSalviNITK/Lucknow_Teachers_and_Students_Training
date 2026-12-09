const pptxgen = require('pptxgenjs');
const fs = require('fs');
const LOGO = 'image/png;base64,' + fs.readFileSync('/tmp/cert/logo_q.png').toString('base64');
const M = '7A1F2B', G = 'B8922E', INK = '2B2B2B', GREY = '5D6470', CREAM = 'FFFDF7';
const W = 11.69, H = 8.27;

function cert(file, o) {
  const pres = new pptxgen();
  pres.defineLayout({ name: 'A4L', width: W, height: H }); pres.layout = 'A4L';
  pres.title = o.title;
  const s = pres.addSlide(); s.background = { color: CREAM };
  // watermark diagonal pattern: soft maroon band top/bottom
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: W, h: 0.22, fill: { color: M }, line: { type: 'none' } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: H - 0.22, w: W, h: 0.22, fill: { color: M }, line: { type: 'none' } });
  // borders
  s.addShape(pres.shapes.RECTANGLE, { x: 0.38, y: 0.42, w: W - 0.76, h: H - 0.84, fill: { type: 'none' }, line: { color: M, width: 4 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.52, y: 0.56, w: W - 1.04, h: H - 1.12, fill: { type: 'none' }, line: { color: G, width: 1.25 } });
  // corner diamonds
  for (const [cx, cy] of [[0.52, 0.56], [W - 0.52, 0.56], [0.52, H - 0.56], [W - 0.52, H - 0.56]])
    s.addShape(pres.shapes.RECTANGLE, { x: cx - 0.14, y: cy - 0.14, w: 0.28, h: 0.28, rotate: 45, fill: { color: G }, line: { color: CREAM, width: 1.5 } });
  // logo
  const lw = 3.4, lh = lw * 199 / 700;
  s.addImage({ data: LOGO, x: (W - lw) / 2, y: 0.78, w: lw, h: lh, altText: 'MIT World Peace University logo' });
  // kicker + title
  s.addText(o.kicker, { x: 0.8, y: 1.86, w: W - 1.6, h: 0.32, align: 'center', fontFace: 'Montserrat', fontSize: 11, bold: true, color: G, charSpacing: 4, isTextBox: true, margin: 0 });
  s.addText(o.heading, { x: 0.8, y: 2.18, w: W - 1.6, h: 0.62, align: 'center', fontFace: 'Playfair Display', fontSize: 34, bold: true, color: M, charSpacing: 2, isTextBox: true, margin: 0 });
  s.addText('This is to certify that', { x: 0.8, y: 2.9, w: W - 1.6, h: 0.36, align: 'center', fontFace: 'Lato', fontSize: 14, italic: true, color: GREY, isTextBox: true, margin: 0 });
  s.addText('{{NAME}}', { x: 1.0, y: 3.24, w: W - 2.0, h: 0.78, align: 'center', valign: 'middle', fontFace: 'Great Vibes', fontSize: 44, color: M, isTextBox: true, margin: 0, objectName: 'NAME' });
  s.addShape(pres.shapes.LINE, { x: 2.9, y: 4.04, w: W - 5.8, h: 0, line: { color: G, width: 1.5 } });
  s.addText(o.body, { x: 1.2, y: 4.14, w: W - 2.4, h: 1.42, align: 'center', valign: 'top', fontFace: 'Lato', fontSize: 13.5, color: INK, isTextBox: true, margin: 0, paraSpaceAfter: 4 });
  // seal
  const sx = W / 2 - 0.62, sy = 5.62;
  s.addShape(pres.shapes.OVAL, { x: sx, y: sy, w: 1.24, h: 1.24, fill: { color: G }, line: { color: 'D9B65A', width: 3 } });
  s.addShape(pres.shapes.OVAL, { x: sx + 0.12, y: sy + 0.12, w: 1.0, h: 1.0, fill: { color: M }, line: { color: CREAM, width: 1.5 } });
  s.addText(o.seal, { x: sx + 0.12, y: sy + 0.12, w: 1.0, h: 1.0, align: 'center', valign: 'middle', fontFace: 'Montserrat', fontSize: 8, bold: true, color: 'FFFFFF', isTextBox: true, margin: 0, lineSpacingMultiple: 0.95 });
  // signatures
  const sig = (x, name, role) => {
    s.addShape(pres.shapes.LINE, { x, y: 6.48, w: 2.9, h: 0, line: { color: INK, width: 0.75 } });
    s.addText([{ text: name, options: { bold: true, breakLine: true } }, { text: role, options: { color: GREY, fontSize: 10 } }], { x, y: 6.52, w: 2.9, h: 0.55, align: 'center', fontFace: 'Lato', fontSize: 12, color: INK, isTextBox: true, margin: 0 });
  };
  sig(1.25, 'Dr. Sanket Salvi', 'Resource Person, MIT-WPU, Pune');
  sig(W - 1.25 - 2.9, o.sig2, o.sig2role);
  // footer
  s.addText('Certificate ID: {{CERT_ID}}', { x: 0.8, y: 7.3, w: 4, h: 0.26, fontFace: 'Lato', fontSize: 9, color: GREY, isTextBox: true, margin: 0 });
  s.addText('Lucknow · {{DATE}}', { x: W - 4.8, y: 7.3, w: 4, h: 0.26, align: 'right', fontFace: 'Lato', fontSize: 9, color: GREY, isTextBox: true, margin: 0 });
  return pres.writeFile({ fileName: file });
}

(async () => {
  await cert('/tmp/cert/Teacher_Certificate_Template.pptx', {
    title: 'TTP Certificate Template', kicker: 'MIT WORLD PEACE UNIVERSITY · TEACHER TRAINING PROGRAMME', heading: 'Certificate of Achievement',
    body: [
      { text: 'of {{SCHOOL}}, Lucknow, has successfully completed the hands-on Teacher Training Programme', options: { breakLine: true } },
      { text: 'Empowering Teachers with AI Tools for Their Uses in School', options: { bold: true, color: M, fontSize: 17, breakLine: true } },
      { text: 'conducted by MIT World Peace University, Pune, and qualified the post-session assessment with a score of {{SCORE}}.' },
    ],
    seal: 'AI-READY\nEDUCATOR\n2026', sig2: 'Authorised Signatory', sig2role: 'MIT World Peace University, Pune',
  });
  await cert('/tmp/cert/Student_Certificate_Template.pptx', {
    title: 'Student Certificate Template', kicker: 'MIT WORLD PEACE UNIVERSITY · SCHOOL OUTREACH', heading: 'Certificate of Achievement',
    body: [
      { text: 'of Class {{CLASS}}, {{SCHOOL}}, Lucknow, took part in the session', options: { breakLine: true } },
      { text: 'AI-Integrated Emerging Careers & Future Jobs', options: { bold: true, color: M, fontSize: 17, breakLine: true } },
      { text: 'conducted by MIT World Peace University, Pune, and completed the AI Careers Quiz with a score of {{SCORE}}.' },
    ],
    seal: 'AI\nCAREERS\nEXPLORER', sig2: 'Principal', sig2role: '{{SCHOOL}}',
  });
  console.log('done');
})();

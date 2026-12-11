// Build an editable .pptx from the measured HTML deck (src/pptx/extract.py output).
// Usage: node src/pptx/build.js measured.json out.pptx "Title" [--video path.mp4] [--hide-opt]
const pptxgen = require('pptxgenjs');
const JSZip = require('jszip');
const fs = require('fs'), path = require('path');
const [, , src, out, title, ...rest] = process.argv;
const VIDEO = rest.includes('--video') ? rest[rest.indexOf('--video') + 1] : null;
const HIDE_OPT = rest.includes('--hide-opt');
const D = JSON.parse(fs.readFileSync(src, 'utf8'));
const PX = 96;                       // 1280 px stage = 13.333 in (LAYOUT_WIDE)
const inch = v => +(v / PX).toFixed(4);
const DARK = path.join(__dirname, 'dark_bg.png');
const FONT = 'Segoe UI', MONO = 'Consolas';

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.title = title; pres.author = 'Dr. Sanket Salvi'; pres.company = 'Dr. Vishwanath Karad MIT World Peace University, Pune';
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

const secName = id => (D.sections.find(s => s.id === id) || {}).name || id;
let lastSec = null;
D.slides.forEach((S, si) => {
  const sec = secName(S.sec);
  if (sec !== lastSec) { pres.addSection({ title: sec }); lastSec = sec; }
  const sl = pres.addSlide({ sectionTitle: sec });
  sl.background = S.dark ? { path: DARK } : { color: 'FFFFFF' };
  if (S.video) {
    sl.background = { color: '000000' };
    if (VIDEO) sl.addMedia({ type: 'video', path: VIDEO, x: 0, y: 0, w: 13.333, h: 7.5 });
  }
  let n = 0;
  for (const it of S.items) {
    const x = inch(it.x), y = inch(it.y), w = Math.max(0.05, inch(it.w)), h = Math.max(0.05, inch(it.h));
    const op = it.op == null ? 1 : it.op;
    const name = `${it.t}-${si + 1}-${++n}`;
    if (it.t === 'box') {
      const fill = it.fill ? { color: it.fill.hex, transparency: Math.round((1 - it.fill.a * op) * 100) } : { type: 'none' };
      const line = it.line ? { color: it.line.hex, width: Math.max(0.5, +(it.line.w).toFixed(2)), dashType: it.dash ? 'dash' : 'solid', transparency: Math.round((1 - it.line.a * op) * 100) } : { type: 'none' };
      const shape = it.round ? pres.shapes.OVAL : (it.radius > 2 ? pres.shapes.ROUNDED_RECTANGLE : pres.shapes.RECTANGLE);
      const o = { x, y, w, h, fill, line, rotate: it.rot || 0, objectName: name };
      if (shape === pres.shapes.ROUNDED_RECTANGLE) o.rectRadius = +Math.min(0.5, it.radius / Math.min(it.w, it.h)).toFixed(3);
      sl.addShape(shape, o);
    } else if (it.t === 'diamond') {
      sl.addShape(pres.shapes.RECTANGLE, { x, y, w, h, rotate: 45, fill: { color: 'C8102E' }, line: { type: 'none' }, rectRadius: 0, objectName: name });
    } else if (it.t === 'img') {
      if (!it.src || !it.src.startsWith('data:')) continue;
      sl.addImage({ data: it.src.replace(/^data:/, ''), x, y, w, h, transparency: Math.round((1 - op) * 100), altText: it.logo ? 'MIT World Peace University logo' : (it.alt === 'drawing' ? 'Escalation curve' : 'QR code'), objectName: name });
    } else if (it.t === 'text') {
      const runs = it.runs.map((r, k) => {
        let t = it.upper ? r.text.toUpperCase() : r.text;
        const o = { fontFace: r.mono ? MONO : FONT, fontSize: +r.size.toFixed(1), bold: !!r.bold, italic: !!r.italic, color: r.color || '22262D' };
        if (it.letter) o.charSpacing = +(it.letter * 0.75).toFixed(1);
        if (op < 0.98) o.transparency = Math.round((1 - op) * 100);
        if (r.hl && !['ffffff', 'fbf8f5', 'f6eeef', 'f5eeef'].includes(r.hl) && r.size < 20) o.highlight = r.hl.toUpperCase();
        return { text: t, options: o };
      });
      // explicit line breaks inside runs -> breakLine runs
      const flat = [];
      runs.forEach(r => { const parts = r.text.split('\n'); parts.forEach((p, i) => flat.push({ text: p, options: Object.assign({}, r.options, i < parts.length - 1 ? { breakLine: true } : {}) })); });
      const slack = it.pre ? 1.06 : (it.w > 300 ? 1.07 : 1.05), w2 = w * slack;
      const x2 = it.align === 'center' ? x - (w2 - w) / 2 : it.align === 'right' ? x - (w2 - w) : x;
      sl.addText(flat, { x: x2, y, w: w2, h: Math.max(h, 0.2), margin: 0, align: it.align, valign: it.valign || 'top', isTextBox: true,
        lineSpacingMultiple: Math.min(1.5, Math.max(0.9, +(it.lh * 0.92).toFixed(2))), rotate: it.rot || 0, fit: 'none', wrap: true, objectName: name });
    }
  }
  const notes = (S.notes || '').replace(/<[^>]+>/g, '');
  sl.addNotes((S.opt ? '[90-min only] ' : '') + notes);
});

(async () => {
  await pres.writeFile({ fileName: out });
  // post-process: fade transitions on every slide; hide 90-only slides if asked
  const zip = await JSZip.loadAsync(fs.readFileSync(out));
  const files = Object.keys(zip.files).filter(f => /^ppt\/slides\/slide\d+\.xml$/.test(f)).sort((a, b) => +a.match(/\d+/)[0] - +b.match(/\d+/)[0]);
  for (const f of files) {
    const i = +f.match(/slide(\d+)\.xml/)[1] - 1;
    let x = await zip.file(f).async('string');
    if (!x.includes('<p:transition')) x = x.replace('</p:clrMapOvr>', '</p:clrMapOvr><p:transition spd="med"><p:fade/></p:transition>');
    if (HIDE_OPT && D.slides[i] && D.slides[i].opt) x = x.replace('<p:sld ', '<p:sld show="0" ');
    zip.file(f, x);
  }
  // drop folder entries (cloud services choke on them)
  const clean = new JSZip();
  for (const k of Object.keys(zip.files)) if (!zip.files[k].dir) clean.file(k, await zip.file(k).async('nodebuffer'), { createFolders: false });
  fs.writeFileSync(out, await clean.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  console.log('wrote', out);
})();

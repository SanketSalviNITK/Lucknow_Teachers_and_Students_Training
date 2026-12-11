"""Measure every slide of an HTML deck (all builds shown) and dump boxes, text runs and images as JSON.
Usage: python3 src/pptx/extract.py decks/talkA_students.html out.json"""
import asyncio, json, sys
from playwright.async_api import async_playwright

JS = r"""
async (i) => {
  const el = document.querySelectorAll('.slide')[i];
  const stage = document.getElementById('stage').getBoundingClientRect();
  const k = 1280 / stage.width;                       // css px of the 1280x720 stage
  const R = r => ({ x: (r.left - stage.left) * k, y: (r.top - stage.top) * k, w: r.width * k, h: r.height * k });
  const out = { dark: el.classList.contains('dark'), video: !!el.querySelector('video'), items: [] };
  const vis = n => { let e = n; while (e && e !== el) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; e = e.parentElement; } return true; };
  const rgb = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(x => parseFloat(x)); if (p.length === 4 && p[3] < 0.05) return null; return { hex: p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join(''), a: p.length === 4 ? p[3] : 1 }; };
  const opac = n => { let o = 1, e = n; while (e && e !== el.parentElement) { o *= +getComputedStyle(e).opacity; e = e.parentElement; } return o; };
  const rot = s => { const m = s.transform.match(/matrix\(([^)]+)\)/); if (!m) return 0; const [a, b] = m[1].split(',').map(parseFloat); return Math.round(Math.atan2(b, a) * 180 / Math.PI); };
  const BLOCK = new Set(['DIV', 'P', 'LI', 'UL', 'OL', 'H1', 'H2', 'H3', 'SECTION', 'TABLE', 'IMG', 'VIDEO', 'CANVAS', 'SVG', 'BUTTON']);
  const walk = n => {
    if (n.nodeType !== 1 || !vis(n)) return;
    const s = getComputedStyle(n), r = n.getBoundingClientRect();
    if (n.classList.contains('logo')) { out.items.push({ t: 'img', src: n.src, ...R(r), logo: true }); return; }
    if (n.tagName === 'IMG') { out.items.push({ t: 'img', src: n.src, ...R(r), op: opac(n) }); return; }
    if (n.tagName === 'VIDEO') return;
    const bg = rgb(s.backgroundColor), bgi = s.backgroundImage.includes('gradient') ? (s.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(rgb).filter(Boolean) : [];
    const bw = parseFloat(s.borderTopWidth) || 0, bc = bw ? rgb(s.borderTopColor) : null;
    if ((bg || bgi.length || bc) && r.width > 2 && r.height > 2 && !n.classList.contains('slide'))
      out.items.push({ t: 'box', ...R(r), fill: bg || bgi[0] || null, line: bc ? { ...bc, w: bw * 0.75 * k } : null, dash: s.borderTopStyle === 'dashed',
        op: opac(n), radius: (s.borderTopLeftRadius.endsWith('%') ? Math.min(r.width, r.height) / 2 : Math.min(parseFloat(s.borderTopLeftRadius) || 0, r.height / 2)) * k, round: s.borderTopLeftRadius.endsWith('%') ? parseFloat(s.borderTopLeftRadius) >= 50 : (parseFloat(s.borderTopLeftRadius) || 0) >= Math.min(r.width, r.height) / 2 - 1 && Math.abs(r.width - r.height) < 3, rot: rot(s) });
    if (s.content && s.content !== 'none' && n.classList.contains('tw')) {}
    const isBlock = c => c.nodeType === 1 && (BLOCK.has(c.tagName) || ['block', 'flex', 'grid', 'list-item', 'inline-block'].includes(getComputedStyle(c).display) || getComputedStyle(c).position === 'absolute');
    const kids = [...n.childNodes];
    const blockKid = kids.some(c => isBlock(c) && c.textContent.trim());
    const PRE = s.whiteSpace.startsWith('pre');
    const runsOf = (nodes, base) => {
      const runs = [];
      const take = (c, inh) => {
        if (c.nodeType === 3) { const t = PRE ? c.textContent : c.textContent.replace(/\s+/g, ' '); if (t) runs.push({ text: t, ...inh }); return; }
        if (c.nodeType !== 1 || !vis(c)) return;
        if (c.tagName === 'BR') { runs.push({ text: '\n', ...inh }); return; }
        const cs = getComputedStyle(c);
        const st = { bold: +cs.fontWeight >= 600, italic: cs.fontStyle === 'italic', color: rgb(cs.color)?.hex, size: parseFloat(cs.fontSize) * 0.75 * k, mono: /Consolas|Courier|mono/i.test(cs.fontFamily), hl: rgb(cs.backgroundColor)?.hex || inh.hl };
        c.childNodes.forEach(x => take(x, st));
      };
      nodes.forEach(x => take(x, base));
      if (n.classList.contains('tw')) { runs.length = 0; runs.push({ text: n.textContent, ...base }); }
      while (runs.length && !runs[0].text.trim()) runs.shift();
      while (runs.length && !runs[runs.length - 1].text.trim()) runs.pop();
      if (runs.length && !(n.classList.contains('tw') || s.whiteSpace.startsWith('pre'))) { runs[0].text = runs[0].text.replace(/^\s+/, ''); runs[runs.length - 1].text = runs[runs.length - 1].text.replace(/\s+$/, ''); }
      return runs;
    };
    const base = { bold: +s.fontWeight >= 600, italic: s.fontStyle === 'italic', color: rgb(s.color)?.hex, size: parseFloat(s.fontSize) * 0.75 * k, mono: /Consolas|Courier|mono/i.test(s.fontFamily) };
    const common = { align: s.textAlign === 'center' ? 'center' : s.textAlign === 'right' ? 'right' : 'left', lh: (parseFloat(s.lineHeight) / parseFloat(s.fontSize)) || 1.25, pre: s.whiteSpace.startsWith('pre'), rot: rot(s), letter: parseFloat(s.letterSpacing) || 0, upper: s.textTransform === 'uppercase' };
    if (!blockKid && n.textContent.trim()) {
      const pl = parseFloat(s.paddingLeft) * k, pr = parseFloat(s.paddingRight) * k, pt = parseFloat(s.paddingTop) * k, pb = parseFloat(s.paddingBottom) * k;
      const rr = R(r), runs = runsOf([...n.childNodes], base);
      if (runs.length) out.items.push({ t: 'text', x: rr.x + pl, y: rr.y + pt, w: rr.w - pl - pr, h: rr.h - pt - pb, runs, ...common,
        op: opac(n), ...(s.display === 'flex' && s.justifyContent === 'center' ? { align: 'center' } : {}), valign: (s.display === 'flex' && s.alignItems === 'center') ? 'middle' : 'top', bullet: n.tagName === 'LI' && !!n.closest('ul.pts') });
      return;
    }
    let group = [];
    const flush = () => {
      if (group.some(g => g.textContent.trim())) {
        const rg = document.createRange(); rg.setStartBefore(group[0]); rg.setEndAfter(group[group.length - 1]);
        const rects = [...rg.getClientRects()].filter(q => q.width > 0);
        if (rects.length) {
          const L = Math.min(...rects.map(q => q.left)), T = Math.min(...rects.map(q => q.top)), Rt = Math.max(...rects.map(q => q.right)), B = Math.max(...rects.map(q => q.bottom));
          const pr = parseFloat(s.paddingRight) * k, cr = n.getBoundingClientRect();
          const rr = R({ left: L, top: T, width: Math.max(Rt, (cr.right - pr / k)) - L, height: B - T });
          const runs = runsOf(group, base);
          if (runs.length) out.items.push({ t: 'text', ...rr, runs, ...common, op: opac(n), valign: 'top', bullet: false });
        }
      }
      group = [];
    };
    kids.forEach(c => { if (isBlock(c)) { flush(); walk(c); } else group.push(c); });
    flush();
  };
  [...el.children].forEach(walk);
  // pseudo-element bullets of ul.pts are boxes we draw ourselves
  el.querySelectorAll('ul.pts li').forEach(li => { if (!vis(li)) return; const r = li.getBoundingClientRect(); out.items.push({ t: 'diamond', ...R({ left: r.left + 6 / k, top: r.top + 12 / k, width: 18 / k, height: 18 / k }) }); });
  el.querySelectorAll('.chk .bx').forEach(bx => { if (!vis(bx)) return; const r = R(bx.getBoundingClientRect()); out.items.push({ t: 'text', x: r.x, y: r.y - 4, w: r.w, h: r.h, runs: [{ text: '✔', bold: true, color: '1f7a4a', size: 26 }], align: 'center', valign: 'middle', lh: 1, rot: 0, letter: 0, upper: false, op: 1 }); });
  return out;
}
"""

async def main(src, dst):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 1280, 'height': 764}, reduced_motion='reduce')
        pg = await ctx.new_page()
        await pg.goto('file://' + src + '?reset=1'); await pg.evaluate('localStorage.clear()')
        n = await pg.evaluate('DECK.slides.length')
        meta = await pg.evaluate('DECK.slides.map(s => ({title: s.title, notes: s.notes || "", opt: !!s.opt, sec: s.sec}))')
        secs = await pg.evaluate('DECK.sections')
        slides = []
        for i in range(n):
            await pg.evaluate(f"localStorage.setItem('deck.'+DECK.id+'.cur',{min(i+1, n-1)}); localStorage.setItem('deck.'+DECK.id+'.short','false')")
            await pg.reload(); await pg.wait_for_timeout(150)
            if i < n - 1: await pg.keyboard.press('ArrowLeft')
            else:
                for _ in range(20): await pg.keyboard.press('ArrowRight')
            await pg.wait_for_timeout(1700 if await pg.evaluate("!!document.querySelector('.slide.on [data-count]')") else 250)
            # static fill-ins for interactive pieces
            await pg.evaluate("""() => { const el = document.querySelector('.slide.on');
              el.querySelectorAll('.tw').forEach(t => { clearInterval(t._t); t.textContent = t.dataset.text; t.style.height = 'auto'; t.style.fontSize = '17px'; t.style.lineHeight = '1.3'; });
              el.querySelectorAll('.fillb[data-w]').forEach(f => f.style.width = f.dataset.w + '%');
              el.querySelectorAll('[data-count]').forEach(c => c.textContent = (c.dataset.pre||'') + c.dataset.count + (c.dataset.post||''));
              const chips = el.querySelectorAll('#cmChips .chip'); if (chips.length) { ['tech','space'].forEach(id => el.querySelector('.chip[data-id="'+id+'"]').click()); }
              el.querySelectorAll('.cm .c, [style*="animation"]').forEach(c => c.style.animation = 'none');
              el.querySelectorAll('.fl.in .fi').forEach(f => { f.style.transition = 'none'; f.style.transform = 'none'; const fr = f.querySelector('.fr'), bk = f.querySelector('.bkf'); bk.insertAdjacentHTML('afterbegin', '<div style="font-size:19px;color:#f3d9dd;margin-bottom:6px">' + fr.innerText.replace(/\\n+/g, ' · ') + '</div>'); fr.style.display = 'none'; bk.style.transform = 'none'; });
            }""")
            await pg.wait_for_timeout(200)
            idx = await pg.evaluate("+document.querySelector('.slide.on').dataset.i")
            assert idx == i, (idx, i)
            d = await pg.evaluate(JS, i)
            # drawn SVG graphics (e.g. the escalation curve) -> transparent PNG images at the same place
            import base64
            for sv in await pg.query_selector_all('.slide.on svg'):
                if not await sv.is_visible(): continue
                png = await sv.screenshot(omit_background=True)
                box = await pg.evaluate('''(e) => { const st = document.getElementById('stage').getBoundingClientRect(), r = e.getBoundingClientRect(), k = 1280 / st.width; return { x: (r.left - st.left) * k, y: (r.top - st.top) * k, w: r.width * k, h: r.height * k }; }''', sv)
                d['items'].insert(0 if False else len(d['items']), {'t': 'img', 'src': 'data:image/png;base64,' + base64.b64encode(png).decode(), **box, 'op': 1, 'alt': 'drawing'})
            d.update(meta[i]); slides.append(d)
        json.dump({'slides': slides, 'sections': secs}, open(dst, 'w'))
        print(dst, len(slides), 'slides')
        await b.close()

asyncio.run(main(sys.argv[1], sys.argv[2]))

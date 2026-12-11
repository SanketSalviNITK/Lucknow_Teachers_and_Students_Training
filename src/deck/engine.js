/* Offline deck engine. Keys: →/Space/PgDn next · ←/PgUp back · F fullscreen · S speaker notes ·
   B or . blackout · M 60/90-min path · T timer · W spin wheel · 1–4 add a team point (Shift = remove) ·
   G hide/show bottom bar · E edit school name · H help · Home first slide. */
(function () {
  const C = window.CONFIG, DECK = window.DECK;
  DECK.hooks = Object.assign({
    reveal: (b, el) => el.classList.add('rev'),
    fill: b => { const f = b.querySelector('.fillb'); if (f) f.style.width = f.dataset.w + '%'; },
    winA: (b, el) => { const p = el.querySelectorAll('.pbox')[0]; p && p.classList.add('win'); },
    winB: (b, el) => { const p = el.querySelectorAll('.pbox')[1]; p && p.classList.add('win'); },
    draw: (b, el) => { const c = el.querySelector('.curve'); if (c) c.classList.add('go'); },
    line: (b, el) => { const i = el.querySelector('.line i'); if (i) i.style.width = '100%'; },
    type: b => { const t = b.dataset.text || '', sp = +(b.dataset.speed || 9); clearInterval(b._t); let k = 0; b.innerHTML = '<span class="cur"></span>';
      b._t = setInterval(() => { k = Math.min(t.length, k + sp); b.innerHTML = esc(t.slice(0, k)) + (k < t.length ? '<span class="cur"></span>' : ''); b.scrollTop = b.scrollHeight; if (k >= t.length) clearInterval(b._t); }, 30); },
  }, DECK.hooks || {});
  const LS = k => 'deck.' + DECK.id + '.' + k;
  const store = { get(k, d) { try { const v = localStorage.getItem(LS(k)); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
                  set(k, v) { try { localStorage.setItem(LS(k), JSON.stringify(v)); } catch (e) {} } };
  const qs = new URLSearchParams(location.search);
  let school = qs.get('school') || store.get('school', C.SCHOOL);
  let short = qs.get('mode') === '60' ? true : qs.get('mode') === '90' ? false : store.get('short', false);
  let teams = store.get('teams', C.TEAMS.map(n => ({ n, s: 0 })));
  if (teams.length !== C.TEAMS.length) teams = C.TEAMS.map(n => ({ n, s: 0 }));
  const COLORS = ['#c8102e', '#1f5fae', '#1f7a4a', '#d98a00'];
  const stage = document.getElementById('stage');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // ---- build slides ----
  const els = DECK.slides.map((s, i) => {
    const d = document.createElement('section');
    d.className = 'slide ' + (s.cls || '');
    d.innerHTML = (typeof s.html === 'function' ? s.html() : s.html) + (s.nologo ? '' : `<img class="logo" src="${C.LOGO}" alt="MIT World Peace University">`) + (s.src ? `<div class="src">${s.src}</div>` : '');
    d.dataset.i = i; stage.append(d); return d;
  });
  const vis = () => DECK.slides.map((s, i) => i).filter(i => !(short && DECK.slides[i].opt));
  let cur = Math.min(store.get('cur', 0), DECK.slides.length - 1), step = 0, startAt = store.get('startAt', 0);
  if (short && DECK.slides[cur].opt) cur = vis()[0];

  function builds(el) { return Array.from(el.querySelectorAll('.b')); }
  function renderSchool() { document.querySelectorAll('[data-school]').forEach(n => n.textContent = school); }
  function show(i, dir) {
    els.forEach(e => e.classList.remove('on', 'back')); document.querySelectorAll('video').forEach(v => { try { v.pause(); } catch (e) {} });
    cur = i; step = 0; const el = els[i];
    builds(el).forEach(b => b.classList.remove('in'));
    el.classList.remove('rev'); el.querySelectorAll('.rev,.win').forEach(r => r.classList.remove('rev', 'win')); el.querySelectorAll('.fillb, .line i').forEach(f => f.style.width = 0); el.querySelectorAll('.curve').forEach(c => c.classList.remove('go')); el.querySelectorAll('.tw').forEach(t => { clearInterval(t._t); t.innerHTML = ''; });
    el.classList.add('on'); if (dir < 0) el.classList.add('back');
    const s = DECK.slides[i];
    if (s.onShow) s.onShow(el, api);
    if (dir < 0) { builds(el).forEach(b => { b.classList.add('in'); if (b.dataset.onin && DECK.hooks[b.dataset.onin]) DECK.hooks[b.dataset.onin](b, el); }); step = builds(el).length; }
    counters(el); renderSchool(); store.set('cur', cur); hud(); notes();
  }
  function counters(el) {
    el.querySelectorAll('[data-count]').forEach(n => {
      const to = parseFloat(n.dataset.count), t0 = performance.now(), dur = 1400, pre = n.dataset.pre || '', post = n.dataset.post || '';
      const f = now => { const k = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3))); n.textContent = pre + v + post; if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  }
  function next() {
    if (!startAt) { startAt = Date.now(); store.set('startAt', startAt); }
    const bl = builds(els[cur]);
    if (step < bl.length) { const b = bl[step++]; b.classList.add('in'); if (b.dataset.onin && DECK.hooks[b.dataset.onin]) DECK.hooks[b.dataset.onin](b, els[cur]); notes(); return; }
    const v = vis(), k = v.indexOf(cur); if (k < v.length - 1) show(v[k + 1], 1);
  }
  function prev() { const v = vis(), k = v.indexOf(cur); if (k > 0) show(v[k - 1], -1); }

  // ---- HUD ----
  const bar = document.getElementById('bar'), hudEl = document.getElementById('hud'), secEl = document.getElementById('sec');
  function secOf(i) { return DECK.slides[i].sec; }
  function hud() {
    const v = vis(), k = v.indexOf(cur);
    bar.style.width = ((k + 1) / v.length * 100) + '%';
    const sid = secOf(cur), sec = DECK.sections.find(x => x.id === sid) || {};
    const tgt = short ? sec.t60 : sec.t90;
    const el = startAt ? Math.floor((Date.now() - startAt) / 60000) : 0;
    let plan = 0; for (const x of DECK.sections) { plan += (short ? x.t60 : x.t90) || 0; if (x.id === sid) break; }
    hudEl.querySelector('.sec').textContent = sec.name || '';
    hudEl.querySelector('.tgt').textContent = `target ${tgt} min · section ends at ${plan} min`;
    hudEl.querySelector('.clock').textContent = startAt ? `elapsed ${el} min` : 'clock starts on first click';
    hudEl.querySelector('.num').textContent = `${k + 1} / ${v.length}`;
    hudEl.querySelector('.mode').textContent = short ? (DECK.shortLabel || '60-min path') : (DECK.longLabel || '90-min path');
    secEl.innerHTML = DECK.sections.filter(x => (short ? x.t60 : x.t90)).map(x => {
      const idx = DECK.sections.indexOf(x), ci = DECK.sections.findIndex(y => y.id === sid);
      return `<div class="${idx < ci ? 'done' : idx === ci ? 'cur' : ''}" style="flex:${short ? x.t60 : x.t90}"></div>`;
    }).join('');
  }
  setInterval(hud, 20000);
  function teamsUI() {
    const t = document.getElementById('teams'); t.innerHTML = '';
    teams.forEach((x, i) => {
      const b = document.createElement('button'); b.className = 'team'; b.style.background = COLORS[i % 4];
      b.innerHTML = `${esc(x.n)}<span>${x.s}</span>`; b.title = 'Click: +1 · Right-click: −1 · Double-click: rename';
      b.onclick = () => point(i, 1); b.oncontextmenu = e => { e.preventDefault(); point(i, -1); };
      b.ondblclick = () => { const n = prompt('Team name', x.n); if (n) { x.n = n; store.set('teams', teams); teamsUI(); } };
      t.append(b);
    });
  }
  function point(i, d) { if (!teams[i]) return; teams[i].s = Math.max(0, teams[i].s + d); store.set('teams', teams); teamsUI(); const b = document.querySelectorAll('.team')[i]; b && b.classList.add('pop'); }
  hudEl.querySelector('.mode').onclick = () => toggleShort();
  function toggleShort() { short = !short; store.set('short', short); if (short && DECK.slides[cur].opt) { const v = vis(); show(v.find(i => i > cur) ?? v[v.length - 1], 1); } else hud(); notes(); }

  // ---- notes window ----
  let nw = null;
  function openNotes() {
    nw = window.open('', 'deck_notes_' + DECK.id, 'width=760,height=620');
    if (!nw) { alert('Allow pop-ups for this file to see speaker notes.'); return; }
    nw.document.open();
    nw.document.write(`<!DOCTYPE html><html><head><title>Speaker notes</title><style>body{font-family:Segoe UI,Arial,sans-serif;margin:0;padding:18px 22px;background:#15171b;color:#e8e8e8;font-size:20px;line-height:1.45}h1{font-size:24px;color:#f2b705;margin:0 0 4px}.meta{color:#9aa0a8;font-size:15px;margin-bottom:12px}.nx{margin-top:16px;padding-top:10px;border-top:1px solid #333;color:#9aa0a8;font-size:16px}b{color:#ffcf5c}.opt{background:#5a2a00;color:#ffcf5c;border-radius:6px;padding:1px 8px;font-size:14px;margin-left:8px}#n p{margin:0 0 10px}</style></head><body><h1 id="t"></h1><div class="meta" id="m"></div><div id="n"></div><div class="nx" id="x"></div></body></html>`);
    nw.document.close(); notes();
  }
  function notes() {
    if (!nw || nw.closed) return;
    const s = DECK.slides[cur], v = vis(), k = v.indexOf(cur), nx = DECK.slides[v[k + 1]];
    const d = nw.document, sec = DECK.sections.find(x => x.id === s.sec) || {};
    d.getElementById('t').innerHTML = `${k + 1}/${v.length} · ${esc(s.title || '')}${s.opt ? '<span class="opt">90-min only</span>' : ''}`;
    const bl = builds(els[cur]);
    d.getElementById('m').textContent = `${sec.name || ''} · ${short ? '60' : '90'}-min path · ${s.time || ''} · builds: ${step}/${bl.length} · elapsed ${startAt ? Math.floor((Date.now() - startAt) / 60000) : 0} min`;
    d.getElementById('n').innerHTML = (s.notes || '').split('\n').map(p => `<p>${p}</p>`).join('');
    d.getElementById('x').innerHTML = nx ? `Next: <b>${esc(nx.title || '')}</b>` : 'Last slide';
  }

  // ---- timer ----
  const tov = document.getElementById('timer'), tface = document.getElementById('tface'); let tid = null, tleft = 0;
  function timer(min) {
    tov.classList.add('on'); clearInterval(tid); tleft = Math.round((min || 2) * 60); tface.classList.remove('end'); draw();
    tid = setInterval(() => { tleft--; draw(); if (tleft <= 0) { clearInterval(tid); tface.classList.add('end'); beep(); } }, 1000);
  }
  function draw() { tface.textContent = Math.floor(Math.max(0, tleft) / 60) + ':' + String(Math.max(0, tleft) % 60).padStart(2, '0'); }
  function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.2, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .3); o.start(a.currentTime + t); o.stop(a.currentTime + t + .3); }); } catch (e) {} }
  tov.querySelectorAll('[data-m]').forEach(b => b.onclick = () => timer(parseFloat(b.dataset.m)));
  tov.querySelector('.x').onclick = () => { clearInterval(tid); tov.classList.remove('on'); };

  // ---- wheel ----
  const wov = document.getElementById('wov'), cv = document.getElementById('wheel'), cx = cv.getContext('2d'), wres = document.getElementById('wres');
  let labels = teams.map(t => t.n), ang = 0, spinning = false;
  function wdraw() {
    const n = labels.length, R = 230; cx.clearRect(0, 0, 500, 500);
    labels.forEach((l, i) => {
      const a0 = ang + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n;
      cx.beginPath(); cx.moveTo(250, 250); cx.arc(250, 250, R, a0, a1); cx.closePath();
      cx.fillStyle = n <= 4 ? COLORS[i % 4] : (i % 2 ? '#7a1f2b' : '#c8102e'); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.stroke();
      cx.save(); cx.translate(250, 250); cx.rotate(a0 + Math.PI / n); cx.fillStyle = '#fff'; cx.font = 'bold ' + (n > 12 ? 16 : 24) + 'px Segoe UI, Arial'; cx.textAlign = 'right'; cx.fillText(String(l).slice(0, 16), R - 16, 8); cx.restore();
    });
    cx.beginPath(); cx.arc(250, 250, 34, 0, 7); cx.fillStyle = '#fff'; cx.fill();
    cx.beginPath(); cx.moveTo(250 + R - 6, 250); cx.lineTo(250 + R + 22, 236); cx.lineTo(250 + R + 22, 264); cx.fillStyle = '#22262d'; cx.fill();
  }
  function spin() {
    if (spinning) return; spinning = true; wres.textContent = '';
    const total = 6 * Math.PI + Math.random() * 2 * Math.PI, t0 = performance.now(), dur = 4200, a0 = ang;
    const f = now => { const k = Math.min(1, (now - t0) / dur); ang = a0 + total * (1 - Math.pow(1 - k, 3)); wdraw();
      if (k < 1) requestAnimationFrame(f); else { spinning = false; const n = labels.length, a = ((2 * Math.PI - (ang % (2 * Math.PI))) % (2 * Math.PI)); wres.textContent = '🎉 ' + labels[Math.floor(a / (2 * Math.PI / n)) % n]; } };
    requestAnimationFrame(f);
  }
  wov.querySelector('.spin').onclick = spin;
  wov.querySelector('.tm').onclick = () => { labels = teams.map(t => t.n); wdraw(); };
  wov.querySelector('.nums').onclick = () => { const n = parseInt(prompt('How many numbers? (e.g. roll numbers or rows)', '30'), 10); if (n > 1) { labels = Array.from({ length: Math.min(n, 60) }, (_, i) => i + 1); wdraw(); } };
  wov.querySelector('.x').onclick = () => wov.classList.remove('on');
  function wheel() { labels = teams.map(t => t.n); wdraw(); wres.textContent = ''; wov.classList.add('on'); }

  // ---- fit ----
  function fit() { const hide = document.body.classList.contains('hidehud'); const k = Math.min(innerWidth / 1280, (innerHeight - (hide ? 0 : 44)) / 720); stage.style.top = hide ? '50%' : 'calc(50% - 22px)'; stage.style.transform = `scale(${k}) translate(-50%, -50%)`; }
  addEventListener('resize', fit);

  // ---- keys ----
  const black = document.getElementById('black'), help = document.getElementById('help');
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (wov.classList.contains('on') && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); spin(); return; }
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); if (black.style.display === 'block') { black.style.display = 'none'; return; } next(); }
    else if (['ArrowLeft', 'PageUp', 'ArrowUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
    else if (k === 's' || k === 'S') openNotes();
    else if (k === 'b' || k === 'B' || k === '.') black.style.display = black.style.display === 'block' ? 'none' : 'block';
    else if (k === 'm' || k === 'M') toggleShort();
    else if (k === 't' || k === 'T') tov.classList.contains('on') ? (clearInterval(tid), tov.classList.remove('on')) : timer(DECK.slides[cur].timer || 2);
    else if (k === 'w' || k === 'W') wov.classList.contains('on') ? wov.classList.remove('on') : wheel();
    else if (k === 'g' || k === 'G') { document.body.classList.toggle('hidehud'); fit(); }
    else if (k === 'h' || k === 'H' || k === '?') help.classList.toggle('on');
    else if (k === 'e' || k === 'E') { const n = prompt('School / venue name', school); if (n) { school = n; store.set('school', n); renderSchool(); } }
    else if (k === 'Home') show(vis()[0], -1);
    else if (k === 'p' || k === 'P') { const v = els[cur].querySelector('video'); if (v) v.paused ? v.play() : v.pause(); }
    else if (k === 'Escape') { tov.classList.remove('on'); wov.classList.remove('on'); help.classList.remove('on'); black.style.display = 'none'; }
    else if (/^[1-4]$/.test(k)) point(+k - 1, 1);
    else if (['!', '@', '#', '$'].includes(k)) point(['!', '@', '#', '$'].indexOf(k), -1);
  });
  document.addEventListener('click', e => { if (e.target.closest('[data-reveal]')) { const r = e.target.closest('[data-reveal]'); r.classList.add('rev'); } });
  const api = { teams: () => teams, point, timer, esc, school: () => school };
  window.DeckAPI = api;
  teamsUI(); fit(); show(cur, 1);
  if (qs.get('reset') === '1') { teams.forEach(t => t.s = 0); store.set('teams', teams); store.set('startAt', 0); startAt = 0; teamsUI(); }
})();

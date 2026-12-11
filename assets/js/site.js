/* Shared helpers: header, optional registration (unlocks prompt libraries), copy buttons.
   Registration is stored only on this device (localStorage).
   To also collect registrations centrally, set REGISTER_URL to a Google Apps Script web-app URL
   that accepts a text/plain JSON POST; nothing is sent while it is empty. */
(function () {
  const REGISTER_URL = '';
  const KEY = 'lts.reg.v1';
  const D = window.LTS || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const mark = s => esc(s).replace(/\[([^\]]*)\]/g, '<span class="fill">[$1]</span>');

  function header(active) {
    const h = document.createElement('header'); h.className = 'top';
    h.innerHTML = `<div class="in"><a href="index.html"><img src="assets/img/mitwpu-logo.png" alt="MIT World Peace University, Pune"></a>
      <nav><a href="index.html" ${active === 'home' ? 'class="on"' : ''}>Home</a><a href="students.html" ${active === 'students' ? 'class="on"' : ''}>Students</a><a href="teachers.html" ${active === 'teachers' ? 'class="on"' : ''}>Teachers</a><a href="present.html" ${active === 'present' ? 'class="on"' : ''}>Present</a><a href="calm.html" ${active === 'calm' ? 'class="on"' : ''}>Calm</a></nav></div>`;
    document.body.prepend(h);
    const f = document.createElement('footer');
    f.innerHTML = `Resource Person: <b>Dr. Sanket Salvi</b>, School of Computer Engineering &amp; Technology, MIT World Peace University, Pune · Lucknow school outreach, December 2026<br>AI output can be wrong: always check facts. Exam and course details change: check official websites. Logo: MIT WPU, CC BY-SA 4.0, via Wikimedia Commons.`;
    document.body.append(f);
  }
  function reg() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function saveReg(r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} }
  async function send(r) {
    if (!REGISTER_URL) return;
    try { await fetch(REGISTER_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action: 'register' }, r)) }); } catch (e) {}
  }
  function dialog(role, onDone) {
    let d = $('#regDlg');
    if (d) d.remove();
    d = document.createElement('dialog'); d.id = 'regDlg';
    const schools = (D.schools || []).map(s => `<option>${esc(s)}</option>`).join('');
    d.innerHTML = `<form method="dialog" id="regForm">
      <h2 style="margin:0 0 .3rem">Unlock the prompt library</h2>
      <p class="muted" style="margin:0">Free. Takes 20 seconds. ${role === 'student' ? 'No phone number or email needed.' : ''}</p>
      <label for="rRole">I am a</label>
      <select id="rRole" required><option value="student" ${role === 'student' ? 'selected' : ''}>Student</option><option value="teacher" ${role === 'teacher' ? 'selected' : ''}>Teacher</option><option value="other">Parent / other</option></select>
      <label for="rName">First name <span class="muted">(optional)</span></label>
      <input id="rName" maxlength="40" autocomplete="given-name">
      <label for="rSchool">School</label>
      <input id="rSchool" list="rSchools" required maxlength="80" placeholder="Start typing…"><datalist id="rSchools">${schools}</datalist>
      <label for="rClass" id="rClassL">${role === 'teacher' ? 'Subject you teach' : 'Class and stream'}</label>
      <input id="rClass" maxlength="60" placeholder="${role === 'teacher' ? 'e.g. Science' : 'e.g. XII Commerce'}">
      <label class="check"><input type="checkbox" id="rOk" required> I agree that these details are saved on this device to unlock the prompts.</label>
      <div style="display:flex;gap:.6rem;margin-top:1rem;justify-content:flex-end"><button class="btn ghost" value="cancel" formnovalidate>Not now</button><button class="btn" id="rGo" value="ok">Unlock</button></div>
    </form>`;
    document.body.append(d);
    $('#rRole', d).addEventListener('change', e => { const t = e.target.value === 'teacher'; $('#rClassL', d).textContent = t ? 'Subject you teach' : 'Class and stream'; });
    $('#regForm', d).addEventListener('submit', ev => {
      if (ev.submitter && ev.submitter.value === 'cancel') return;
      const r = { role: $('#rRole', d).value, name: $('#rName', d).value.trim(), school: $('#rSchool', d).value.trim(), detail: $('#rClass', d).value.trim(), at: new Date().toISOString() };
      saveReg(r); send(r); onDone && onDone(r);
    });
    d.showModal();
  }
  function copyBtn(text) {
    const b = document.createElement('button'); b.className = 'btn small'; b.type = 'button'; b.textContent = 'Copy prompt';
    b.addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select();
        try { ok = document.execCommand('copy'); } catch (e2) {} t.remove();
      }
      b.textContent = ok ? 'Copied ✓' : 'Select and copy'; setTimeout(() => b.textContent = 'Copy prompt', 1800);
    });
    return b;
  }
  // renders a locked/unlocked prompt list into el; items: [{title, prompt, cat?}]
  function promptList(el, items, role) {
    const draw = () => {
      const r = reg(); el.innerHTML = '';
      if (!r) {
        const bar = document.createElement('div'); bar.className = 'lockbar';
        bar.innerHTML = `<div style="flex:1"><b>🔒 ${items.length} ready-to-use prompts</b><br><span class="muted">Register once (free, 20 seconds) to unlock them on this device.</span></div>`;
        const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Register to unlock';
        b.onclick = () => dialog(role, draw); bar.append(b); el.append(bar);
      } else {
        const hi = document.createElement('p'); hi.className = 'muted';
        hi.innerHTML = `Unlocked${r.name ? ' for <b>' + esc(r.name) + '</b>' : ''}. Replace every <span class="fill">[bracket]</span> before you send a prompt.`;
        el.append(hi);
      }
      let cat = '';
      items.forEach(p => {
        if (p.cat && p.cat !== cat) { cat = p.cat; const h = document.createElement('h3'); h.textContent = cat; h.style.margin = '1.2rem 0 .4rem'; el.append(h); }
        const c = document.createElement('div'); c.className = 'card' + (r ? '' : ' locked'); c.style.marginBottom = '.7rem';
        c.innerHTML = `<h3>${esc(p.title)}</h3><div class="prompt">${mark(p.prompt)}</div>`;
        if (r) c.append(copyBtn(p.prompt));
        el.append(c);
      });
    };
    draw();
  }
  window.LTSUI = { header, promptList, esc, mark, reg, dialog };
})();

/* Slide-building helpers shared by both decks. */
window.H = (function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const L = 'ABCD';
  return {
    esc,
    head: (kick, title) => `${kick ? `<div class="kick">${kick}</div>` : ''}<h2>${title}</h2>`,
    pts: (items, build = true) => `<ul class="pts">${items.map(x => `<li class="${build ? 'b' : ''}">${x}</li>`).join('')}</ul>`,
    cards: (items, cols = 3, build = true) => `<div class="grid g${cols}">${items.map(c => `<div class="card ${c.w ? 'w' : ''} ${build ? 'b' : ''}">${c.ic ? `<span class="ic">${c.ic}</span>` : ''}<b class="t">${c.t}</b>${c.d || ''}</div>`).join('')}</div>`,
    mcq: (q, opts, ans, why) => `<p style="font-size:34px;font-weight:700;margin-bottom:8px">${q}</p>
      <div class="opts">${opts.map((o, i) => `<div class="opt ${i === ans ? 'right' : ''}"><span class="l">${L[i]}</span>${o}</div>`).join('')}</div>
      <div class="why b" data-onin="reveal"><b>Answer ${L[ans]}.</b> ${why}</div>`,
    tf: items => `<div class="tf">${items.map(it => `<div class="s">${it.s}</div><div class="stamp b ${it.fact ? 'fact' : 'myth'}">${it.fact ? 'FACT' : 'MYTH'}</div>${it.why ? `<div class="why2 b">${it.why}</div>` : ''}`).join('')}</div>`,
    aih: items => `<div class="aih">${items.map((it, i) => `<div class="n">${String.fromCharCode(65 + i)}</div><div class="tx">${it.text}</div><div class="stamp b ${it.ai ? 'ai' : 'human'}">${it.ai ? 'AI' : 'HUMAN'}</div>`).join('')}</div>`,
    guess: (clues, answer, note) => `${clues.map((c, i) => `<div class="clue ${i ? 'b' : ''}"><b>Clue ${i + 1}:</b> ${c}</div>`).join('')}<div class="answer b">${answer}</div>${note ? `<p class="b small muted" style="text-align:center">${note}</p>` : ''}`,
    which: (a, b, better, why, lab = 'Prompt') => `<div class="grid g2"><div class="pbox ${better === 'A' ? 'win-a' : ''}"><h3>${lab} A</h3><div class="pr">${a}</div></div><div class="pbox ${better === 'B' ? 'win-b' : ''}"><h3>${lab} B</h3><div class="pr">${b}</div></div></div>
      <div class="why b" data-onin="win${better}"><b>${lab} ${better} wins.</b> ${why}</div>`,
    nextword: (sentence, rows) => `<div class="nw"><div class="sent">${sentence} <span class="blank">&nbsp;?&nbsp;</span></div>
      ${rows.map(([w, p]) => `<div class="row b" data-onin="fill"><b>${w}</b><div class="track"><div class="fillb" data-w="${p}"></div></div><span>${p}%</span></div>`).join('')}</div>`,
    timerBox: (min, task) => `<div class="card b" style="display:flex;gap:22px;align-items:center;margin-top:18px"><span style="font-size:60px">⏱️</span><div><b class="t">${min} minutes</b>${task} <span class="muted small">(press T to start the timer)</span></div></div>`,
  };
})();

/* Talk B: Empowering Teachers with AI Tools for Their Uses in School (TTP, 90 min). Slides with opt:true are skipped on the 60-min compact path (press M). */
(function () {
  const { head, pts, cards, mcq, tf, which, nextword, timerBox, esc } = H;
  const A = window.ASSETS, LTS = window.LTS;
  const flip = (items, cols = 3) => `<div class="grid g${cols}">${items.map(([f, fd, bk, bd]) => `<div class="b fl"><div class="fi"><div class="fr"><b>${f}</b>${fd || ''}</div><div class="bkf"><b>${bk}</b>${bd || ''}</div></div></div>`).join('')}</div>`;
  const chk = items => items.map(t => `<div class="chk b"><span class="bx"></span><span>${t}</span></div>`).join('');
  const LESSON_OUT = `LESSON PLAN · Class 8 Science · Friction · 40 min
Goal: explain friction; give 2 ways to change it.

0–5   HOOK  Push a book on the desk, then on a towel.
            "Why did it stop sooner?"
5–15  TEACH Friction opposes motion between surfaces.
            Brakes · chappals on wet floor · carrom powder
15–30 DO    Pairs slide a coin on notebook, desk, cloth.
            Record distance. Most friction where?
30–36 TALK  Why oil a cycle chain? Why tyre treads?
36–40 CHECK 1) Define friction in one line.
            2) One way to reduce it at home.
            3) True/False: friction is always harmful.

Hindi key words: घर्षण (friction) · सतह (surface)
✓ Teacher: verify with NCERT Class 8, "Friction".`;
  window.DECK = {
    id: 'talkB', shortLabel: 'Compact 60-min path (M)', longLabel: 'Full 90-min TTP (M)',
    sections: [
      { id: 'open', name: '1 · Welcome & where your time goes', t90: 8, t60: 5 },
      { id: 'why', name: '2 · Why now: CBSE & AI basics', t90: 10, t60: 6 },
      { id: 'prompt', name: '3 · The prompt formula', t90: 15, t60: 10 },
      { id: 'tools', name: '4 · The right tool for the job', t90: 12, t60: 7 },
      { id: 'make', name: '5 · Make & Take (hands-on)', t90: 25, t60: 18 },
      { id: 'ethics', name: '6 · Integrity, privacy & the law', t90: 12, t60: 8 },
      { id: 'close', name: '7 · My 30-day plan & close', t90: 8, t60: 6 },
    ],
    slides: [
      // ---------- 1. OPEN ----------
      { sec: 'open', title: 'Title', cls: 'dark', time: '1 min', html: `
        <div class="kick" style="margin-top:40px">MIT-WPU Teacher Training Programme · Lucknow · December 2026</div>
        <h1 style="font-size:70px;max-width:1080px">Empowering Teachers with AI Tools for Their Uses in School</h1>
        <p class="muted" style="font-size:32px"><span data-school></span> · 90-minute hands-on workshop</p>
        <div style="position:absolute;left:70px;bottom:80px;font-size:26px">Resource Person: <b>Dr. Sanket Salvi</b><br><span class="muted" style="font-size:21px">MIT World Peace University, Pune</span></div>`,
        notes: 'Greet warmly; thank the Principal by name. One-line promise: "In 90 minutes you will leave with a lesson plan and a quiz for YOUR next class, made with AI and checked by you."\nPress E to set the school name. Press H for keys.' },
      { sec: 'open', title: 'How today works', time: '2 min', html: `
        ${head('Before we start', 'How today works')}
        ${cards([
          { ic: '👥', t: '4 subject teams', d: 'Maths & Science · Languages · Social Science · Primary & Others' },
          { ic: '📱', t: 'Phones & laptops ON', d: 'Today you build, not just listen. Any free AI tool works.' },
          { ic: '📄', t: 'Prompt library', d: '24 ready prompts + an ethics checklist, printed and online' },
          { ic: '🏆', t: 'Team points', d: 'For the best prompts, the best catches and the best questions' },
        ], 4)}
        <p class="b" style="margin-top:26px">Bring one thing to mind: <b>the chapter you teach next week.</b> We will use it all session.</p>`,
        notes: 'Seat teachers by subject team. Rename the four teams in the bottom bar if you want (double-click).\nAsk each teacher to write the chapter they teach next week at the top of the prompt library page. Every hands-on task uses THEIR chapter, so they leave with something real.\nWi-Fi: put the school Wi-Fi name and password on the board before you start.' },
      { sec: 'open', title: 'Poll: where does your time go?', time: '3 min', html: `
        ${head('Live poll · hands up', 'Which takes most of your time outside class?')}
        <div class="poll" id="poll"></div>
        <p class="b small muted" style="margin-top:8px">AI can draft the first version of <b>every one</b> of these. You stay the editor.</p>`,
        onShow: el => {
          const rows = [['📝 Lesson planning'], ['📄 Question papers & worksheets'], ['✔️ Checking & feedback'], ['📊 Reports & admin'], ['📞 Parent communication']];
          const box = el.querySelector('#poll'); const v = rows.map(() => 0);
          const draw = () => { const m = Math.max(5, ...v); box.querySelectorAll('.row').forEach((r, i) => { r.querySelector('.fillb').style.width = (v[i] / m * 100) + '%'; r.querySelector('.n').textContent = v[i]; }); };
          box.innerHTML = rows.map(([l], i) => `<div class="row" data-i="${i}"><b>${l}</b><div class="track"><div class="fillb"></div></div><span class="n">0</span></div>`).join('');
          box.onclick = e => { const r = e.target.closest('.row'); if (r) { v[r.dataset.i]++; draw(); } };
          box.oncontextmenu = e => { const r = e.target.closest('.row'); if (r) { e.preventDefault(); v[r.dataset.i] = Math.max(0, v[r.dataset.i] - 1); draw(); } };
          draw();
        },
        notes: 'Read each option; count hands; CLICK a bar once per raised hand (right-click to undo). Bars grow live.\nUsually "Checking" and "Question papers" win. Say: "Good. By the end of today you will have cut one of these in half."\nThen reveal the line underneath (→).' },
      { sec: 'open', title: 'Quiz: AI\'s best role', time: '2 min', html: `
        ${head('Warm-up quiz · team points', 'In your school, AI is best used as…')}
        ${mcq('', ['A replacement for the teacher', 'A first-draft assistant that the teacher checks', 'A way to set homework students cannot do', 'A detector to catch cheating'], 1, 'AI drafts, <b>you decide</b>. It saves time on first versions; your judgement, care and context make them good.')}`,
        notes: 'Quick hands-up per option. Option D is a trap: AI detectors are unreliable (we come back to this in Part 6).\nOne point to each team that chose B.' },

      // ---------- 2. WHY NOW ----------
      { sec: 'why', title: 'Section: Why now', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 2</div><h1 style="font-size:80px">Why now?</h1><p class="muted">AI is now in the CBSE curriculum, and in our students' pockets.</p>`,
        notes: 'Transition: "This is not optional any more. Let me show you why."' },
      { sec: 'why', title: 'CBSE timeline', time: '3 min', src: 'Sources: MeitY, DPDP Rules 2025 (notified 14 Nov 2025); PIB / CBSE Circular 15/2026 (1 Apr 2026); CBSE Circular 18/2026 (13 Apr 2026); CBSE training-theme notification (9 Apr 2026).', html: `
        ${head('What has changed for schools', 'The last 12 months')}
        <div class="tl"><div class="line"><i></i></div><div class="pts2" style="grid-template-columns:repeat(4,1fr)">
          ${[['Nov 2025', 'DPDP Rules notified: parental consent for children\'s data'], ['Apr 2026', 'CBSE launches CT & AI curriculum for Classes 3–8'], ['Apr 2026', 'CBSE training theme: "Computational Thinking & Understanding AI"'], ['2026-27', 'NCERT CT & AI modules for Classes 9–12 (internal assessment)']].map(([y, j]) => `<div class="b" data-onin="line"><div class="y">${y}</div><div class="dot"></div><div class="jobs" style="font-size:24px">${j}</div></div>`).join('')}
        </div></div>
        <p class="b" style="margin-top:22px">Every teacher, in every subject, is now part of AI education. <b>Today counts towards that theme.</b></p>`,
        notes: 'Facts:\n• DPDP Rules 2025 notified 14 Nov 2025: verifiable parental consent is needed to process the data of anyone under 18 (narrow exemptions for schools, e.g. educational activities).\n• CBSE Circular 15/2026: CT & AI curriculum for Classes III–VIII from 2026-27 (launched 1 Apr 2026).\n• CBSE notification (9 Apr 2026): "Computational Thinking and Understanding AI" is the teacher-training theme for the session.\n• CBSE Circular 18/2026: other AI courses discontinued for Class IX from 2026-27; NCERT to provide CT & AI modules for Classes 9–12, transacted as modules for internal assessment.\nSay "as per CBSE circulars" and suggest the Principal shares the circulars with staff.' },
      { sec: 'why', opt: true, title: 'How AI writes', time: '2 min', html: `
        ${head('AI in one minute · 90-min only', 'It predicts the next word')}
        ${nextword('A good teacher is always', [['patient', 38], ['learning', 27], ['prepared', 21], ['kind', 14]])}
        <p class="b small muted">Illustrative numbers. Fluent ≠ correct: AI predicts what <i>sounds</i> right, not what <i>is</i> right.</p>`,
        notes: 'Ask the room to complete the sentence first. Then reveal the bars.\nKey message for teachers: this is why AI can invent a quotation, a statistic or an NCERT page number. It is a prediction machine, not a textbook.' },
      { sec: 'why', title: 'Myth or fact (teachers)', time: '4 min', html: `
        ${head('Myth buster · team points', 'Myth or fact?')}
        ${tf([
          { s: 'AI detectors can prove that a student cheated.', fact: false, why: 'They give false positives, especially for students writing in a second language.' },
          { s: 'AI can make up references, quotes and page numbers.', fact: true, why: '"Hallucination": always check against NCERT or the original source.' },
          { s: 'Pasting a class list with marks into a chatbot is fine if it saves time.', fact: false, why: 'Student data is protected. Use codes (S01, S02), never names or marks.' },
        ])}`,
        notes: 'Teams vote by showing thumbs up (fact) or down (myth). Reveal one at a time.\nPoint 1 is important: never accuse a student based only on a detector score. Point 3 sets up the privacy section.' },

      // ---------- 3. PROMPT FORMULA ----------
      { sec: 'prompt', title: 'Section: Prompt formula', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 3</div><h1 style="font-size:80px">Talk to AI like a colleague</h1><p class="muted">The 4-brick prompt formula</p>`,
        notes: '"A vague request gets a vague answer, from AI and from people. Let us build a clear request brick by brick."' },
      { sec: 'prompt', title: 'R-T-C-F bricks', time: '3 min', html: `
        ${head('The formula', 'R · T · C · F')}
        <div class="grid g4" style="margin-top:16px">
          <div class="b brick bk r"><b>R</b>ROLE<br><span style="font-size:23px">"Act as an experienced CBSE Class 8 Science teacher."</span></div>
          <div class="b brick bk t"><b>T</b>TASK<br><span style="font-size:23px">"Create a 40-minute lesson plan on friction."</span></div>
          <div class="b brick bk c"><b>C</b>CONTEXT<br><span style="font-size:23px">"40 students, no lab, mixed abilities, many think in Hindi."</span></div>
          <div class="b brick bk f"><b>F</b>FORMAT<br><span style="font-size:23px">"Timed table, under 300 words, 3-question exit check."</span></div>
        </div>
        <p class="b" style="margin-top:26px;font-size:34px">Remember it as: <b>"Real Teachers Create Fast."</b></p>`,
        notes: 'Each → drops a brick. Ask: "Which brick do we usually forget?" (Answer: Context. That is where your knowledge of YOUR class lives, and what makes the output usable.)' },
      { sec: 'prompt', title: 'Prompt makeover (live build)', time: '3 min', html: `
        ${head('Prompt makeover', 'Watch a weak prompt become a strong one')}
        <div class="pm">make a lesson plan on friction
<span class="b"><span class="tag" style="background:#7a1f2b">R</span>Act as an experienced CBSE Class 8 Science teacher.</span>
<span class="b"><span class="tag" style="background:#c8102e">T</span>Create a 40-minute lesson plan on friction (NCERT Class 8).</span>
<span class="b"><span class="tag" style="background:#d98a00">C</span>40 students, no lab, mixed abilities; many students think in Hindi.</span>
<span class="b"><span class="tag" style="background:#1f5fae">F</span>A timed table under 300 words, one no-lab activity, a 3-question exit check, and 3 Hindi key words.</span></div>
        <p class="b small muted" style="margin-top:14px">The first line is what most of us type. Each new line adds one brick.</p>`,
        notes: 'Press → four times; each brick-line flashes in. Read it aloud as it grows.\nAsk: "Which version would you trust in front of 8-B tomorrow?"' },
      { sec: 'prompt', title: 'What the AI gives back', time: '3 min', html: `
        ${head('Sample output (shortened)', 'The result in seconds')}
        <div class="grid" style="grid-template-columns:1fr 330px;gap:22px">
          <div class="b tw" data-onin="type" data-speed="10" data-text="${esc(LESSON_OUT).replace(/"/g, '&quot;')}"></div>
          <div>${cards([{ t: '✅ Good', d: 'Structure, timing, local examples' }, { t: '⚠️ Check', d: 'Facts, NCERT match, level of language' }, { t: '✍️ Your touch', d: 'Your students\' names for groups, your board work' }], 1)}</div>
        </div>`,
        notes: 'Press → once: the AI answer types itself out (pre-written sample, works offline).\nPoint to the last line: the teacher is still responsible. Ask a science teacher: "Is anything here wrong or missing for your class?" One point for a sharp catch.' },
      { sec: 'prompt', title: 'Which prompt is better?', time: '3 min', html: `
        ${head('Quiz · team points', 'Which prompt is better?')}
        ${which('Write 10 questions on the Mughal Empire.', 'Act as a CBSE Class 7 Social Science teacher. Write 10 questions on the Mughal Empire from NCERT Class 7 (Our Pasts II): 4 recall, 4 understanding, 2 HOTS. Mark each with its Bloom\'s level. Add an answer key.', 'B', 'B gives <b>role, source, level mix and format</b>. It is also checkable against NCERT.')}`,
        notes: 'Teams vote. Reveal. Ask the Social Science team to improve B further (e.g. "add one map-based question", "two in Hindi").' },
      { sec: 'prompt', opt: true, title: '5 power follow-ups', time: '3 min', html: `
        ${head('90-min only · never stop at the first answer', '5 follow-ups that make it better')}
        ${cards([
          { ic: '❓', t: '"Ask me 3 questions first"', d: 'Before you write, ask me what you need to know.' },
          { ic: '✂️', t: '"Make it shorter"', d: 'Half the length, same key ideas.' },
          { ic: '🎚️', t: '"Give 3 levels"', d: 'Support · core · challenge versions.' },
          { ic: '🇮🇳', t: '"Add Hindi"', d: 'Hindi version or Hindi key words.' },
          { ic: '🔎', t: '"Check yourself"', d: 'List anything you are unsure of, so I can verify it.' },
        ], 5)}`,
        notes: 'These turn one prompt into a conversation. "Ask me questions first" is the single most useful habit; demonstrate it if you have a live tool.' },

      // ---------- 4. TOOLS ----------
      { sec: 'tools', title: 'Section: Tools', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 4</div><h1 style="font-size:80px">The right tool for the job</h1><p class="muted">Free or low-cost tools that work in Indian schools</p>`,
        notes: '"You do not need ten tools. You need two you trust."' },
      { sec: 'tools', title: 'Tool constellation', time: '3 min', src: 'Free/paid status checked on the providers\' sites, Dec 2026; plans change.', html: `
        ${head('Your AI toolbox', '10 tools teachers actually use')}
        <div class="tools">${LTS.tools.map(t => `<div class="tool b"><b>${esc(t.name)}</b>${esc(t.what.split(/[;,]/)[0])}<br><span class="badge ${/paid|credits/i.test(t.status) && !/^free|^100%|no cost/i.test(t.status) ? 'p' : ''}">${esc(t.status.split(';')[0])}</span></div>`).join('')}</div>`,
        notes: 'Press → ten times; each tool pops in. Don\'t demo all ten. Recommend: one chat assistant (ChatGPT or Gemini) + one of NotebookLM (for NCERT-grounded answers) or Khanmigo (built for teachers, Hindi and English).\nStatus on screen was checked in December 2026; free plans change, so tell teachers to check before relying on one.' },
      { sec: 'tools', title: 'Right tool flip cards', time: '4 min', html: `
        ${head('Quiz · flip the card', 'Which tool would you pick?')}
        ${flip([
          ['Answer questions only from the NCERT chapter PDF', '', 'NotebookLM', 'Grounded in your sources, with citations'],
          ['A self-grading 10-question quiz by tomorrow', '', 'Chat AI → Google Forms', 'or Wayground for a game-style quiz'],
          ['One passage at 3 reading levels', '', 'Diffit / any chat AI', '"Rewrite for Class 4, 6 and 8 readers"'],
          ['An eye-catching poster for Science Week', '', 'Canva Education', 'Free for verified teachers'],
          ['A lesson plan, rubric or exit ticket in Hindi', '', 'Khanmigo for Teachers', 'Built for teachers; Hindi & English'],
          ['Slides from my outline in 2 minutes', '', 'Gamma / Canva', 'Then fix the facts and add your images'],
        ], 3)}`,
        notes: 'Read each card; teams shout their tool; press → to flip and reveal. A point for each correct shout.\nThere is no single "right" answer; accept good reasoning.' },
      { sec: 'tools', opt: true, title: 'NotebookLM in 4 steps', time: '4 min', html: `
        ${head('90-min only · the safest tool for content', 'Ground AI in YOUR textbook')}
        <div class="path">
          <div class="st b"><b>STEP 1</b><i>Upload</i>The NCERT chapter PDF (from ncert.nic.in)</div>
          <div class="st b"><b>STEP 2</b><i>Ask</i>"Make 5 MCQs only from this chapter"</div>
          <div class="st b"><b>STEP 3</b><i>Check</i>Every answer shows the line it came from</div>
          <div class="st b"><b>STEP 4</b><i>Use</i>Study guide, FAQ or audio overview for students</div>
        </div>
        <p class="b" style="margin-top:28px">Less hallucination, because the AI answers <b>from your source</b>.</p>`,
        notes: 'Live demo if internet works: notebooklm.google.com, upload one NCERT chapter, ask for 5 MCQs, click a citation.\nFallback: walk through the 4 steps on screen.' },

      // ---------- 5. MAKE & TAKE ----------
      { sec: 'make', title: 'Section: Make & Take', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 5 · hands-on</div><h1 style="font-size:80px">Make &amp; Take</h1><p class="muted">Three challenges. Your chapter. Your class. Your output.</p>`,
        notes: 'Energy up. Phones and laptops out. Lab teachers can use the lab. Anyone without a device pairs with someone who has one.' },
      { sec: 'make', title: 'Challenge 1: lesson plan', time: '9 min', timer: 8, html: `
        ${head('Challenge 1 · 8 minutes', 'A lesson plan for next week')}
        <div class="grid g2" style="gap:16px">
          <div class="card b"><b class="t">🔢 Maths & Science</b><span class="small">"Act as a CBSE Class __ __ teacher. Create a 40-min lesson plan on __ with one hands-on activity using classroom items, 2 common misconceptions to address, and a 3-question exit check."</span></div>
          <div class="card b"><b class="t">📚 Languages</b><span class="small">"Act as a CBSE Class __ English/Hindi teacher. Plan a 40-min lesson on the chapter __ with a pre-reading hook, 5 vocabulary words with meanings, a pair activity and a short writing task."</span></div>
          <div class="card b"><b class="t">🌏 Social Science</b><span class="small">"Act as a CBSE Class __ SST teacher. Plan a 40-min lesson on __ linking it to Lucknow / Uttar Pradesh, with a map or source-based activity and 3 HOTS questions."</span></div>
          <div class="card b"><b class="t">🧸 Primary & Others</b><span class="small">"Act as a Class __ teacher. Plan a 35-min playful lesson on __ with a story, a movement activity and a drawing-based check. Simple English with Hindi words."</span></div>
        </div>
        <p class="b small" style="margin-top:12px">⏱️ Press <b>T</b> for 8 minutes. Use your team's card + <b>YOUR</b> chapter, then ask one follow-up.</p>`,
        notes: 'Press T to start 8 minutes. Walk around. Common fixes: teachers forget CONTEXT (class size, no lab, language), or accept the first answer. Push for one follow-up ("make it shorter", "add Hindi").\nAt 1 minute left, ask each team to pick its best plan for the gallery.' },
      { sec: 'make', title: 'Challenge 2: quiz to Google Forms', time: '8 min', timer: 7, html: `
        ${head('Challenge 2 · 7 minutes', 'A self-grading quiz')}
        <div class="path">
          <div class="st b"><b>PROMPT</b><i>Ask</i>"10 MCQs on __ for Class __, 4 options each, mixed difficulty, answer key, NCERT only."</div>
          <div class="st b"><b>CHECK</b><i>Verify</i>Every answer against NCERT. Delete weak or wrong ones.</div>
          <div class="st b"><b>BUILD</b><i>Paste</i>Into Google Forms → Settings → "Make this a quiz" → set answers.</div>
          <div class="st b"><b>SHARE</b><i>Send</i>Link or QR in class. Marks come back automatically.</div>
        </div>
        ${timerBox(7, 'Aim for 5 good questions, not 10 average ones.')}`,
        notes: 'Some Gemini setups can create the Form directly; otherwise copy-paste. Wayground (formerly Quizizz) also generates quizzes from a topic or PDF.\nBig message: the CHECK step is not optional. Ask: "How many questions did you delete?" Award a point to the team that caught a wrong answer.' },
      { sec: 'make', opt: true, title: 'Challenge 3: differentiate', time: '6 min', timer: 5, html: `
        ${head('Challenge 3 · 5 minutes · 90-min only', 'One text, three levels, two languages')}
        <div class="pm">Act as a CBSE Class __ teacher. Rewrite this paragraph in 3 versions:
<span class="b"><span class="tag" style="background:#1f7a4a">1</span>SUPPORT: short sentences, key words in bold, Hindi meanings in brackets.</span>
<span class="b"><span class="tag" style="background:#d98a00">2</span>CORE: grade-level text with 3 check questions.</span>
<span class="b"><span class="tag" style="background:#7a1f2b">3</span>CHALLENGE: add one real-life application and one "why" question.</span>
[paste a paragraph from YOUR chapter]</div>
        ${timerBox(5, 'Try it, then read the SUPPORT version aloud to your neighbour.')}`,
        notes: 'This is the inclusion win: same content, three entry points. Mention CWSN learners: ask AI for a version with larger steps, pictures or audio, and always check accuracy.' },
      { sec: 'make', title: 'Gallery & scoring', time: '5 min', html: `
        ${head('Gallery walk · spin the wheel', 'Show us your best output')}
        ${cards([
          { ic: '🎯', t: 'Clear prompt (2 pts)', d: 'All four bricks: R, T, C, F' },
          { ic: '🔎', t: 'Caught an error (2 pts)', d: 'Found and fixed something AI got wrong' },
          { ic: '🧩', t: 'Fits your class (1 pt)', d: 'Your students, your context, your language' },
        ], 3)}
        <p class="b" style="margin-top:24px">Press <b>W</b> to spin: that team shares on the projector or reads aloud.</p>`,
        notes: 'Spin the wheel (W) two or three times. Each chosen team shares one output for 1 minute. Score with the rubric; press the team number keys.\nCelebrate a caught error MORE than a perfect output: that is the habit we want.' },

      // ---------- 6. ETHICS ----------
      { sec: 'ethics', title: 'Section: Integrity & privacy', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 6</div><h1 style="font-size:80px">Use it well, use it safely</h1><p class="muted">Integrity · privacy · the law</p>`,
        notes: 'Tone: practical, not fearful.' },
      { sec: 'ethics', title: 'Students & AI: prevent, notice, respond', time: '4 min', html: `
        ${head('When students misuse AI', 'Prevent · Notice · Respond')}
        ${flip([
          ['🛡️ Prevent', '<span class="small">Before the task</span>', 'Design for thinking', '<span style="font-size:22px">Clear AI rules per task · drafts & reflections · in-class writing · oral checks · personal or local topics</span>'],
          ['👀 Notice', '<span class="small">While checking</span>', 'Look for signals', '<span style="font-size:22px">Sudden style jump · generic answers · fake references. Detectors are NOT proof.</span>'],
          ['🤝 Respond', '<span class="small">After</span>', 'Make it a learning moment', '<span style="font-size:22px">Talk to the student · ask them to explain their work · follow school policy</span>'],
        ], 3)}`,
        notes: 'Flip each card with →. Ask the Languages team: "What is one homework task that AI can\'t do for a student?" (e.g. interview your grandparent; describe your mohalla; a reflection on today\'s class discussion).' },
      { sec: 'ethics', title: 'Spot the risk', time: '3 min', html: `
        ${head('Quiz · spot the privacy risk', 'Which prompt is safe to use?')}
        ${which('Write report-card remarks for Riya Sharma (Roll 14, 8-B, 42/100 in Maths, parents separated, often absent).', 'Write 3 report-card remarks for student S14: Maths needs support (below 50%), attendance needs improvement, good at group work. Warm, specific, under 40 words each.', 'B', 'A shares a <b>name, marks and family details</b> with an outside AI company. B uses a code and gives only what the AI needs.')}`,
        notes: 'Most teachers spot it immediately; the point is the habit. Explain the CODE method: keep a private list (S14 = Riya) on your own computer, and use only codes in AI tools.' },
      { sec: 'ethics', title: 'Data & the law', time: '2 min', src: 'DPDP Act 2023 and DPDP Rules 2025 (MeitY, notified 14 Nov 2025). This slide is general information, not legal advice; follow your school\'s policy.', html: `
        ${head('India\'s data protection law', 'Children\'s data needs extra care')}
        ${cards([
          { ic: '⚖️', t: 'DPDP Act 2023 + Rules 2025', d: 'Everyone under 18 is a "child" in law' },
          { ic: '👪', t: 'Parental consent', d: 'Verifiable parental consent before processing a child\'s data; schools have only narrow exemptions' },
          { ic: '🔒', t: 'In practice', d: 'No names, marks, photos, Aadhaar or APAAR IDs in AI tools. Use school-approved accounts.' },
        ], 3)}`,
        notes: 'Keep it simple and non-alarming. The rule of thumb: "If you would not write it on the staffroom notice board, do not paste it into an AI tool."\nThis is general information, not legal advice; refer detailed questions to the school management.' },
      { sec: 'ethics', title: 'Safe & ethical checklist', time: '2 min', html: `
        ${head('Your checklist · printed on page 2', 'Safe & ethical AI: my promise')}
        ${chk(['I use codes, never students\' names, marks or photos.', 'I check every fact, answer and number before class.', 'I verify questions against NCERT and CBSE sample papers.', 'I tell students when they may and may not use AI.', 'I never treat an AI detector score as proof.', 'AI drafts. <b>I decide.</b>'])}`,
        notes: 'Each → ticks one box. Ask teachers to tick the same items on page 2 of the prompt library and sign it. The full 9-item checklist is online on the teachers page.' },
      { sec: 'ethics', opt: true, title: 'AI-proof homework ideas', time: '2 min', html: `
        ${head('90-min only', 'Homework AI can\'t do for them')}
        ${cards([
          { ic: '🎙️', t: 'Interview someone', d: 'A grandparent on how Lucknow has changed' },
          { ic: '📍', t: 'Local data', d: 'Count vehicles at your gate; graph it' },
          { ic: '🗣️', t: 'Explain it to me', d: '2-minute oral defence of their answer' },
          { ic: '📓', t: 'Process, not product', d: 'Drafts + "what I changed and why"' },
          { ic: '🤖', t: 'Critique the AI', d: 'Give an AI answer; students find 3 mistakes' },
        ], 5)}`,
        notes: 'The last idea turns AI into a teaching tool: students learn to verify. Ask each team to name one more idea for their subject.' },

      // ---------- 7. CLOSE ----------
      { sec: 'close', title: '30-day plan', time: '2 min', html: `
        ${head('Start small, start Monday', 'My 30-day AI plan')}
        <div class="path">
          <div class="st b"><b>WEEK 1</b><i>Plan</i>One lesson plan with R-T-C-F</div>
          <div class="st b"><b>WEEK 2</b><i>Assess</i>One self-grading quiz, checked by me</div>
          <div class="st b"><b>WEEK 3</b><i>Include</i>One text at 3 levels / in Hindi</div>
          <div class="st b"><b>WEEK 4</b><i>Share</i>Show one win at a staff meeting</div>
        </div>
        <p class="b" style="margin-top:28px">Save your best prompts. In a month, you will have your own library.</p>`,
        notes: 'Ask each teacher to write their Week 1 task on the prompt library sheet now. Suggest a staff WhatsApp group "AI prompts that worked" (no student data!).' },
      { sec: 'close', title: 'Post-quiz & feedback', time: '3 min', html: `
        ${head('Before you go · scan now', 'Quiz → certificate in your inbox')}
        <div class="grid" style="grid-template-columns:1fr 330px;gap:36px;align-items:center">
          <div>${cards([
            { t: '📝 Post-session quiz', d: '5 questions, 2 minutes. Score 3/5 or more.' },
            { t: '🎓 Certificate by e-mail', d: 'Arrives within minutes (check Spam).' },
            { t: '💬 Feedback form', d: 'On paper, before you leave.' },
          ], 1)}</div>
          <div style="text-align:center"><img src="${A.qrQuizTeachers}" alt="QR code to the teacher quiz" style="width:320px;border-radius:14px"><div class="small muted">Teacher quiz</div></div>
        </div>`,
        notes: 'Leave this slide up for 3 minutes. Teachers scan the QR with their phones, type their e-mail and name exactly as it should appear, and take the 5-question quiz. Certificates are generated and e-mailed automatically (score 3/5+).\nHand out the paper feedback form at the same time and collect it before teachers leave.\nIf the Wi-Fi is weak, teachers can do it on mobile data later today; the QR is also on the teachers page.' },
      { sec: 'close', title: 'Q&A', cls: 'dark', time: '2 min', html: `
        <div class="kick" style="margin-top:120px">Your turn</div><h1 style="font-size:84px">Questions?</h1>
        <p class="muted" style="font-size:34px">About tools, CBSE, students, privacy… or tomorrow's class.</p>`,
        notes: 'Common questions: "Which paid plan should the school buy?" (start with free; decide after a 30-day trial). "Can students use AI?" (yes, with clear task rules; follow the school\'s AI policy). "Will AI replace teachers?" (No: it replaces some paperwork.)' },
      { sec: 'close', title: 'Thank you + QR', time: '1 min', html: `
        ${head('Keep going', 'Thank you, <span data-school></span>!')}
        <div class="grid" style="grid-template-columns:1fr 300px;gap:40px;align-items:center">
          <div>${pts(['All 24 prompts, the tools table and the checklist are online', 'Optional free registration unlocks one-click copy', 'Winning team today: see the scoreboard below!'], false)}
          <p style="margin-top:20px;font-size:26px">Resource Person: <b>Dr. Sanket Salvi</b>, MIT-WPU</p></div>
          <div style="text-align:center"><img src="${A.qrTeachers}" alt="QR code to the teachers page" style="width:280px;border-radius:12px"><div class="small muted">Teachers page</div></div>
        </div>`,
        notes: 'Announce the winning team from the bottom bar. Group photo only with the school\'s permission.' },
    ],
  };
})();

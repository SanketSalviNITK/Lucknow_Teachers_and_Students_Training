/* Talk A: AI-Integrated Emerging Careers & Future Jobs (Class XI–XII). 90-min master; slides with opt:true are skipped on the 60-min path (press M). */
(function () {
  const { head, pts, cards, mcq, tf, aih, guess, which, nextword, timerBox, esc } = H;
  const A = window.ASSETS, LTS = window.LTS;
  const WEF = 'Source: World Economic Forum, <i>Future of Jobs Report 2025</i> (Jan 2025), weforum.org/publications/the-future-of-jobs-report-2025';
  window.DECK = {
    id: 'talkA', shortLabel: '60-min path (M)', longLabel: '90-min path (M)',
    sections: [
      { id: 'open', name: '1 · Opening video & warm-up', t90: 9, t60: 7 },
      { id: 'ai', name: '2 · What is AI, really?', t90: 13, t60: 8 },
      { id: 'jobs', name: '3 · Jobs are changing', t90: 14, t60: 9 },
      { id: 'careers', name: '4 · AI careers in every field', t90: 17, t60: 11 },
      { id: 'match', name: '5 · Career match (activity)', t90: 12, t60: 8 },
      { id: 'plan', name: '6 · Skills & my 2-year plan', t90: 13, t60: 7 },
      { id: 'ethics', name: '7 · Using AI the right way', t90: 6, t60: 4 },
      { id: 'close', name: '8 · Finale, Q&A & close', t90: 6, t60: 6 },
    ],
    slides: [
      // ---------- 1. OPEN ----------
      { sec: 'open', title: 'Opening video (74 s)', nologo: true, cls: 'vid', time: '1.5 min', html: `
        <video id="opener" src="talkA_opener.mp4" preload="auto" playsinline style="position:absolute;inset:0;width:100%;height:100%;background:#000;object-fit:contain"></video>
        <div id="opHint" style="position:absolute;left:0;right:0;bottom:60px;text-align:center;color:#fff;font-size:26px;opacity:.85">Press <b>P</b> or click to play the opening video · → to skip</div>`,
        onShow: el => { const v = el.querySelector('video'), h = el.querySelector('#opHint'); v.currentTime = 0; v.onplay = () => h.style.display = 'none'; v.onpause = () => h.style.display = ''; v.onerror = () => { h.innerHTML = 'Video file <b>talkA_opener.mp4</b> not found next to this deck. Press → to continue.'; }; v.onclick = () => v.paused ? v.play() : v.pause(); v.play().catch(() => {}); },
        notes: 'Lights down if possible, volume UP. The video plays when the slide opens (or press P / click it).\nKeep the file talkA_opener.mp4 in the SAME folder as this deck.\nWhen it ends on "Let\'s begin", press → to go to the title slide.\nIf the hall has no speakers, skip it: the deck works fine without it.' },
      { sec: 'open', title: 'Title', cls: 'dark', time: '1 min', html: `
        <div class="kick" style="margin-top:40px">MIT-WPU School Outreach · Lucknow · December 2026</div>
        <h1 style="font-size:72px;max-width:1000px">AI-Integrated Emerging Careers &amp; Future Jobs</h1>
        <p class="muted" style="font-size:32px">For Class XI &amp; XII · <span data-school></span></p>
        <div style="position:absolute;left:70px;bottom:80px;font-size:26px">Resource Person: <b>Dr. Sanket Salvi</b><br><span class="muted" style="font-size:21px">MIT World Peace University, Pune</span></div>`,
        notes: 'Walk in with energy. Greet in Hindi first: "Namaste, aap sab kaise hain?"\nIntroduce yourself in 2 sentences: who you are, and that today is about THEIR future, not about technology.\nPress E if the school name on screen is wrong. Press H any time to see the keys.' },
      { sec: 'open', title: 'How today works', time: '2 min', timer: 1, html: `
        ${head('Before we start', 'How today works')}
        ${cards([
          { ic: '🏠', t: '4 house teams', d: 'Your house is your team. Points for answers, ideas and courage.' },
          { ic: '📄', t: 'One activity sheet', d: 'Both sides. A pen is all you need. No phone needed.' },
          { ic: '🎡', t: 'Spin wheel', d: 'Picks a team or a roll number. Be ready!' },
        ], 3)}
        <p class="b" style="margin-top:26px">Rule of the day: <b>there are no silly questions</b>, only unasked ones.</p>`,
        notes: 'Set the four teams to the school\'s houses: double-click each team name in the bottom bar to rename it. (Ask a teacher for the house names before the talk.)\nKeys 1–4 add a point; Shift+1–4 takes one away.\nCheck every student has the activity sheet and a pen. Students do NOT need phones; all activities are on paper.' },
      { sec: 'open', title: 'Warm-up: hands up', time: '2 min', html: `
        ${head('Warm-up', 'Hands up if you have…')}
        ${pts(['…asked Google Maps for the fastest route', '…watched a reel that the app "knew" you would like', '…used ChatGPT, Gemini or another chatbot', '…unlocked a phone with your face'])}
        <p class="b big" style="font-size:54px;margin-top:20px">Then you already use AI every day.</p>`,
        notes: 'Reveal one line at a time; ask for hands each time. Comment on the numbers ("almost everyone!").\nThe point: AI is not future technology. It is already in their pocket. Today is about how it changes the jobs they will do.' },
      { sec: 'open', title: 'Quiz 1: which uses AI?', time: '3 min', html: `
        ${head('Quiz 1 · Team points', 'Which of these uses AI?')}
        ${mcq('', ['Google Maps traffic prediction', 'UPI / bank fraud alerts', 'Your Instagram or YouTube feed', 'All of these'], 3, 'Each one learns patterns from huge amounts of data: traffic speeds, normal spending, what you watch.')}`,
        notes: 'Spin the wheel (W) to pick a team to answer first. Correct = 1 point (press that team\'s number key).\nIf they say "only C", ask: "How does Maps know there is a jam before you reach it?" Then reveal (→).' },

      // ---------- 2. WHAT IS AI ----------
      { sec: 'ai', title: 'Section: What is AI?', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 2</div><h1 style="font-size:80px">What is AI, really?</h1><p class="muted">Not magic. Not a robot brain. Pattern-learning.</p>`,
        notes: 'Short pause. "Let us remove the magic from AI in the next 10 minutes."' },
      { sec: 'ai', title: 'AI learns from examples', time: '3 min', html: `
        ${head('The core idea', 'AI learns patterns from examples')}
        <div class="grid g3" style="margin-top:20px">
          <div class="card b" style="text-align:center"><span class="ic">📚</span><b class="t">1 · Lots of examples</b>Thousands of photos of mangoes, labelled "ripe" or "raw"</div>
          <div class="card b" style="text-align:center"><span class="ic">🔍</span><b class="t">2 · Find the pattern</b>Colour, shape, spots: the model adjusts itself to get it right</div>
          <div class="card b" style="text-align:center"><span class="ic">🎯</span><b class="t">3 · Predict</b>Shows a new mango → "92% ripe"</div>
        </div>
        <p class="b" style="margin-top:28px">Chatbots do the same with <b>words</b>: they predict the next word.</p>`,
        notes: 'Use the mango example (local, everyone knows Dussehri and Safeda mangoes from Malihabad).\nKey phrase to repeat: "AI does not understand; it predicts." This sets up the myth-buster later.' },
      { sec: 'ai', title: 'Next-word prediction', time: '3 min', html: `
        ${head('Try being the AI', 'Predict the next word')}
        ${nextword('Lucknow is famous for its', [['kebabs', 41], ['tehzeeb', 24], ['chikankari', 19], ['Imambara', 16]])}
        <p class="b small muted">Illustrative numbers. A chatbot picks one likely word, adds it, and repeats, thousands of times a second.</p>`,
        notes: 'Ask the hall first: "Complete the sentence: Lucknow is famous for its…" Take 3–4 shouted answers.\nThen press → four times; each bar animates in.\nSay: the AI did exactly what you did, but with probabilities learnt from billions of sentences. That is why it can sound fluent and still be wrong. The percentages are made up for teaching; say so.' },
      { sec: 'ai', opt: true, title: 'Live demo: Teachable Machine', time: '5 min', html: `
        ${head('Live demo · 90-min only', 'Train an AI in 2 minutes')}
        ${pts(['Open <b>teachablemachine.withgoogle.com</b> → Image project', 'Class 1: "Thumbs up" · Class 2: "Thumbs down" (30 webcam photos each)', 'Train → test with a volunteer', 'Now try a <b>sideways</b> thumb. What happens and why?'])}
        <p class="b small muted">No internet or webcam? Skip this slide (→). The idea is already covered on the previous two slides.</p>`,
        notes: 'Only if the lab/projector laptop has internet and a webcam. Test it before the session.\nThe sideways thumb usually confuses the model: it never saw that example. Lesson: AI is only as good as its data. This links to bias later.\nFallback: skip; say "AI only knows what it was shown."' },
      { sec: 'ai', title: 'Myth or fact? (sheet side 1)', time: '4 min', html: `
        ${head('Myth buster · Activity sheet, side 1', 'Myth or fact?')}
        ${tf([
          { s: 'AI understands things exactly like humans do.', fact: false, why: 'It predicts patterns; it has no experience of the world.' },
          { s: 'AI can sound confident and still be completely wrong.', fact: true, why: 'Always check facts, names, dates and numbers.' },
          { s: 'Only computer science students will get AI-related jobs.', fact: false, why: 'Doctors, lawyers, farmers, designers and officers all use AI.' },
        ])}`,
        notes: 'Students mark M or F for statements 1–3 on side 1 of the sheet first (1 minute, press T).\nThen read each one; hands up for MYTH vs FACT; reveal with →. 1 point to every team with a correct majority, or ask a house captain.\nStatements 4–6 are done in the finale/close or as homework.' },
      { sec: 'ai', title: 'AI or human? (sheet side 1)', time: '4 min', html: `
        ${head('Quiz · Activity sheet, side 1', 'Written by AI or by a human?')}
        ${aih([
          { text: 'Jo sukh mein sumiran kare, to dukh kaahe hoye.', ai: false },
          { text: 'Monsoon clouds over Lucknow hum softly, and the old Imambara listens, patient as a grandmother.', ai: true },
          { text: 'Where the mind is without fear and the head is held high…', ai: false },
          { text: 'Success is not a destination; it is a habit you build one small step at a time.', ai: true },
        ])}`,
        notes: 'Students tick AI or Human for A–D on side 1 first (1 minute).\nReveal one at a time.\nA = Kabir (doha), C = Rabindranath Tagore (Gitanjali). B and D were written by an AI chatbot for this session.\nDiscussion: "Was it easy? No! That is why we must label AI content honestly and check sources." 1 point per team that got all four.' },

      // ---------- 3. JOBS ----------
      { sec: 'jobs', title: 'Section: Jobs are changing', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 3</div><h1 style="font-size:80px">Will AI take my job?</h1><p class="muted">What the world's biggest survey of employers says</p>`,
        notes: 'Ask: "Who here is worried that AI will take jobs?" Let a few hands go up. "Let us look at data, not rumours."' },
      { sec: 'jobs', title: 'WEF numbers', time: '4 min', src: WEF, html: `
        ${head('Future of Jobs 2025 · by 2030, worldwide', 'More jobs created than lost')}
        <div class="grid g3" style="margin-top:18px;text-align:center">
          <div class="card b"><div class="big counter" data-count="170" data-post="M">0</div><b class="t">new jobs created</b></div>
          <div class="card b"><div class="big counter" data-count="92" data-post="M" style="color:#5d6470">0</div><b class="t">jobs displaced</b></div>
          <div class="card b"><div class="big counter" data-count="78" data-pre="+" data-post="M" style="color:#1f7a4a">0</div><b class="t">net new jobs</b></div>
        </div>
        <p class="b" style="margin-top:24px">But about <b>39%</b> of the skills workers use today are expected to change by 2030.</p>`,
        notes: 'Numbers count up automatically. Source: WEF Future of Jobs Report 2025 (survey of 1,000+ employers, 14 million workers, published January 2025).\nKey message: jobs are not simply disappearing; they are CHANGING. The risk is not "AI takes my job"; it is "someone who uses AI well takes my job."\nThe 39% is the share of core skills expected to change (2025–2030).' },
      { sec: 'jobs', title: 'Closer to home: Lucknow', time: '2 min', src: 'Sources: Invest UP "AI City" project page; UP Budget 2026-27 as reported (May 2026); CBSE Circular 15/2026 (CT & AI curriculum, Classes III–VIII).', html: `
        ${head('Closer to home', 'Lucknow is building India\'s first AI City')}
        ${cards([
          { ic: '🏙️', t: 'AI City, Lucknow', d: 'UP Government project to make Lucknow a hub for AI start-ups, data centres and AI jobs' },
          { ic: '💰', t: '≈ ₹600 crore', d: 'proposed in UP\'s 2026-27 budget for the AI City and the UP AI Mission (news reports)' },
          { ic: '🏫', t: 'AI from Class 3', d: 'CBSE\'s new Computational Thinking & AI curriculum started in 2026-27: your younger siblings are already learning it' },
        ], 3)}
        <p class="b" style="margin-top:24px">The AI jobs are not only in Bengaluru or abroad. They are coming <b>here</b>.</p>`,
        notes: 'Local pride hook. Ask: "Has anyone heard that Lucknow will have an AI City?"\nFacts: the UP Government approved an AI City in Lucknow (Invest UP project page; land near Nadarganj / airport side has been reported). The 2026-27 state budget reportedly proposed about ₹370 crore for the AI City and ₹230 crore for the UP AI Mission. Say "reported", not exact.\nCBSE: Circular 15/2026 launched the CT & AI curriculum for Classes III–VIII from 2026-27.' },
      { sec: 'jobs', title: 'Jobs that did not exist', time: '4 min', html: `
        ${head('Look back', 'Jobs your parents never heard of in school')}
        <div class="tl"><div class="line"><i></i></div><div class="pts2">
          ${[['2005', 'Social media manager'], ['2010', 'App developer'], ['2015', 'Data scientist · YouTuber'], ['2020', 'Drone pilot · Cloud engineer'], ['2026', 'AI trainer · AI ethicist · Prompt specialist']].map(([y, j]) => `<div class="b" data-onin="line"><div class="y">${y}</div><div class="dot"></div><div class="jobs">${j}</div></div>`).join('')}
        </div></div>
        <p class="b" style="margin-top:26px">Many jobs of <b>2035</b> do not have a name yet. You might name one.</p>`,
        notes: 'Approximate years when the job became common, not exact dates.\nAsk: "Which jobs might appear by 2035?" Take 2–3 ideas (space tourism guide, climate data officer, robot repair technician, AI auditor). Give a point for creative answers.' },
      { sec: 'jobs', title: 'Fastest-growing skills', time: '3 min', src: WEF, html: `
        ${head('What employers want · WEF 2025', 'Fastest-growing skills')}
        ${cards([
          { ic: '🤖', t: 'AI & big data', d: 'Using and understanding data and AI tools' },
          { ic: '🛡️', t: 'Networks & cybersecurity', d: 'Keeping people and systems safe' },
          { ic: '💻', t: 'Technological literacy', d: 'Being confident with new tech' },
          { ic: '💡', t: 'Creative thinking', d: 'New ideas, not copied ones' },
          { ic: '🌱', t: 'Resilience & agility', d: 'Bouncing back, adapting fast' },
          { ic: '📖', t: 'Curiosity & lifelong learning', d: 'Learning never stops after exams' },
        ], 3)}`,
        notes: 'From WEF FoJ 2025: the top three fastest-growing are AI & big data; networks & cybersecurity; technological literacy. Creative thinking, resilience/flexibility/agility, and curiosity/lifelong learning follow.\nPoint out: half of this list is HUMAN skills. AI makes human skills more valuable, not less.' },
      { sec: 'jobs', opt: true, title: 'Tasks change, jobs stay', time: '3 min', html: `
        ${head('90-min only', 'AI changes tasks inside a job')}
        <div class="grid g3" style="margin-top:12px">
          ${[['🩺 Doctor', 'Scans X-rays for early signs', 'Talks to the patient, decides the treatment'], ['⚖️ Lawyer', 'Searches 10,000 judgments in minutes', 'Argues in court, understands people'], ['👩‍🏫 Teacher', 'Drafts worksheets and quizzes', 'Inspires, mentors, cares']].map(([j, a, h]) => `<div class="card b"><b class="t">${j}</b><p class="small"><b>AI helps:</b> ${a}</p><p class="small" style="margin:0"><b>Human does:</b> ${h}</p></div>`).join('')}
        </div>
        <p class="b" style="margin-top:22px">Learn to do the <b>human part</b> brilliantly, and use AI for the rest.</p>`,
        notes: 'Ask students to suggest a 4th job (cricketer? chef? soldier?) and split it into "AI helps" and "Human does". Award a point for a good split.' },

      // ---------- 4. CAREERS ----------
      { sec: 'careers', title: 'Section: AI careers everywhere', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 4</div><h1 style="font-size:80px">AI careers in every field</h1><p class="muted">Science, commerce or humanities: there is a door for you</p>`,
        notes: 'Stress the inclusivity: PCB, commerce and humanities students often think AI is "not for them". This section proves otherwise.' },
      { sec: 'careers', title: 'AI in every field (orbit)', time: '2 min', html: `
        ${head('', 'AI is now part of every field')}
        <div class="orbit"><div class="core">AI</div><div class="ring">
          ${['🩺 Health', '⚖️ Law', '🏏 Sports', '🌾 Farming', '🎖️ Defence', '🚀 Space', '🎨 Design', '💰 Finance', '📰 Media', '🏫 Education'].map((t, i, a) => { const ang = i / a.length * 2 * Math.PI, r = 225; return `<div class="node" style="transform:translate(${Math.round(Math.cos(ang) * r)}px,${Math.round(Math.sin(ang) * r)}px)"><div>${t}</div></div>`; }).join('')}
        </div></div>`,
        notes: 'Let the orbit spin. Ask: "Which of these fields do you like?" Quick hands for each.\nTransition: "Let me show you real jobs in some of these fields. First, a guessing game."' },
      { sec: 'careers', title: 'Guess the AI job #1', time: '3 min', html: `
        ${head('Guess the job · Team points', 'Who am I?')}
        ${guess(['I fly machines, but I never sit in a cockpit.', 'Farmers, the Army and wedding photographers all hire me.', 'I need a DGCA remote pilot certificate.'], '🚁 Drone Pilot', 'Uses AI for mapping, crop health and surveillance.')}`,
        notes: 'Reveal clues one at a time (→). The first team to shout the right answer after clue 1 gets 3 points, after clue 2 gets 2 points, after clue 3 gets 1 point.\nFact check: under the Drone Rules 2021 a Remote Pilot Certificate needs age 18–65, Class 10 pass and training at a DGCA-approved school.' },
      { sec: 'careers', opt: true, title: 'Guess the AI job #2', time: '3 min', html: `
        ${head('Guess the job · 90-min only', 'Who am I?')}
        ${guess(['I watch every ball of every match, but I am not a commentator.', 'I tell coaches which bowler to use against which batter.', 'IPL teams pay me to read data.'], '🏏 Sports Data Analyst', 'Stream: any. Skills: statistics, Excel/Python, a love of the game.')}`,
        notes: 'Same scoring as #1. Great for sports-lovers who think careers in data are boring.' },
      { sec: 'careers', title: 'Careers by stream', time: '5 min', html: `
        ${head('Real careers · one for every stream', 'AI-integrated careers you can aim for')}
        <div class="grid g3" style="gap:14px">
          ${[['🧬', 'Bioinformatics Scientist', 'PCB', 'Uses AI to read DNA and find new medicines'], ['⚖️', 'Legal-Tech Lawyer', 'Any stream → CLAT', 'AI search + human judgement in law'], ['💳', 'FinTech Analyst', 'Commerce', 'Fraud detection, digital payments, credit scores'], ['🛡️', 'Cybersecurity Analyst', 'PCM / any + skills', 'Protects banks, Army, hospitals from attacks'], ['🎨', 'AI-assisted Designer', 'Any → NID / NIFT / UCEED', 'Designs with AI tools, keeps the human touch'], ['🌾', 'AgriTech Specialist', 'PCB / PCM / Agri', 'AI for crop disease, weather and yields']].map(([i, n, s, d]) => `<div class="card b"><b class="t">${i} ${n}</b><span class="small" style="color:#c8102e;font-weight:700">${s}</span><br><span class="small">${d}</span></div>`).join('')}
        </div>`,
        notes: 'All 20 careers (with routes and first steps) are on the website: students page. Mention that the QR is on the sheet.\nAsk 1–2 students per stream: "Which one surprised you?"' },
      { sec: 'careers', opt: true, title: 'Entrance routes', time: '4 min', html: `
        ${head('After Class XII · 90-min only', 'Doors into these careers [VERIFY dates each year]')}
        ${cards([
          { t: 'JEE Main / CUET', d: 'Engineering, CS, AI & data science' },
          { t: 'NEET-UG', d: 'Medicine, then health-AI & research' },
          { t: 'CLAT', d: 'Law, legal-tech, policy' },
          { t: 'NDA (UPSC)', d: 'Army, Navy, Air Force tech branches' },
          { t: 'NID / NIFT / UCEED', d: 'Design, UX, AI-assisted creative work' },
          { t: 'CUET-UG', d: 'B.Sc. Data Science, B.Com, BA, BBA at central universities' },
        ], 3)}`,
        notes: '[VERIFY] Exam names and patterns are correct as of 2026, but dates and eligibility change every year. Always tell students to check the official sites (nta.ac.in, upsc.gov.in, consortiumofnlus.ac.in).\nNDA (UPSC notification 2026): Army wing = Class 12 in any stream; Navy & Air Force wings = Class 12 with Physics, Chemistry and Maths. Agriculture: ICAR seats are filled through CUET-UG since 2023 (no separate AIEEA-UG).' },

      // ---------- 5. CAREER MATCH ----------
      { sec: 'match', title: 'Career match (live)', time: '8 min', timer: 3, html: `
        ${head('Activity · Sheet side 1', 'Career match: tap your interests')}
        <div class="chips" id="cmChips"></div>
        <div class="cm" id="cmOut"><p class="muted small" style="grid-column:1/-1">Pick 2–3 interests to see matching careers.</p></div>`,
        onShow: el => {
          const chips = el.querySelector('#cmChips'), out = el.querySelector('#cmOut'), on = new Set();
          chips.innerHTML = LTS.interests.map(i => `<button class="chip" data-id="${i.id}">${esc(i.label)}</button>`).join('');
          const draw = () => {
            if (!on.size) { out.innerHTML = '<p class="muted small" style="grid-column:1/-1">Pick 2–3 interests to see matching careers.</p>'; return; }
            const r = LTS.careers.map(c => [c, c.tags.filter(t => on.has(t)).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
            out.innerHTML = r.map(([c, n], k) => `<div class="c" style="animation-delay:${k * 60}ms"><b>${esc(c.name)}</b>${esc(c.stream)} · ${'★'.repeat(n)}</div>`).join('');
          };
          chips.onclick = e => { const b = e.target.closest('.chip'); if (!b) return; b.classList.toggle('on'); b.classList.contains('on') ? on.add(b.dataset.id) : on.delete(b.dataset.id); draw(); };
          draw();
        },
        notes: 'Step 1 (3 min, press T): students tick their interests in the "Career match" box on side 1 and write their top 2 careers.\nStep 2: ask 2–3 volunteers (spin the wheel with "Numbers…" for roll numbers) to call out their interests; click the chips to show matches live.\nThis same tool is on the website (students page) for later, at home or in the computer lab.' },
      { sec: 'match', opt: true, title: 'Pair & share', time: '4 min', timer: 2, html: `
        ${head('Pair & share · 90-min only', 'Tell your neighbour')}
        ${pts(['My top career is <b>…</b> because <b>…</b>', 'One way AI is changing that job is <b>…</b>', 'One skill I need to build is <b>…</b>'])}
        ${timerBox(2, 'Each person speaks for 1 minute. Then swap.')}`,
        notes: 'Press T for a 2-minute timer. Walk around the hall and listen.\nAfter the timer, spin the wheel to pick 2 teams; one student from each shares. Point for a clear answer.' },

      // ---------- 6. SKILLS & PLAN ----------
      { sec: 'plan', title: 'Which prompt is better?', time: '4 min', html: `
        ${head('Quiz · Using AI to learn', 'Which prompt is better?')}
        ${which('explain photosynthesis', 'I am a Class XI student. Explain photosynthesis in 5 simple steps with one everyday example. Then ask me 3 questions to check I understood. Do not give answers until I reply.', 'B', 'It gives <b>who you are</b>, <b>what you need</b>, a <b>format</b>, and makes the AI <b>test you</b> instead of doing the work for you.')}`,
        notes: 'Hands up: A or B? Spin a team to justify. Reveal.\nTeach the 4-part study prompt: Who I am → What I need → Format → Check me. The 10 study prompts on the website follow this pattern (registration is optional).' },
      { sec: 'plan', title: 'My 2-year plan (sheet side 2)', time: '8 min', timer: 5, html: `
        ${head('Activity · Sheet side 2', 'My 2-year plan')}
        <div class="grid g3" style="margin-top:10px">
          <div class="card b"><b class="t">Class XI</b>1 subject to strengthen<br>1 free online course<br>1 club, contest or project</div>
          <div class="card b"><b class="t">Class XII</b>Board-exam focus<br>Entrance exam(s) to prepare<br>1 portfolio piece</div>
          <div class="card b"><b class="t">After XII</b>2 courses / colleges to explore<br>1 person to talk to<br>1 skill to keep growing</div>
        </div>
        ${timerBox(5, 'Fill in the 2-year plan and rate your skills 1–5 on side 2.')}`,
        notes: 'Press T for 5 minutes. Walk around; help students who write vague goals ("study hard") to make them specific ("finish Kaggle Python by January").\nAfter the timer: spin the wheel, 1–2 students read their plan. Point for specific plans.' },
      { sec: 'plan', opt: true, title: 'Free resources', time: '2 min', html: `
        ${head('Start this week · free · 90-min only', 'Free places to learn')}
        ${cards(LTS.resources.map(r => ({ t: esc(r.name), d: `<span class="small">${esc(r.what)}</span>` })), 3)}`,
        notes: 'All links are on the website and on side 2 of the sheet. Recommend ONE to start: Elements of AI (no coding) or Kaggle Learn (if they like coding).' },

      // ---------- 7. ETHICS ----------
      { sec: 'ethics', title: 'Using AI the right way', time: '4 min', html: `
        ${head('Be the generation that uses AI well', 'My AI rules')}
        ${cards([
          { ic: '✍️', t: 'Be honest', d: 'Say when you used AI. Never submit AI work as your own.' },
          { ic: '🔎', t: 'Verify', d: 'Check facts, numbers and names with a real source.' },
          { ic: '🔒', t: 'Protect privacy', d: 'No personal photos, phone numbers or passwords in AI tools.' },
          { ic: '🎭', t: 'Spot deepfakes', d: 'Do not share a shocking video before checking it.' },
          { ic: '🧠', t: 'Think first', d: 'Use AI to learn faster, not to stop thinking.' },
        ], 5)}
        <p class="b" style="margin-top:24px">Sign <b>"My AI promise"</b> on side 2 of your sheet.</p>`,
        notes: 'Keep this short and positive, not a lecture.\nMention deepfakes: one of the myth statements (#6) said a deepfake can be made from a few photos. That is a FACT. So we must check before we share.\nStudents sign the AI promise box on side 2.' },

      // ---------- 8. CLOSE ----------
      { sec: 'close', title: 'Final quiz', time: '1.5 min', html: `
        ${head('Final question · double points', 'Best way to use AI for homework?')}
        ${mcq('', ['Copy the AI answer and submit it', 'Never use AI at all', 'Ask AI to explain, then write it yourself and check facts', 'Ask a friend to copy their AI answer'], 2, 'AI as a <b>tutor</b>, not a ghost-writer. Always check, always in your own words.')}`,
        notes: 'Double points: press the winning team\'s number key twice.\nThen move to the winner slide.' },
      { sec: 'close', title: 'Winners', cls: 'dark', time: '1 min', html: `
        <div class="kick" style="margin-top:40px">Scoreboard</div><h1>And the winning house is…</h1>
        <div id="podium" class="grid g4" style="margin-top:30px"></div>`,
        onShow: el => {
          const t = DeckAPI.teams().map(x => x).sort((a, b) => b.s - a.s);
          el.querySelector('#podium').innerHTML = t.map((x, i) => `<div class="card" style="text-align:center;animation:sIn .5s ${(3 - i) * .5}s both"><span class="ic">${['🏆', '🥈', '🥉', '⭐'][i]}</span><b class="t">${esc(x.n)}</b><span style="font-size:48px;font-weight:800">${x.s}</span></div>`).join('');
        },
        notes: 'The podium reveals from 4th to 1st. Lead a round of applause for every house.' },
      { sec: 'close', title: 'Explore at MIT-WPU', time: '1 min', src: 'Source: mitwpu.edu.in programme pages (checked Dec 2026). Confirm current programmes, eligibility and dates with MIT-WPU Admissions.', html: `
        ${head('Where you could study this', 'Explore at MIT World Peace University, Pune')}
        ${cards([
          { ic: '🤖', t: 'Engineering & CS', d: 'B.Tech CSE (AI & Data Science), B.Sc Data Science & Big Data Analytics, BCA' },
          { ic: '🎨', t: 'Design', d: 'B.Des programmes (product, fashion and more)' },
          { ic: '⚖️', t: 'Law', d: 'BA LLB (Hons) and BBA LLB (Hons)' },
          { ic: '📊', t: 'Management & Commerce', d: 'BBA Business Analytics, BBA Digital Marketing, B.Com' },
          { ic: '🧠', t: 'Liberal Arts & Science', d: 'Psychology, Public Policy, Political Science, English (Hons)' },
          { ic: '🧪', t: 'Health & Pharmacy', d: 'B.Pharm and health science programmes' },
        ], 3)}`,
        notes: 'Keep this to one minute; the talk is about their future, not a sales pitch. Say: "Whichever university you choose, look for courses where AI is built into your subject."\nAdmissions routes (as listed by MIT-WPU): B.Tech via JEE Main / MHT-CET / PERA; Law via CLAT or MIT-WPU CET; Design via UCEED, NID, NIFT or MIT-WPU CET. Hand out any MIT-WPU brochures you carry after the talk, not during it.' },
      { sec: 'close', title: 'Q&A', cls: 'dark', time: '3 min', html: `
        <div class="kick" style="margin-top:120px">Your turn</div><h1 style="font-size:84px">Ask me anything</h1>
        <p class="muted" style="font-size:34px">About AI, careers, streams, exams… or the future.</p>
        <p class="b muted" style="font-size:28px;margin-top:30px">Shy? Write your question on the back of your sheet and hand it in.</p>`,
        notes: 'Take 3–4 questions. If nobody asks, use the spin wheel (W → Numbers…) and ask the student: "Which career from today surprised you?"\nBackup questions you can pose yourself: "Should I choose Science just for AI?" (No: every stream has AI careers.) "Is coding compulsory?" (Helpful, not compulsory; data and AI literacy are.)' },
      { sec: 'close', title: 'Thank you + QR', time: '1.5 min', html: `
        ${head('Keep exploring', 'Thank you, <span data-school></span>!')}
        <div class="grid" style="grid-template-columns:1fr 300px;gap:40px;align-items:center">
          <div>${pts(['All 20 careers, the roadmap and study prompts are on the website', '<b>Earn your MIT-WPU certificate:</b> take the 5-question quiz on the students page (lab or home)', 'Talk to your parents and teachers about your 2-year plan'], false)}
          <p style="margin-top:20px;font-size:26px">Resource Person: <b>Dr. Sanket Salvi</b>, MIT-WPU</p></div>
          <div style="text-align:center"><img src="${A.qrStudents}" alt="QR code to the students page" style="width:280px;border-radius:12px"><div class="small muted">Students page</div></div>
        </div>`,
        notes: 'Leave this slide on while students leave or ask questions. Collect the feedback forms if the school is using paper ones.\nTake a group photo only with the school\'s permission.' },
    ],
  };
})();

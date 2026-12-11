/* Talk C: Aggression Management in School (teacher training, 90 min; St. Mary's School, Gomti Nagar). opt:true slides skipped on the 60-min path (press M). */
(function () {
  const { head, pts, cards, mcq, tf, which, timerBox, esc } = H;
  const A = window.ASSETS;
  const flip = (items, cols = 2) => `<div class="grid g${cols}">${items.map(([f, fd, bk, bd]) => `<div class="b fl"><div class="fi"><div class="fr"><b>${f}</b>${fd || ''}</div><div class="bkf"><b>${bk}</b>${bd || ''}</div></div></div>`).join('')}</div>`;
  const act = (n, min, how) => `<div class="kick" style="color:#c8102e">🎯 Activity ${n} · ${min} · ${how}</div>`;
  const spot = items => `<div class="grid g4" style="gap:14px">${items.map(([d, a], i) => `<div class="card spot" data-a="${a}" style="cursor:pointer;font-size:22px;min-height:150px"><b class="t" style="font-size:20px">Moment ${i + 1}</b>${d}<div class="ans" style="margin-top:8px;font-weight:800;color:#c8102e;visibility:hidden">→ ${a}</div></div>`).join('')}</div>`;
  const spotShow = el => el.querySelectorAll('.spot').forEach(c => c.onclick = () => { const a = c.querySelector('.ans'); a.style.visibility = a.style.visibility === 'visible' ? 'hidden' : 'visible'; });
  const ptsS = items => `<ul class="pts">${items.map(x => `<li class="b" style="font-size:23px;margin:5px 0;line-height:1.3">${x}</li>`).join('')}</ul>`;
  const chk = items => items.map(t => `<div class="chk b"><span class="bx"></span><span>${t}</span></div>`).join('');
  const STORY = `MY CALM BODY · a social story (age 5–6)

Sometimes I feel angry. My face gets hot.
My hands want to hit or bite.
That is a big feeling. Big feelings are okay.

When I feel angry, I can:
  1. Stop and put my hands on my tummy.
  2. Take 3 slow balloon breaths.
  3. Go to the calm corner and hug the cushion.
  4. Say: "I am angry. I need help."

My teacher will help me.
When I am calm, I can play again.
Hitting and biting hurt my friends.
Calm hands keep everyone safe. 🙂

✓ Teacher check: read it with the child when calm, not during an outburst.`;
  window.DECK = {
    id: 'talkC', shortLabel: 'Compact 60-min path (M)', longLabel: 'Full 90-min session (M)',
    sections: [
      { id: 'open', name: '1 · Welcome & energiser', t90: 8, t60: 5 },
      { id: 'why', name: '2 · Understanding aggression', t90: 15, t60: 10 },
      { id: 'prev', name: '3 · Prevent: the calm classroom', t90: 15, t60: 8 },
      { id: 'calm', name: '4 · De-escalate in the moment', t90: 23, t60: 16 },
      { id: 'after', name: '5 · After the storm', t90: 12, t60: 7 },
      { id: 'ai', name: '6 · AI lab', t90: 9, t60: 7 },
      { id: 'close', name: '7 · Law, self-care & close', t90: 8, t60: 7 },
    ],
    slides: [
      { sec: 'open', title: 'Opening video (62 s)', nologo: true, cls: 'vid', time: '1 min', html: `
        <video id="opener" src="talkC_opener.mp4" preload="auto" playsinline style="position:absolute;inset:0;width:100%;height:100%;background:#000;object-fit:contain"></video>
        <div id="opHint" style="position:absolute;left:0;right:0;bottom:60px;text-align:center;color:#fff;font-size:26px;opacity:.85">Press <b>P</b> or click to play the opening video · → to skip</div>`,
        onShow: el => { const v = el.querySelector('video'), h = el.querySelector('#opHint'); v.currentTime = 0; v.onplay = () => h.style.display = 'none'; v.onpause = () => h.style.display = ''; v.onerror = () => { h.innerHTML = 'Video file <b>talkC_opener.mp4</b> not found next to this deck. Press → to continue.'; }; v.onclick = () => v.paused ? v.play() : v.pause(); v.play().catch(() => {}); },
        notes: 'Volume UP. The video plays when the slide opens (or press P / click it).\nIt ends on "Let\'s begin": press → for the title slide.\nAfter it, ask: "Which of those moments have you seen this term?" (hands up, no names).\nKeep talkC_opener.mp4 in the same folder if you run the deck offline.' },
      // ---------- 1. OPEN ----------
      { sec: 'open', title: 'Title', cls: 'dark', time: '1 min', html: `
        <div class="kick" style="margin-top:40px">Teacher Training Programme · Lucknow · December 2026</div>
        <h1 style="font-size:74px;max-width:1080px">Aggression Management in School</h1>
        <p class="muted" style="font-size:32px">From reacting to responding · <span data-school></span></p>
        <div style="position:absolute;left:70px;bottom:80px;font-size:26px">Resource Person: <b>Dr. Sanket Salvi</b><br><span class="muted" style="font-size:21px">Dr. Vishwanath Karad MIT World Peace University, Pune</span></div>`,
        notes: 'Thank the Principal by name. Promise: "In 90 minutes you will leave with a plan for the next time a child explodes in your class: what to do before, during and after."\nPress E to set the school name if needed.' },
      { sec: 'open', title: 'How today works', time: '2 min', html: `
        ${head('Before we start', 'How today works')}
        ${cards([
          { ic: '🧸', t: '4 teams by level', d: 'Pre-primary · Primary · Middle · Senior' },
          { ic: '🎯', t: '15 activities, team points', d: 'Short, hands-on, scored live on the board' },
          { ic: '📄', t: 'One sheet', d: 'Activities on the front, your toolkit on the back' },
          { ic: '🤝', t: 'Safe space', d: 'Share situations without names of children' },
        ], 4)}
        <p class="b" style="margin-top:26px">You will talk more than me today. Think of <b>one child or one moment</b> that challenged you this term. We will come back to it.</p>`,
        notes: 'Seat teachers by the level they mainly teach. Rename teams if needed (double-click in the bottom bar).\nGround rule: no child is named today. Say "a child in Class 4", never the name.' },
      { sec: 'open', title: 'Check-in poll', time: '3 min', html: `
        ${head('Check-in · hands up', 'After a tough day at school, I mostly feel…')}
        <div class="poll" id="poll"></div>
        <p class="b small muted" style="margin-top:8px">Our own state matters: <b>a calm adult is the most powerful tool in the room.</b></p>`,
        onShow: el => {
          const rows = [['😌 Calm and okay'], ['😩 Exhausted'], ['😤 Frustrated or irritated'], ['😟 Worried about a child'], ['🤯 Overwhelmed']];
          const box = el.querySelector('#poll'); const v = rows.map(() => 0);
          const draw = () => { const m = Math.max(5, ...v); box.querySelectorAll('.row').forEach((r, i) => { r.querySelector('.fillb').style.width = (v[i] / m * 100) + '%'; r.querySelector('.n').textContent = v[i]; }); };
          box.innerHTML = rows.map(([l], i) => `<div class="row" data-i="${i}"><b>${l}</b><div class="track"><div class="fillb"></div></div><span class="n">0</span></div>`).join('');
          box.onclick = e => { const r = e.target.closest('.row'); if (r) { v[r.dataset.i]++; draw(); } };
          box.oncontextmenu = e => { const r = e.target.closest('.row'); if (r) { e.preventDefault(); v[r.dataset.i] = Math.max(0, v[r.dataset.i] - 1); draw(); } };
          draw();
        },
        notes: 'Read each option; teachers raise hands; click a bar once per hand.\nAcknowledge honestly: "Exhausted and frustrated are normal. That is exactly why we start with ourselves: children borrow our calm, or our panic."' },
      { sec: 'open', title: 'Stand up if…', time: '3 min', html: `
        ${act(1, '3 min', 'whole room')}<h2>Stand up if…</h2>
        ${pts(['🧍 …a child has hit, bitten or pushed someone in your class this term', '🧍 …a student has shouted back at you or refused to work', '🧍 …you have seen teasing or bullying, in class or online', '🧍 …you have raised your voice and regretted it later', '🧍 …you have felt you had <b>no idea</b> what to do in the moment', '🪑 Sit down if you went home and thought about that child'])}
        <p class="b small muted">Look around: <b>you are not alone.</b> Every level, every teacher.</p>`,
        notes: 'Energiser. Read each line (→); teachers stand, look around, sit. Keep it light and fast.\nAfter the last line: "Every hand in this room has been there. Today is about what to do next time." Ask one teacher per level team for a one-line example, without names.' },

      // ---------- 2. UNDERSTANDING ----------
      { sec: 'why', title: 'Section: Understanding', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 2</div><h1 style="font-size:80px">Behaviour is communication</h1><p class="muted">What is the child trying to tell us?</p>`,
        notes: 'Key reframe of the session: "Not: what is wrong with this child? But: what is happening for this child?"' },
      { sec: 'why', title: 'Iceberg detectives', time: '6 min', timer: 4, html: `
        ${act(2, '6 min', 'level teams')}<h2>Iceberg detectives: what is under the water?</h2>
        ${cards([
          { ic: '🧸', t: 'Pre-primary', d: '<span class="small">Since her baby brother was born, a 4-year-old bites and snatches toys every afternoon.</span>' },
          { ic: '🎒', t: 'Primary', d: '<span class="small">A Class 4 boy tears his worksheet and kicks the bench whenever reading time starts.</span>' },
          { ic: '📱', t: 'Middle', d: '<span class="small">A Class 7 girl, quiet all year, suddenly starts fights in the corridor and is often on her phone.</span>' },
          { ic: '🎧', t: 'Senior', d: '<span class="small">A Class 11 topper shouts at classmates and slams his desk in the weeks before the exams.</span>' },
        ], 4)}
        ${timerBox(4, 'Take your level\'s case card. Write <b>3 possible reasons under the water</b> in box 1 of your sheet, then <b>one thing you would do tomorrow</b>.')}`,
        notes: 'Press T (4 minutes). Everyone writes in box 1 of the session sheet; the team agrees on its best 3.\nThen one reporter per team, 30 seconds each. Point (1–4) for a reason that goes beyond "bad behaviour" and for a practical step.\nPossible reasons: jealousy, loss of attention (pre-primary); reading difficulty, shame (primary); bullying or online harassment, home change (middle); exam fear, family pressure, no sleep (senior).\nNext slide: the iceberg as the debrief.' },
      { sec: 'why', title: 'The anger iceberg', time: '2 min', html: `
        ${head('The anger iceberg', 'What we see is only the tip')}
        <div class="ice"><div class="sky"></div>
          <div class="tip"><b>What we see</b>Hitting · shouting · biting · threats · throwing · defiance</div>
          <div class="wl">≈ waterline</div>
          <div class="under">
            ${[['Fear', 'of failing, of being hurt'], ['Shame', 'embarrassed in front of peers'], ['Body needs', 'hunger, poor sleep, illness'], ['Home stress', 'conflict, loss, new sibling'], ['Learning difficulty', 'cannot read the task'], ['Being bullied', 'hurt kids hurt others'], ['Sensory overload', 'noise, crowding, heat'], ['Need for control', 'or for attention and belonging']].map(([t, d]) => `<div class="b"><b>${t}</b>${d}</div>`).join('')}
          </div>
        </div>`,
        notes: 'Debrief of Activity 2: reveal the layers (→) and tick the ones the teams already found.\nKey line: "We cannot fix the tip without looking under the water."' },
      { sec: 'why', title: 'Flipped lid: the brain under stress', time: '3 min', html: `
        ${act(3, '3 min', 'everyone, with one hand')}<h2>"Flipped lid": make the hand model</h2>
        ${cards([
          { ic: '🧠', t: 'Thinking brain', d: 'Reasoning, rules, consequences. <b>Goes offline</b> when a child is flooded.' },
          { ic: '❤️', t: 'Emotional brain', d: 'Alarm system. Reads <b>your tone and face</b> before your words.' },
          { ic: '🦎', t: 'Survival brain', d: 'Fight, flight or freeze. Hitting and running are survival moves.' },
        ], 3)}
        <p class="b" style="margin-top:24px;font-size:36px">So: <b>connect before you correct.</b> Calm first, lesson later.</p>`,
        notes: 'EVERYONE does this with you. Dr. Dan Siegel\'s hand model: thumb folded in (emotional brain), fingers over it (thinking brain). When the fingers lift up, the "lid flips": the child cannot think, so lectures do not work. Your calm voice helps them bring the lid back down.\nFor seniors: the same is true for adults, including us when we shout.' },
      { sec: 'why', title: 'Myth or fact', time: '3 min', html: `
        ${act(4, '3 min', 'thumbs up = fact, thumbs down = myth')}<h2>Myth or fact?</h2>
        ${tf([
          { s: 'An aggressive child is simply a badly behaved child.', fact: false, why: 'Aggression is usually a sign of an unmet need or a skill not yet learnt.' },
          { s: 'A calm, low adult voice helps a child calm down.', fact: true, why: 'Children "borrow" an adult\'s calm: this is co-regulation.' },
          { s: 'A forced public apology right away solves the problem.', fact: false, why: 'It adds shame. Repair works better privately, once the child is calm.' },
          { s: 'Physical punishment is fine if the parents agree.', fact: false, why: 'It is prohibited by Section 17 of the RTE Act, whatever parents say.' },
        ])}`,
        notes: 'Teams vote with thumbs up (fact) or down (myth). Reveal one at a time; a point per correct team.\nOn the last one, be clear and kind: many of us grew up with it, but it is now against the law and does not teach the skill we want.' },
      { sec: 'why', title: 'Research: does punishment work?', time: '2.5 min', src: 'Sources: Gershoff E.T. & Grogan-Kaylor A. (2016), Spanking and child outcomes: Old controversies and new meta-analyses, Journal of Family Psychology 30(4), 453–469; NCPCR (2012), Eliminating Corporal Punishment in Schools (survey of 2009–10).', html: `
        ${head('📚 Research report', 'Does punishment work? 50 years of research')}
        <div class="grid g2" style="margin-top:10px">
          <div class="card b" style="font-size:21px"><b class="t">🌍 Meta-analysis · 75 studies · 160,927 children</b><div class="big counter" data-count="13" data-post=" of 17" style="font-size:64px;color:#b3261e">0</div>outcomes were significantly <b>worse</b> for children who were spanked: more aggression, antisocial behaviour and mental-health problems, lower self-esteem. <b>No</b> outcome improved.<div class="small muted">Gershoff & Grogan-Kaylor, 2016</div></div>
          <div class="card b" style="font-size:21px"><b class="t">🇮🇳 NCPCR survey · 6,632 children · 7 states</b><div class="big" style="font-size:64px;color:#b3261e">99.86%</div>reported some form of punishment at school: <b>75%</b> hit with a cane, <b>69%</b> slapped, <b>81%</b> told they were "not capable of learning".<div class="small muted">NCPCR, survey of 2009–10</div></div>
        </div>
        <p class="b" style="margin-top:10px;font-size:24px">Punishment stops behaviour for a moment and teaches that <b>power wins</b>. The law now forbids it (RTE Sec. 17).</p>`,
        notes: 'Keep it factual, not accusatory: most of us grew up with this. Ask: "When you were punished as a child, what did you learn?" (usually: to hide, to fear, not to repeat in front of that teacher).\nThe NCPCR survey found punishment in government, central and private schools alike, and even among 3–5 year olds.\nIf asked: the meta-analysis was on parental spanking (open-handed hit); school physical punishment shows the same pattern in other studies.' },
      { sec: 'why', opt: true, title: 'Stress behind behaviour', time: '3 min', src: 'Source: NCERT Manodarpan, Mental Health and Well-being of School Students: A Survey (2022), Classes 6–12.', html: `
        ${head('90-min only · what students told NCERT', 'The stress under the surface')}
        <div class="grid g3" style="margin-top:18px;text-align:center">
          <div class="card b"><div class="big counter" data-count="379" data-post="K" style="font-size:84px">0</div><b class="t">students surveyed (Classes 6–12)</b></div>
          <div class="card b"><div class="big counter" data-count="81" data-post="%" style="font-size:84px">0</div><b class="t">named studies, exams and results as a main cause of anxiety</b></div>
          <div class="card b"><div class="big counter" data-count="33" data-post="%" style="font-size:84px;color:#5d6470">0</div><b class="t">give in to peer pressure most of the time</b></div>
        </div>
        <p class="b" style="margin-top:22px">Anxiety often comes out as <b>anger</b>, especially in older students.</p>`,
        notes: 'NCERT\'s 2022 survey (3.79 lakh students, 36 states/UTs): satisfaction with school life falls from middle to secondary classes; exam anxiety is the top stressor.\nLink: an irritable Class 10 student before boards may be anxious, not rude.' },
      // ---------- 3. PREVENT ----------
      { sec: 'prev', title: 'Section: Prevent', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 3</div><h1 style="font-size:80px">The calm classroom</h1><p class="muted">Most aggression is prevented long before it starts</p>`,
        notes: '"80% of this work happens when nothing is going wrong."' },
      { sec: 'prev', title: 'Three tiers of support', time: '1.5 min', src: 'Model: School-wide Positive Behavioral Interventions and Supports (PBIS); randomised trial in 37 Maryland primary schools: Bradshaw, Mitchell & Leaf (2010); Bradshaw, Waasdorp & Leaf (2012), Pediatrics.', html: `
        ${head('Support at three levels', 'Every child, some children, a few children')}
        <div class="tiers">
          <div class="b" style="background:#c8102e;width:420px"><b>A few</b>Individual plan with counsellor and parents</div>
          <div class="b" style="background:#a3283a;width:700px"><b>Some</b>Check-ins, small-group skills, calm-corner plan</div>
          <div class="b" style="background:#7a1f2b;width:1000px"><b>Every child</b>Routines, relationships, clear expectations, emotion words</div>
        </div>`,
        notes: 'Build from the top (→ three times). Point to the base: "If the base is strong, the top stays small."' },
      { sec: 'prev', title: '5 daily habits', time: '3 min', html: `
        ${head('Prevention you can start tomorrow', '5 habits of a calm classroom')}
        ${cards([
          { ic: '🚪', t: 'Greet at the door', d: 'Name, smile, a quick check of mood' },
          { ic: '🗓️', t: 'Predictable routines', d: 'Visual schedule; warn before changes' },
          { ic: '⏱️', t: '2 × 10', d: '2 minutes a day for 10 days with a hard-to-reach child, about anything but studies' },
          { ic: '🛋️', t: 'Calm corner', d: 'A cushion, a timer, breathing cards: a choice, not a punishment' },
          { ic: '💬', t: 'Name feelings', d: '"You look frustrated." Teach words for feelings' },
        ], 5)}`,
        notes: 'Ask each team which habit fits their level best. The 2×10 idea is a widely used relationship strategy: brief, regular, non-academic conversations with one child.\nFor seniors, "calm corner" becomes "step outside for 2 minutes with permission".' },
      { sec: 'prev', title: 'Research: small habits, big effects', time: '2.5 min', src: 'Sources: Cook C.R. et al. (2018), Positive Greetings at the Door, Journal of Positive Behavior Interventions 20(3), 149–159 (randomised trial, 10 classrooms, 203 students); Durlak J.A. et al. (2011), Child Development 82(1), 405–432.', html: `
        ${head('📚 Research report', 'Small habits, big effects')}
        <div class="grid g2" style="margin-top:10px">
          <div class="card b" style="font-size:20px"><b class="t">🚪 Greeting at the door · randomised trial</b>Teachers greeted each student by name with a word of encouragement.<div style="display:flex;gap:26px;margin-top:8px"><div><div class="big counter" data-count="20" data-pre="+" data-post="%" style="font-size:60px;color:#1f7a4a">0</div><span class="small">time on task<br>(≈ 12 extra minutes per hour)</span></div><div><div class="big counter" data-count="12" data-pre="−" data-post="%" style="font-size:60px;color:#1f7a4a">0</div><span class="small">disruptive behaviour</span></div></div><div class="small muted">Cook et al., 2018 · 10 classrooms, 203 students</div></div>
          <div class="card b" style="font-size:20px"><b class="t">💛 Social-emotional learning · 213 programmes</b>270,034 students (KG–Class 12) taught feelings, self-control and getting along:<div class="big counter" data-count="11" data-pre="+" style="font-size:60px;color:#1f7a4a;margin-top:8px">0</div><span class="small">percentile points in <b>academic achievement</b>, plus fewer conduct problems and less emotional distress</span><div class="small muted">Durlak et al., 2011 · meta-analysis</div></div>
        </div>
        <p class="b" style="margin-top:8px;font-size:24px"><b>Time spent on relationships comes back as learning time.</b></p>`,
        notes: 'The greeting study (Cook et al., 2018) randomly assigned teachers; greeting at the door cost nothing and took seconds per student.\nDurlak et al. (2011) is the largest review of school social-emotional learning programmes.\nAsk: "Who already greets at the door? What do you notice?"' },
      { sec: 'prev', title: 'Standard methods used worldwide', time: '2 min', html: `
        ${head('📐 Standard methods', 'Six evidence-based approaches: today\'s tools come from these')}
        <div class="grid g3" style="gap:12px">
          ${[['🏫', 'PBIS / MTSS', 'School-wide: teach and reward expected behaviour; 3 tiers of support (every child, some, a few).', 'USA · thousands of schools; Maryland trial'],
             ['🎲', 'Good Behavior Game', 'Classroom teams earn rewards for following a few clear rules together.', 'Barrish et al., 1969 · Baltimore trials'],
             ['📈', 'Acting-out cycle', 'The 7-phase escalation curve: a different response for each phase.', 'Colvin & Scott, 2014'],
             ['🧩', 'Collaborative & Proactive Solutions', '"Kids do well if they can": find the lagging skill and the unsolved problem, then solve it with the child.', 'Ross Greene · The Explosive Child'],
             ['🤝', 'Restorative practices', 'Circles and repair conversations instead of only punishment.', 'RAND trial, Pittsburgh, 2015–17'],
             ['🛡️', 'Whole-school anti-bullying', 'KiVa, Olweus: train bystanders, supervise hotspots, clear consequences.', 'Finland · Norway · 100+ evaluations']].map(([i, t, d, r]) => `<div class="card b" style="font-size:20px;padding:12px 14px"><b class="t" style="font-size:22px">${i} ${t}</b>${d}<div class="small muted" style="margin-top:4px">${r}</div></div>`).join('')}
        </div>`,
        notes: 'Map to today: the 3 tiers slide = PBIS; the team points game = a mini Good Behavior Game; the escalation curve = Colvin\'s acting-out cycle; "behaviour is communication" and the iceberg = CPS; the 5 questions = restorative practice; the Anti-Bullying Committee = whole-school anti-bullying.\nNone of these is magic: all of them work only when the whole staff applies them consistently.' },
      { sec: 'prev', title: 'Case study: the Good Behavior Game', time: '2.5 min', src: 'Sources: Kellam S.G. et al. (2008), Drug and Alcohol Dependence 95S, S5–S28; Petras H. et al. (2008), Drug and Alcohol Dependence 95S, S45–S59; Wilcox H.C. et al. (2008), on suicide attempts; NIDA Notes (2010).', html: `
        ${head('🔎 Case study · Baltimore, USA', 'A classroom game, followed for 20 years')}
        <div class="grid" style="grid-template-columns:1.1fr 1fr;gap:22px">
          <div>${ptsS(['<b>1985:</b> 19 Baltimore schools; first-grade classes randomly chosen to play the Good Behavior Game for 2 years', '<b>How:</b> the class is split into teams; each team that keeps a few clear rules (raise your hand, stay in your seat, be kind) earns a small reward', '<b>By young adulthood</b>, the most aggressive, disruptive boys who played it had fewer drug and alcohol disorders, less antisocial personality disorder and fewer suicide attempts'])}</div>
          <div class="card b" style="background:#e3f3ea;font-size:20px"><b class="t" style="color:#1f7a4a">Try it in your class</b>1. 3–4 teams, 3 simple rules on the board<br>2. Play for 10 minutes at first, then longer<br>3. A team loses a point only for a rule broken; all teams that stay above the line win<br>4. Reward: a sticker, first in line, 2 minutes of free time<br><span class="small muted">You have been playing it today: the team scoreboard!</span></div>
        </div>`,
        notes: 'This is one of the best-studied classroom methods in the world. The striking finding: a simple first-grade game changed outcomes 15–20 years later, especially for the most aggressive boys.\nThe "win" is shared: every team that keeps the rules wins, so it builds peer support for calm behaviour rather than competition.\nPre-primary and primary teachers can start on Monday.' },
      { sec: 'prev', opt: true, title: 'Feeling words by age', time: '3 min', html: `
        ${head('90-min only · teach the words', 'Feeling words by age')}
        ${cards([
          { t: '🧸 Pre-primary', d: 'happy · sad · angry · scared (with faces)' },
          { t: '🎒 Primary', d: 'frustrated · worried · left out · jealous' },
          { t: '📱 Middle', d: 'embarrassed · overwhelmed · betrayed · nervous' },
          { t: '🎧 Senior', d: 'pressured · disrespected · hopeless · resentful' },
        ], 4)}`,
        notes: 'A child who can say "I am frustrated" needs to hit less. Ask: "Which word would help a child in your class most?"' },
      { sec: 'prev', opt: true, title: 'Which rule is better?', time: '1.5 min', html: `
        ${head('Quiz · team points', 'Which class rule works better?')}
        ${which('No fighting! No shouting! No bad words!', 'In our class we keep hands and words safe. When we feel upset, we can use the calm corner or ask for a break.', 'B', 'B tells children <b>what to do</b>, not only what not to do, and gives a <b>safe way out</b> when feelings are big.', 'Rule')}`,
        notes: 'Teams vote; reveal.' },
      { sec: 'prev', title: 'Rule rewrite', time: '5 min', timer: 3, html: `
        ${act(5, '5 min', 'level teams')}<h2>Rule rewrite: from "No…" to "We…"</h2>
        <div class="grid g2">
          <div class="card b" style="background:#fbe5e5"><b class="t" style="color:#b3261e">Rewrite these</b>"No hitting!"<br>"No shouting in class!"<br>"Don't touch other people's things!"<br>"No phones!" <span class="small muted">(seniors)</span></div>
          <div class="card b" style="background:#e3f3ea"><b class="t" style="color:#1f7a4a">Example</b>"No hitting!" →<br><b>"We keep our hands safe. When we are angry, we can squeeze the cushion or ask for help."</b></div>
        </div>
        ${timerBox(3, 'In <b>box 2</b>, rewrite <b>two</b> rules for <b>your</b> age group: say what to do, and give a safe way out. Pre-primary: add a picture idea.')}`,
        notes: 'Press T (3 minutes). Box 2 of the session sheet.\nEach team reads its best rule aloud; the room claps for the one they would put on their wall tomorrow. Point to the winner.' },

      // ---------- 4. DE-ESCALATE ----------
      { sec: 'calm', title: 'Section: De-escalate', cls: 'dark', time: '0.5 min', html: `
        <div class="kick" style="margin-top:150px">Part 4</div><h1 style="font-size:80px">In the moment</h1><p class="muted">Your calm is contagious. So is your panic.</p>`,
        notes: '"Now the hard part: the moment it happens."' },
      { sec: 'calm', title: 'The escalation curve', time: '3 min', src: 'Model: the acting-out cycle, Colvin G. & Scott T.M. (2014), Managing the Cycle of Acting-Out Behavior in the Classroom, 2nd ed., Corwin.', html: `
        ${head('Know the stage, choose the move', 'The escalation curve')}
        <div class="curve b" data-onin="draw" style="height:190px"><svg width="1140" height="190" viewBox="0 0 1140 190"><path class="c" d="M 20 170 C 150 170, 220 160, 300 130 S 450 40, 560 18 S 700 60, 780 120 S 980 172, 1120 170"/></svg></div>
        <div class="grid" style="grid-template-columns:repeat(7,1fr);gap:10px;margin-top:4px">
          ${[['Calm', 'Notice and praise'], ['Trigger', 'Remove or reduce it'], ['Agitation', 'Name the feeling, offer a break'], ['Acceleration', 'Few words, two choices, space'], ['Peak', 'Safety first: clear others, get help'], ['De-escalation', 'Stay quiet, low voice, no lecture'], ['Recovery', 'Reconnect, then repair']].map(([t, d]) => `<div class="card b" style="font-size:19px;padding:12px 10px;text-align:center"><b class="t" style="font-size:22px">${t}</b>${d}</div>`).join('')}
        </div>`,
        notes: 'First → draws the curve; then each stage card appears.\nKey teaching: the earlier you act, the easier it is. At the peak, the only goal is safety; teaching happens at recovery.\nAsk: "At which stage do we usually step in? Usually at the peak, when it is hardest."' },
      { sec: 'calm', title: 'Stage spotting', time: '5 min', html: `
        ${act(6, '5 min', 'teams show 1–7 fingers')}<h2>Stage spotting: which stage is this?</h2>
        ${spot([['Arjun drums his pen, sighs loudly and mutters "this is stupid".', '3 · Agitation'], ['The bell rings early and the PT period is cancelled.', '2 · Trigger'], ['Meera is crying quietly in the corner after the fight, exhausted.', '6 · De-escalation'], ['Kabir shoves a chair and shouts "Try and make me!"', '4 · Acceleration'], ['A punch is thrown; a child is on the floor.', '5 · Peak: safety first'], ['Next morning, Sana is calm and helps you hand out books.', '7 · Recovery: now repair'], ['The class is settled and working on the activity.', '1 · Calm: notice and praise'], ['Riya grips the desk; her face is red; she will not answer.', '3–4 · Agitation → acceleration']])}
        <p class="small muted" style="margin-top:10px">1 Calm · 2 Trigger · 3 Agitation · 4 Acceleration · 5 Peak · 6 De-escalation · 7 Recovery · click a card to reveal</p>`,
        onShow: spotShow,
        notes: 'Read a moment aloud. On "3-2-1", every team holds up fingers for the stage. Click the card to reveal. Point to each team that is right.\nAfter each reveal, ask: "So what is your move at this stage?" (see the curve). The names are invented.' },
      { sec: 'calm', title: 'The CALM toolkit', time: '3 min', html: `
        ${act(7, '3 min', 'everyone stands')}<h2>Try it now: body, voice, words</h2>
        ${cards([
          { ic: '🧍', t: 'Body', d: 'Stand side-on, at an arm\'s length or more, at eye level; open hands' },
          { ic: '🔉', t: 'Voice', d: 'Low, slow, few words. Pause. Silence is allowed.' },
          { ic: '💬', t: 'Words', d: '"I can see you\'re angry." "You can sit here or by the window."' },
          { ic: '🚫', t: 'Avoid', d: 'Shouting, threats, sarcasm, touching, public shaming, arguing back' },
        ], 4)}`,
        notes: 'Everyone stands and faces a partner. Call out: "Face-to-face, point, and say loudly: Sit down NOW!" Then: "Side-on, an arm\'s length away, palms open, low and slow: You can sit here or by the window." Ask: "Which one did your body prefer?"\nTwo choices, both acceptable to you, give the child a feeling of control without a power struggle.' },
      { sec: 'calm', opt: true, title: 'Which response is better?', time: '2 min', html: `
        ${head('Quiz · team points', 'A Class 7 student throws his notebook: "I hate this class!"')}
        ${which('"How dare you! Pick that up right now and get out of my class!"', '(quietly, side-on) "I can see you\'re really frustrated. Take a minute. You can sit here or by the window, your choice. We\'ll talk when you\'re ready."', 'B', 'B names the feeling, lowers the heat, offers <b>two choices</b> and delays the talk until the <b>thinking brain</b> is back.', 'Response')}`,
        notes: 'Teams vote. Then ask: "What about the notebook and the rest of the class?" Answer: keep teaching the others; the notebook and the talk come later, privately.' },
      { sec: 'calm', title: 'Flip the phrase', time: '5 min', timer: 3, html: `
        ${act(8, '5 min', 'level teams race · sheet box 3')}<h2>Flip the phrase: make it calm</h2>
        ${flip([
          ['"Calm down!"', '', 'Try', '"I can see you\'re upset. I\'m here."'],
          ['"Why are you always like this?"', '', 'Try', '"Something\'s hard today. Want to tell me?"'],
          ['"Wait till I call your parents!"', '', 'Try', '"Let\'s sort this out together first."'],
          ['"Everyone, look at him!"', '', 'Try', '(privately) "Come and stand with me for a minute."'],
          ['"Stop crying, you\'re not a baby."', '', 'Try', '"It\'s okay to feel sad. Take a breath with me."'],
          ['"Get out of my class!"', '', 'Try', '"Take 2 minutes by the door, then come back."'],
        ], 3)}`,
        notes: 'Press T (3 minutes). Everyone writes calm versions in box 3 of the session sheet; the team picks its best. Then read them out phrase by phrase, and press → to flip the card to a model answer. A point to the calmest, most natural version each round (not the longest!).' },
      { sec: 'calm', title: 'Role-play cards', time: '9 min', timer: 3, html: `
        ${act(9, '9 min', 'groups of three, 3 rounds · observer uses box 4')}<h2>Role-play: child · teacher · observer</h2>
        ${flip([
          ['🧸 Pre-primary', '<span class="small">A 4-year-old bites a friend who took her toy.</span>', 'Pre-primary · try this', '<span>Calm voice, kneel, "Biting hurts. You wanted the toy." Comfort the friend first. Offer a calm-down cushion.</span>'],
          ['🎒 Primary', '<span class="small">A Class 3 boy pushes another in the lunch line and cries.</span>', 'Primary · try this', '<span>Separate gently, "You look upset. Come stand with me." Check the hurt child. Talk after lunch.</span>'],
          ['📱 Middle', '<span class="small">A Class 7 girl shouts back when asked to stop talking.</span>', 'Middle · try this', '<span>Don\'t argue publicly. "Let\'s talk after class." Continue teaching. Private, calm conversation later.</span>'],
          ['🎧 Senior', '<span class="small">A Class 11 student slams the desk after a low test score.</span>', 'Senior · try this', '<span>"That score really hurts, I get it. Step out for 2 minutes and come back." Review the test together later.</span>'],
        ], 2)}`,
        notes: 'Groups of three: child, teacher, observer (with the checklist in box 4 of the session sheet). Press T: 3 minutes per round, then rotate roles, 3 rounds. The observer gives one "glow" and one "grow" after each round.\nThen press → to flip each card and compare their response with the suggestion. Spin the wheel (W) for 1–2 pairs to show their role-play. Points for calm voice, few words and choices.' },
      { sec: 'calm', title: 'Observer checklist', time: '0.5 min', html: `
        ${head('For the observer', 'Did the teacher…')}
        ${chk(['Stand side-on, at a safe distance, at eye level?', 'Use a low, slow voice and few words?', 'Name the feeling? ("You look really frustrated.")', 'Offer two acceptable choices?', 'Avoid threats, sarcasm and an audience?', 'Plan the talk for later, when the child is calm?'])}`,
        notes: 'Show this during the role-play rounds. The same checklist is box 4 of the session sheet.' },
      { sec: 'calm', title: 'Safety first', time: '1.5 min', html: `
        ${head('When it becomes unsafe', 'Safety first: you are not alone')}
        ${pts(['Move other children away: "Everyone, line up by the door with me."', 'Send a reliable student or use the intercom: get a second adult', 'Remove dangerous objects only if it is safe to do so', 'Never restrain or hit a child: use space and time', 'Afterwards: inform the Principal and counsellor, record what happened'])}`,
        notes: 'Agree a school-wide signal (a code word or card) to call for help. Ask the Principal whether one exists; if not, suggest it.' },

      // ---------- 5. AFTER ----------
      { sec: 'after', title: 'Restorative questions', time: '2 min', html: `
        ${head('After the storm, when everyone is calm', '5 restorative questions')}
        ${cards([
          { ic: '1', t: 'What happened?', d: 'Listen first' },
          { ic: '2', t: 'What were you thinking or feeling?', d: 'Find the need' },
          { ic: '3', t: 'Who was affected, and how?', d: 'Build empathy' },
          { ic: '4', t: 'What do you need now?', d: 'Support, not only blame' },
          { ic: '5', t: 'What can we do to make it right?', d: 'Repair and a plan for next time' },
        ], 5)}`,
        notes: 'These questions replace "Why did you do that?" (which children cannot answer when ashamed). For pre-primary: use pictures and two choices ("Can we give her the toy back or draw her a sorry card?").' },
      { sec: 'after', title: 'Restorative pairs', time: '5 min', timer: 4, html: `
        ${act(10, '5 min', 'pairs')}<h2>Practise the repair conversation</h2>
        <div class="card b" style="font-size:28px"><b class="t">The situation</b>Yesterday, in the lunch line, Dev pushed Ishaan, who fell and scraped his knee. Today both are calm.</div>
        ${timerBox(4, 'One plays Dev, one the teacher. Use the <b>5 questions</b> in <b>box 5</b>, in order. Swap after 2 minutes: the second teacher talks to Ishaan, the child who was hurt.')}`,
        notes: 'Press T (4 minutes). The questions are on the previous slide and in box 5 of the sheet. Then ask 2 pairs: "What did the child need?" The names are invented.' },
      { sec: 'after', opt: true, title: 'Record it right', time: '2 min', html: `
        ${act(11, '2 min', 'team vote')}<h2>Which incident note would help most?</h2>
        ${which('Rohan is very aggressive and rude as always. He hit Aman again today. He never listens.', '11:40, maths. When asked to start the worksheet, Rohan said "I can\'t do this", tore the sheet and pushed Aman\'s desk. I moved Aman, gave Rohan two choices; he sat by the window and calmed in 5 minutes. Spoke to him at lunch. Parents informed.', 'B', 'B records <b>facts</b>: time, trigger, behaviour, what you did and what worked. A records <b>labels</b> that follow a child for years.', 'Note')}`,
        notes: 'Teams vote. Ask: "What is the likely trigger in note B?" (a task he finds too hard). The names are invented.' },
      { sec: 'after', title: 'Case study: restorative practices', time: '2 min', src: 'Source: Augustine C.H. et al. (2018), Can Restorative Practices Improve School Climate and Curb Suspensions? RAND Corporation, RR-2840 (randomised trial, 44 schools, Pittsburgh Public Schools, 2015–17).', html: `
        ${head('🔎 Case study · Pittsburgh, USA', 'Restorative practices: an honest scorecard')}
        <p class="b" style="font-size:24px;margin:4px 0 10px">44 schools randomly split: 22 trained in restorative practices, 22 as usual. RAND studied them for two years.</p>
        <div class="grid g2">
          <div class="card b" style="background:#e3f3ea"><b class="t" style="color:#1f7a4a">✓ What improved</b>Fewer suspensions, especially in primary classes<br>Smaller gaps between student groups<br>Teachers reported a better school climate</div>
          <div class="card b" style="background:#fbe5e5"><b class="t" style="color:#b3261e">✗ What did not</b>No drop in middle-school suspensions<br>No drop for violent incidents<br>No gain in academic results</div>
        </div>
        <p class="b" style="margin-top:10px;font-size:24px"><b>Lesson:</b> repair helps, but it is one tool, not a magic fix. It works best with training and consistency.</p>`,
        notes: 'This is why we look at research honestly: evidence tells us what to expect. Restorative questions are excellent for primary classes and for relationships; serious or violent incidents still need clear consequences, the Principal and, where needed, the counsellor.' },
      { sec: 'after', opt: true, title: 'Case study: KiVa anti-bullying', time: '2 min', src: 'Sources: Gaffney H., Ttofi M.M. & Farrington D.P. (2019), Aggression and Violent Behavior 45, 111–133; Kärnä A. et al. (2011), KiVa trial, Child Development; Bowes L. et al. (2024), KiVa UK cluster-randomised trial, 118 schools, Cambridge University Press.', html: `
        ${head('🔎 Case study · Finland → 25+ countries', 'Bullying: the bystanders hold the key')}
        <div class="grid" style="grid-template-columns:1fr 1fr;gap:22px">
          <div>${ptsS(['<b>KiVa</b> (Finland, from 2007): lessons for the whole class, role-plays for <b>bystanders</b>, and a team that handles each case', 'Randomised trials found less bullying and victimisation; a 2024 UK trial in 118 schools (11,000+ children) found lower victimisation', 'Bullies lose their <b>audience</b>, so bullying loses its reward'])}</div>
          <div class="card b" style="text-align:center"><b class="t">100 evaluations worldwide</b><div class="big counter" data-count="20" data-pre="−" data-post="%" style="font-size:64px;color:#1f7a4a">0</div>bullying<div class="big counter" data-count="16" data-pre="−" data-post="%" style="font-size:64px;color:#1f7a4a">0</div>being bullied<div class="small muted">Gaffney, Ttofi & Farrington, 2019 (about 19–20% and 15–16%)</div></div>
        </div>`,
        notes: 'Link to CBSE Circular Acad-17/2015: every school\'s Anti-Bullying Committee is the "team that handles each case".\nPractical step for Monday: teach the class what a good bystander does: do not laugh, stand with the target, tell an adult.' },
      { sec: 'after', title: 'Record, inform, refer', time: '2 min', html: `
        ${head('Follow-up', 'Record · inform · refer')}
        <div class="grid g3">
          <div class="card b"><b class="t">📝 Record</b>What happened, before and after, what you did. Facts, not labels.</div>
          <div class="card b"><b class="t">📞 Inform</b>Parents calmly, with a plan, not a complaint. Class teacher and coordinator.</div>
          <div class="card b"><b class="t">🚩 Refer at once</b>Talk of self-harm, signs of abuse, weapons, repeated bullying → Principal and counsellor the same day.</div>
        </div>`,
        notes: 'If a child discloses abuse, listen, do not investigate, and report as per school policy and the law (POCSO requires reporting suspected sexual abuse).\nBullying goes to the school\'s Anti-Bullying Committee (CBSE Circular Acad-17/2015).' },

      // ---------- 6. AI ----------
      { sec: 'ai', title: 'AI as a planning partner', time: '2 min', html: `
        ${head('AI as a planning partner, never with names', 'One prompt, ready to use')}
        <div class="pm">Act as an experienced early-years counsellor.
<span class="b"><span class="tag" style="background:#c8102e">T</span>Write a short social story for a 5-year-old who bites when angry.</span>
<span class="b"><span class="tag" style="background:#d98a00">C</span>Simple English with 3 Hindi words, calm corner in our class, no names.</span>
<span class="b"><span class="tag" style="background:#1f5fae">F</span>8–10 short lines, a positive ending, one breathing step.</span></div>
        <p class="b small muted" style="margin-top:14px">Also useful: role-play scripts for practice, a calm message to parents, a behaviour-support plan draft using a code (S14), not a name.</p>`,
        notes: 'Builds the prompt line by line. Ask teachers to try it on their phones if they have internet (any free AI chat).' },
      { sec: 'ai', opt: true, title: 'Sample AI output', time: '3 min', html: `
        ${head('Sample output (90-min only)', 'The result in seconds, checked by you')}
        <div class="b tw" data-onin="type" data-speed="8" data-text="${esc(STORY).replace(/"/g, '&quot;')}"></div>`,
        notes: 'The social story types itself out (pre-written sample, offline). Ask the pre-primary team: what would you change for your children?' },
      { sec: 'ai', opt: true, title: 'Safe or not?', time: '1.5 min', html: `
        ${act(12, '1.5 min', 'team vote')}<h2>Which prompt is safe to type?</h2>
        ${which('Write a behaviour plan for Aarav Mehta of 5B, whose parents are divorcing; he has ADHD and hits classmates.', 'Write a behaviour plan for student S14 (Class 5) who hits classmates when frustrated during group work. Include triggers, prevention and calm-down steps.', 'B', 'A shares a <b>name, class, family situation and a diagnosis</b>. B uses a <b>code</b> and only what the plan needs. Never put a child\'s personal details into an AI tool.')}`,
        notes: 'Teams vote. Ask: "Which details in A were not needed at all?" All of them. The name is invented.' },
      { sec: 'ai', title: 'AI lab', time: '6 min', timer: 5, html: `
        ${act(13, '6 min', 'one phone per team')}<h2>AI lab: try it for your level</h2>
        ${cards([
          { ic: '🧸', t: 'Pre-primary', d: '<span class="small">Write a 6-line rhyme in simple English and Hindi that teaches 4-year-olds to use "gentle hands" when angry.</span>' },
          { ic: '🎒', t: 'Primary', d: '<span class="small">Give me 5 two-minute calm-down activities for Class 3 that need no materials.</span>' },
          { ic: '📱', t: 'Middle', d: '<span class="small">Write a 1-minute role-play for Class 7 about responding to a mean message in a group chat.</span>' },
          { ic: '🎧', t: 'Senior', d: '<span class="small">Write 5 reflection questions for a Class 11 student after an angry outburst before exams. Supportive tone.</span>' },
        ], 4)}
        ${timerBox(5, 'Run your prompt in ChatGPT, Gemini or Copilot. <b>Check it</b>: true? right for our children? Write your best line in <b>box 5</b>.')}`,
        notes: 'Press T (5 minutes). One teacher per team with a phone and data. If there is no internet, use the sample output slide instead.\nPoint for the team that spots and fixes a weakness in the AI output.' },
      { sec: 'ai', title: 'AI safety rules', time: '1 min', html: `
        ${head('Use AI safely with behaviour data', 'Three rules')}
        ${chk(['No names, photos or family details: use a code (S14)', 'AI drafts, <b>you decide</b>: check tone and facts, especially for parents', 'AI is not a counsellor: serious concerns go to people, the same day'])}`,
        notes: 'Under India\'s data protection law, children\'s data needs special care. Keep it simple: if you would not put it on a notice board, do not paste it into AI.' },

      // ---------- 7. CLOSE ----------
      { sec: 'close', opt: true, title: 'Case study: Delhi Happiness Curriculum', time: '1.5 min', src: 'Sources: Brookings Institution, The happy classroom: insights from our study of schools in Delhi, India; Care E. et al. (2020), Development of student and teacher measures of Happiness Curriculum factors, Brookings; Directorate of Education, Govt. of NCT of Delhi.', html: `
        ${head('🔎 Case study · India', 'Delhi\'s Happiness Curriculum: social-emotional learning at scale')}
        ${cards([
          { ic: '🏫', t: 'Since July 2018', d: 'In 1,000+ Delhi government schools, nursery to Class 8: one period every day' },
          { ic: '🧘', t: 'What happens', d: 'Mindful breathing, stories, activities, reflection and expressing feelings' },
          { ic: '🔬', t: 'Studied by Brookings', d: 'Researchers built student and teacher surveys to measure its effects' },
        ], 3)}
        <p class="b" style="margin-top:18px"><b>What St. Mary\'s can borrow:</b> 5 minutes at the start of the day for a breathing exercise and a feelings check-in, in every class.</p>`,
        notes: 'An Indian example at very large scale: calm and feelings taught as a daily routine, not only when there is a problem.\nThe NEP 2020 also emphasises social-emotional learning and well-being.' },
      { sec: 'close', title: 'Which method will we try?', time: '1.5 min', html: `
        ${act(14, '1.5 min', 'whole room vote')}<h2>One school-wide step for St. Mary\'s</h2>
        <div class="poll" id="vote"></div>
        <p class="b small muted">A method the whole staff applies <b>consistently</b> beats five methods applied by a few.</p>`,
        onShow: el => {
          const rows = [['🚪 Greeting at the door, every class'], ['🎲 Good Behavior Game in primary'], ['📈 One shared de-escalation plan (the curve)'], ['🤝 Restorative questions after every incident'], ['🧘 A daily 5-minute calm start']];
          const box = el.querySelector('#vote'); const v = rows.map(() => 0);
          const draw = () => { const m = Math.max(5, ...v); box.querySelectorAll('.row').forEach((r, i) => { r.querySelector('.fillb').style.width = (v[i] / m * 100) + '%'; r.querySelector('.n').textContent = v[i]; }); };
          box.innerHTML = rows.map(([l], i) => `<div class="row" data-i="${i}"><b>${l}</b><div class="track"><div class="fillb"></div></div><span class="n">0</span></div>`).join('');
          box.onclick = e => { const r = e.target.closest('.row'); if (r) { v[r.dataset.i]++; draw(); } };
          box.oncontextmenu = e => { const r = e.target.closest('.row'); if (r) { e.preventDefault(); v[r.dataset.i] = Math.max(0, v[r.dataset.i] - 1); draw(); } };
          draw();
        },
        notes: 'Hands up, one vote each; click a bar once per hand. Offer the result to the Principal as the staff\'s own recommendation.' },
      { sec: 'close', title: 'What the law and CBSE say', time: '2 min', src: 'Sources: RTE Act 2009, Sec. 17; MoE (MHRD) Advisory on Eliminating Corporal Punishment (2014); CBSE Circular Acad-17/2015; NCPCR Preventing Bullying and Cyberbullying Guidelines (2024); Tele-MANAS (MoHFW).', html: `
        ${head('The framework', 'What the law and CBSE say')}
        ${cards([
          { ic: '⚖️', t: 'RTE Act, Section 17', d: 'No physical punishment or mental harassment; it is a punishable offence' },
          { ic: '🛡️', t: 'CBSE Acad-17/2015', d: 'Every school: an Anti-Bullying Committee and a prevention plan' },
          { ic: '📘', t: 'NCPCR guidelines (2024)', d: 'Preventing bullying and cyber-bullying in schools' },
          { ic: '☎️', t: 'Help lines', d: 'Tele-MANAS 14416 / 1800-891-4416 (24×7) · Childline 1098' },
        ], 4)}`,
        notes: 'Keep it factual and supportive: these laws protect children and teachers. Mental harassment includes humiliation, sarcasm, insulting remarks.\nTele-MANAS is free, confidential and 24×7; CBSE has asked schools to display it.' },
      { sec: 'close', title: 'Your own calm: box breathing', time: '2 min', timer: 1, html: `
        ${head('A minute for you', 'Box breathing: 4 · 4 · 4 · 4')}
        <div class="breathe"><div class="sq"></div><div class="dot"></div><div class="lbl"></div></div>
        <p style="text-align:center">Follow the dot. Use it before you walk into a hard class, or before you respond.</p>`,
        onShow: el => { const l = el.querySelector('.breathe .lbl'), steps = ['Breathe in · 4', 'Hold · 4', 'Breathe out · 4', 'Hold · 4']; let i = 0; l.textContent = steps[0]; const d = el.querySelector('.breathe .dot'); d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; clearInterval(window._brT); window._brT = setInterval(() => { i = (i + 1) % 4; l.textContent = steps[i]; }, 4000); },
        notes: 'Do it together for one minute (press T). Then: "You cannot pour from an empty cup. Teacher well-being is part of behaviour management."' },
      { sec: 'close', title: 'My one commitment', time: '3 min', html: `
        ${act(15, '3 min', 'write it, tell a buddy')}<h2>My one commitment: start small, start Monday</h2>
        <div class="path">
          <div class="st b"><b>WEEK 1</b><i>Greet</i>Greet every child at the door</div>
          <div class="st b"><b>WEEK 2</b><i>Connect</i>2 × 10 with one child</div>
          <div class="st b"><b>WEEK 3</b><i>Calm</i>Set up a calm corner or break plan</div>
          <div class="st b"><b>WEEK 4</b><i>Repair</i>Use the 5 restorative questions</div>
        </div>
        <p class="b" style="margin-top:26px">Write it in box 6 of your sheet, then <b>tell a buddy</b> from another level. Your buddy checks on you in 2 weeks.</p>`,
        notes: 'Activity 15: 1 minute to write, 1 minute to tell a buddy from a different level team. Ask 2–3 teachers to share. Then announce the winning team on the scoreboard and collect the attendance sheet.' },
      { sec: 'close', title: 'Questions', cls: 'dark', time: '3 min', html: `
        <div class="kick" style="margin-top:120px">Your turn</div><h1 style="font-size:84px">Questions?</h1>
        <p class="muted" style="font-size:34px">Situations, children, parents… or yourself.</p>
        <p style="font-size:30px;margin-top:30px">Then a <b>one-word check-out</b>: how do you feel now?</p>`,
        notes: 'Common questions: "What if parents encourage hitting back?" → explain the school rule and offer the calm alternatives; involve the counsellor. "What if the same child does it every day?" → tier 3: individual plan with counsellor and parents. "What about my own anger?" → box breathing, step away, ask a colleague to take over for 2 minutes.' },
      { sec: 'close', opt: true, title: 'References', time: '0 min', html: `
        ${head('📚 For further reading', 'References')}
        <ol style="font-size:17px;line-height:1.35;margin:0;padding-left:26px;columns:2;column-gap:40px">
          <li>Augustine C.H. et al. (2018). <i>Can Restorative Practices Improve School Climate and Curb Suspensions?</i> RAND, RR-2840.</li>
          <li>Bradshaw C.P., Mitchell M.M. & Leaf P.J. (2010). Effects of School-wide PBIS. <i>J. Positive Behavior Interventions</i> 12(3), 133–148.</li>
          <li>Colvin G. & Scott T.M. (2014). <i>Managing the Cycle of Acting-Out Behavior in the Classroom</i> (2nd ed.). Corwin.</li>
          <li>Cook C.R. et al. (2018). Positive Greetings at the Door. <i>J. Positive Behavior Interventions</i> 20(3), 149–159.</li>
          <li>Durlak J.A. et al. (2011). The impact of enhancing students' social and emotional learning. <i>Child Development</i> 82(1), 405–432.</li>
          <li>Gaffney H., Ttofi M.M. & Farrington D.P. (2019). Evaluating school-bullying prevention programs. <i>Aggression and Violent Behavior</i> 45, 111–133.</li>
          <li>Gershoff E.T. & Grogan-Kaylor A. (2016). Spanking and child outcomes. <i>J. Family Psychology</i> 30(4), 453–469.</li>
          <li>Greene R.W. (2014). <i>Lost at School</i> (rev. ed.). Scribner.</li>
          <li>Kellam S.G. et al. (2008). Effects of a universal classroom behavior management program (Good Behavior Game). <i>Drug and Alcohol Dependence</i> 95S, S5–S28.</li>
          <li>NCERT (2022). <i>Mental Health and Well-being of School Students: A Survey</i>. Manodarpan, Ministry of Education.</li>
          <li>NCPCR (2012). <i>Guidelines for Eliminating Corporal Punishment in Schools</i>.</li>
          <li>Siegel D.J. & Bryson T.P. (2011). <i>The Whole-Brain Child</i>. Delacorte (hand model of the brain).</li>
          <li>RTE Act 2009, Section 17 · CBSE Circular Acad-17/2015 · NCPCR anti-bullying guidelines (2024).</li>
        </ol>`,
        notes: 'Reference slide for anyone who wants to read further. Not presented; skip with →. The same list is on the Calm Classroom web page.' },
      { sec: 'close', title: 'Thank you + QR', time: '1 min', html: `
        ${head('Thank you', 'Thank you, <span data-school></span>!')}
        <div class="grid" style="grid-template-columns:1fr 300px;gap:40px;align-items:center">
          <div>${pts(['The toolkit, phrases and prompts are online', 'Behaviour is communication: connect before you correct', 'Your calm is the most powerful tool in the room'], false)}
          <p style="margin-top:20px;font-size:26px">Resource Person: <b>Dr. Sanket Salvi</b>, MIT-WPU</p></div>
          <div style="text-align:center"><img src="${A.qrCalm}" alt="QR code to the calm classroom page" style="width:280px;border-radius:12px"><div class="small muted">Calm Classroom page</div></div>
        </div>`,
        notes: 'Thank the Principal and staff. Group photo only with permission.' },
    ],
  };
})();

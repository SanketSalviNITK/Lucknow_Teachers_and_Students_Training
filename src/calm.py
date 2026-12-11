"""Aggression Management session: printable toolkit (2 pages), attendance sheet and the calm.html web page.
Run: python3 src/calm.py  (after src/build.py)"""
import os, sys, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'src'))
from build import PRINT_CSS, head  # noqa: E402  (re-runs build; fine)
e = html.escape
P = lambda *a: os.path.join(ROOT, *a)

STAGES = [
    ("Calm", "Settled, on task", "Notice and praise; keep routines", "Ignoring the calm child"),
    ("Trigger", "A change, a 'no', a tease, a hard task", "Remove or reduce the trigger; pre-warn changes", "Surprise demands in public"),
    ("Agitation", "Fidgeting, sighing, muttering, head down", "Name the feeling; offer a break or a job", "Sarcasm, 'Calm down!'"),
    ("Acceleration", "Arguing, swearing, threats, pushing", "Few words, low voice, two choices, give space", "Arguing back, crowding, touching"),
    ("Peak", "Hitting, throwing, running", "Safety first: move others, get a second adult", "Restraining, hitting, shouting"),
    ("De-escalation", "Tired, confused, may cry", "Stay quiet and nearby; water; no lecture", "Demanding an apology now"),
    ("Recovery", "Calm again, may withdraw", "Reconnect; then the 5 restorative questions", "Punishing in public, holding a grudge"),
]
CALM = ["I'm here to help.", "I can see you're really angry.", "You can sit here or by the window, your choice.", "Let's take a minute.", "We'll talk when you're ready.", "Which would help: water or a short walk?"]
INFLAME = ["Calm down!", "Why are you always like this?", "Wait till I call your parents.", "Everyone, look at him/her."]
HABITS = [("Greet at the door", "name, smile, mood check"), ("Predictable routines", "visual schedule; warn before changes"),
          ("2 × 10", "2 minutes a day for 10 days with one hard-to-reach child, not about studies"),
          ("Calm corner / break plan", "a choice, never a punishment"), ("Name feelings", "teach words for feelings at every age")]
RQ = ["What happened?", "What were you thinking or feeling?", "Who was affected, and how?", "What do you need now?", "What can we do to make it right?"]
FLAGS = ["Talk of self-harm or suicide", "Signs of abuse or neglect (report as per POCSO and school policy)", "Weapons or serious injury", "Repeated bullying (to the Anti-Bullying Committee)", "Sudden change: withdrawal, falling grades, not eating"]
PROMPTS = [
    ("Social story (pre-primary/primary)", "Act as an early-years counsellor. Write a short social story for a 5-year-old who bites when angry. Simple English with 3 Hindi words, mention our calm corner, no names. 8–10 short lines, a positive ending and one breathing step."),
    ("Role-play practice", "Act as a teacher trainer. Write 3 short role-play scripts for teachers: a Class 7 student who shouts back in class, at three stages (agitation, acceleration, recovery). Show calm teacher responses with few words and two choices."),
    ("Calm parent message", "Act as a class teacher. Draft a calm, respectful message to a parent about their child (student S14) pushing a classmate today. State facts, what we did, and a plan; invite a meeting. Under 90 words, in English and Hindi."),
    ("Behaviour support plan", "Act as a school counsellor. Draft a one-page behaviour support plan for student S14 (Class 4) who hits when frustrated during maths. Include likely triggers, prevention steps, de-escalation steps and how to reward progress."),
]
LAW = [("RTE Act 2009, Section 17", "No physical punishment or mental harassment of any child; a punishable offence."),
       ("MoE advisory (2014)", "Guidelines for eliminating corporal punishment in schools."),
       ("CBSE Circular Acad-17/2015", "Anti-Bullying Committee and a bullying-prevention plan in every school."),
       ("NCPCR guidelines (2024)", "Preventing bullying and cyber-bullying in schools.")]
HELP = [("Tele-MANAS", "14416 or 1800-891-4416 · free, 24×7"), ("Childline", "1098"), ("Emergency", "112")]
TITLE = "Calm Classroom Toolkit · Aggression Management in School"
SUB = "Teacher Training Programme · Resource Person: Dr. Sanket Salvi · Dr. Vishwanath Karad MIT World Peace University, Pune"

def toolkit():
    stages = "".join(f"<tr><td><b>{e(a)}</b></td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td></tr>" for a, b, c, d in STAGES)
    p1 = f"""<section class="page">{head(TITLE, SUB)}
<div class="grid2" style="grid-template-columns:1.05fr .95fr">
 <div class="box"><h2><span class="n">1</span>Behaviour is communication</h2>
  <div class="small" style="margin-bottom:1mm">What we see (the tip): hitting, shouting, biting, threats, throwing, defiance. Under the water:</div>
  <div class="grid2" style="gap:.8mm 3mm">{''.join(f'<div>• {x}</div>' for x in ['Fear of failing or being hurt','Shame in front of peers','Hunger, poor sleep, illness','Stress at home, loss','Learning difficulty','Being bullied','Noise, crowding, heat','Need for control or belonging'])}</div>
  <p style="margin:1.6mm 0 0"><b>Flipped lid:</b> when flooded, the thinking brain goes offline. <b>Connect before you correct:</b> calm first, lesson later.</p></div>
 <div class="box"><h2><span class="n">2</span>Your de-escalation toolkit</h2>
  <div><b>Body:</b> side-on, an arm's length or more, at eye level, open hands.</div>
  <div><b>Voice:</b> low, slow, few words. Pause. Silence is allowed.</div>
  <div><b>Words:</b> name the feeling; offer two choices; talk later.</div>
  <div><b>Avoid:</b> shouting, threats, sarcasm, touching, public shaming, arguing back.</div>
  <p style="margin:1.4mm 0 0"><b>Unsafe?</b> Move other children away, call a second adult, never restrain or hit; inform the Principal and record it.</p></div>
</div>
<div class="box"><h2><span class="n">3</span>The escalation curve: know the stage, choose the move</h2>
<table style="font-size:8.9pt"><tr><th style="width:23mm">Stage</th><th>What you see</th><th>What you do</th><th>Avoid</th></tr>{stages}</table></div>
<div class="grid2">
 <div class="box" style="background:#f1faf4"><h2><span class="n">4</span>Phrases that calm</h2>{''.join(f'<div class="q">“{e(x)}”</div>' for x in CALM)}</div>
 <div class="box" style="background:#fdf1f1"><h2><span class="n">5</span>Phrases that inflame</h2>{''.join(f'<div class="q">“{e(x)}”</div>' for x in INFLAME)}<p class="small" style="margin:1.4mm 0 0">“Calm down!” almost never calms anyone down.</p></div>
</div>
<div class="box"><h2><span class="n">6</span>Box breathing for you (and older students)</h2>Breathe in 4 · hold 4 · breathe out 4 · hold 4. Repeat 4 times before a hard class or before you respond. <b>A calm adult is the most powerful tool in the room.</b></div>
<div class="foot"><span>Page 1 of 2 · Lucknow · December 2026</span><span>Information, not legal or medical advice: follow your school's policy.</span></div></section>"""
    p2 = f"""<section class="page">{head('Prevent · repair · refer · plan', 'Calm Classroom Toolkit, page 2')}
<div class="grid2">
 <div class="box"><h2><span class="n">7</span>5 daily habits that prevent aggression</h2>{''.join(f'<div><span class="tick"></span><b>{e(a)}</b>: {e(b)}</div>' for a, b in HABITS)}</div>
 <div class="box"><h2><span class="n">8</span>5 restorative questions (when everyone is calm)</h2><ol style="margin:0;padding-left:5mm">{''.join(f'<li>{e(q)}</li>' for q in RQ)}</ol><p class="small" style="margin:1.2mm 0 0">Pre-primary: use pictures and two choices to make it right.</p></div>
</div>
<div class="grid2">
 <div class="box"><h2><span class="n">9</span>Refer the same day</h2>{''.join(f'<div>🚩 {e(x)}</div>' for x in FLAGS)}<p class="small" style="margin:1.2mm 0 0"><b>Record</b> facts (before, during, after, what you did) · <b>inform</b> parents calmly with a plan.</p></div>
 <div class="box"><h2><span class="n">10</span>Law and support</h2>{''.join(f'<div><b>{e(a)}:</b> {e(b)}</div>' for a, b in LAW)}<div style="margin-top:1.2mm">{' · '.join(f'<b>{e(a)}</b> {e(b)}' for a, b in HELP)}</div></div>
</div>
<div class="box"><h2><span class="n">11</span>AI as a planning partner: prompts to copy (never use real names)</h2>
{''.join(f'<div style="margin-bottom:1.2mm"><b>{e(t)}:</b> <span class="q">{e(p)}</span></div>' for t, p in PROMPTS)}
<div class="small">AI drafts, you decide. Use codes (S14), not names, photos or family details. AI is not a counsellor.</div></div>
<div class="grid2" style="grid-template-columns:1fr 34mm;align-items:stretch">
 <div class="box"><h2><span class="n">12</span>My one commitment for the next 30 days</h2>
  <div class="grid2" style="grid-template-columns:repeat(4,1fr);gap:2mm;font-size:8.8pt"><div><b>Week 1</b><br>Greet at the door</div><div><b>Week 2</b><br>2 × 10 with one child</div><div><b>Week 3</b><br>Calm corner / break plan</div><div><b>Week 4</b><br>Restorative questions</div></div>
  <div style="margin-top:2mm">I will: <span class="fill" style="min-width:120mm"></span></div><div class="line"></div>
  <div style="margin-top:2mm">Name: <span class="fill" style="min-width:60mm"></span> &nbsp; Class(es): <span class="fill" style="min-width:30mm"></span></div></div>
 <div class="box" style="text-align:center"><img src="../assets/img/qr-calm.png" alt="QR code to the Calm Classroom page" style="width:28mm"><div class="small">Phrases, prompts and this toolkit online</div></div>
</div>
<div class="foot"><span>Page 2 of 2 · St. Mary's School, Gomti Nagar · Lucknow · December 2026</span><span>Dr. Vishwanath Karad MIT-WPU, Pune</span></div></section>"""
    doc = f"<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><title>{TITLE}</title><style>{PRINT_CSS}</style></head><body><div class='noprint'><button onclick='print()'>Print (A4, double-sided)</button></div>{p1}{p2}</body></html>"
    open(P('handouts', 'calm-classroom-toolkit.html'), 'w').write(doc)

def attendance():
    src = open(P('docs', 'print_teacher_attendance.html')).read()
    src = src.replace('Empowering Teachers with AI Tools for Their Uses in School', 'Aggression Management in School · St. Mary\'s School, Gomti Nagar')
    src = src.replace("<th style='width:22mm'>Classes</th><th>E-mail (for the certificate)</th>", "<th style='width:22mm'>Classes</th><th>Mobile or e-mail (optional)</th>")
    src = src.replace('Certificates are issued through the online quiz (score 3/5 or more). This sheet is the backup record. Personal data here is used only for certificates.',
                      'Attendance record for the Teacher Training Programme. Personal data here is used only for this programme\'s records.')
    open(P('docs', 'print_attendance_calm.html'), 'w').write(src)

def page():
    stages = "".join(f"<tr><td><b>{e(a)}</b></td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td></tr>" for a, b, c, d in STAGES)
    prompts = "".join(f"<div class='card'><h3 style='margin-top:0'>{e(t)}</h3><p class='prompt' style='margin:0'>{e(p)}</p><p style='margin:.6rem 0 0'><button class='btn small ghost' onclick=\"navigator.clipboard&&navigator.clipboard.writeText(this.closest('.card').querySelector('.prompt').textContent).then(()=>{{this.textContent='Copied ✓'}})\">Copy prompt</button></p></div>" for t, p in PROMPTS)
    doc = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Calm Classroom · Aggression Management · MIT-WPU</title>
<meta name="description" content="Aggression management for teachers: escalation curve, calming phrases, restorative questions, safe AI prompts and help lines. Dr. Sanket Salvi, MIT World Peace University, Pune.">
<link rel="stylesheet" href="assets/css/site.css">
<style>.tbl{{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden}}.tbl td,.tbl th{{border:1px solid #ead9db;padding:.55rem .7rem;text-align:left;vertical-align:top}}.tbl th{{background:#f6eeef}}.two{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem}}</style></head>
<body><main>
<section class="hero"><div class="eyebrow">TEACHER TRAINING · AGGRESSION MANAGEMENT</div><h1>The calm classroom</h1>
<p>Behaviour is communication. Connect before you correct. Everything from the session, in one place. <a href="handouts/calm-classroom-toolkit.pdf" style="color:#fff;text-decoration:underline">Download the 2-page toolkit (PDF)</a>.</p></section>
<h2>The escalation curve: know the stage, choose the move</h2>
<div style="overflow-x:auto"><table class="tbl"><tr><th>Stage</th><th>What you see</th><th>What you do</th><th>Avoid</th></tr>{stages}</table></div>
<h2>Words that calm, words that inflame</h2>
<div class="two"><div class="card" style="background:#f1faf4"><h3 style="margin-top:0">Calm</h3>{''.join(f'<p style="margin:.3rem 0">“{e(x)}”</p>' for x in CALM)}</div>
<div class="card" style="background:#fdf1f1"><h3 style="margin-top:0">Inflame</h3>{''.join(f'<p style="margin:.3rem 0">“{e(x)}”</p>' for x in INFLAME)}</div></div>
<h2>Prevent every day</h2><div class="card"><ul style="margin:0">{''.join(f'<li><b>{e(a)}</b>: {e(b)}</li>' for a, b in HABITS)}</ul></div>
<h2>After the storm: 5 restorative questions</h2><div class="card"><ol style="margin:0">{''.join(f'<li>{e(q)}</li>' for q in RQ)}</ol></div>
<h2>Refer the same day</h2><div class="card"><ul style="margin:0">{''.join(f'<li>{e(x)}</li>' for x in FLAGS)}</ul></div>
<h2>AI as a planning partner (never use real names)</h2><div class="two">{prompts}</div>
<p class="muted">AI drafts, you decide. Use codes (S14), not names, photos or family details. AI is not a counsellor: serious concerns go to people, the same day.</p>
<h2>Law and help lines</h2><div class="card"><ul style="margin:0">{''.join(f'<li><b>{e(a)}</b>: {e(b)}</li>' for a, b in LAW)}</ul>
<p style="margin:.8rem 0 0">{' · '.join(f'<b>{e(a)}</b> {e(b)}' for a, b in HELP)}</p></div>
<p class="muted">General information for teachers, not legal or medical advice. Follow your school's policy and involve the school counsellor.</p>
</main><script src="assets/js/data.js"></script><script src="assets/js/site.js"></script><script>LTSUI.header('calm');</script></body></html>"""
    open(P('calm.html'), 'w').write(doc)

toolkit(); attendance(); page(); print('calm: toolkit, attendance, page')

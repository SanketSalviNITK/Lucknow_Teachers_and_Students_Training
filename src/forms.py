"""Printable pre/post quiz + feedback forms (no answer key on the print copy). Run: python3 src/forms.py"""
import re, html, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
md = open(os.path.join(ROOT, "docs/assessments_and_feedback.md")).read()
e = html.escape
def section(title):  # returns text of a '## title' block
    m = re.search(r"^## " + re.escape(title) + r".*?$(.*?)(?=^## |\Z)", md, re.S | re.M); return m.group(1)
def quiz(block):
    head = re.search(r"\*\*Before / After\*\*(.*)", block).group(1).strip()
    qs = re.findall(r"^\d+\. \*\*(.+?)\*\*\s*\n((?:   [a-d]\).*\n?)+)", block, re.M)
    out = [f"<p class='meta'><b>Before / After</b> {e(head)}</p>"]
    for i, (q, opts) in enumerate(qs, 1):
        os_ = [re.sub(r" ✅", "", o.strip()) for o in opts.strip().split("\n")]
        out.append(f"<div class='q'><b>{i}. {e(q.replace('*', ''))}</b>" + "".join(f"<div class='o'><span class='bx'></span>{e(o)}</div>" for o in os_) + "</div>")
    extra = block.split("6. **")[1].split("### Feedback")[0] if "6. **" in block else ""
    for line in re.findall(r"(?:^6\. \*\*|^   - )(.+)$", "6. **" + extra, re.M):
        line = line.replace("**", "").strip()
        if line.startswith("Not marked"): continue
        if ':' in line: out.append(f"<div class='q'><b>{e(line.split(':')[0])}:</b> {e(':'.join(line.split(':')[1:]))}</div>")
        else: q, _, o = line.partition('?'); out.append(f"<div class='q'><b>{e(q)}?</b> &nbsp; {e(o.strip())}</div>")
    return "".join(out)
def feedback(block):
    fb = block.split("### Feedback")[1]
    rates = re.findall(r"^- (.+?) 1 2 3 4 5$", fb, re.M)
    writes = re.findall(r"^- (.+?): _+$", fb, re.M)
    rows = "".join(f"<tr><td>{e(r)}</td>" + "".join(f"<td class='c'>{n}</td>" for n in range(1, 6)) + "</tr>" for r in rates)
    return f"<table><tr><th>Rate 1 (disagree) to 5 (agree)</th>" + "".join(f"<th class='c'>{n}</th>" for n in range(1, 6)) + f"</tr>{rows}</table>" + "".join(f"<div class='w'><b>{e(w)}:</b><div class='ln'></div><div class='ln'></div></div>" for w in writes)
CSS = """@page{size:A4;margin:0}body{margin:0;font-family:Arial,sans-serif;color:#111}.pg{width:210mm;height:297mm;padding:12mm 14mm;box-sizing:border-box;page-break-after:always;position:relative}
.hd{display:flex;align-items:center;gap:4mm;border-bottom:2pt solid #7a1f2b;padding-bottom:2mm;margin-bottom:4mm}.hd img{height:11mm}.hd h1{font-size:15pt;margin:0;color:#7a1f2b}.hd .s{font-size:9pt;color:#444}
.meta{font-size:10.5pt;margin:0 0 4mm}.q{font-size:11pt;margin-bottom:4mm}.o{margin:1.4mm 0 0 6mm;display:flex;gap:2.5mm;align-items:center}.bx{width:4mm;height:4mm;border:1pt solid #111;display:inline-block;flex:0 0 4mm}
table{width:100%;border-collapse:collapse;font-size:10.5pt}td,th{border:.7pt solid #777;padding:2.2mm}th{background:#f3e9ea;text-align:left}.c{text-align:center;width:11mm}.w{margin-top:5mm;font-size:10.5pt}.ln{border-bottom:.8pt solid #777;height:8mm}
.ft{position:absolute;bottom:7mm;left:14mm;right:14mm;font-size:8pt;color:#555;border-top:.6pt solid #aaa;padding-top:1.5mm}"""
def page(title, sub, body, foot):
    return f"<section class='pg'><div class='hd'><img src='../assets/img/mitwpu-logo.png' alt='MIT World Peace University'><div><h1>{title}</h1><div class='s'>{sub}</div></div></div>{body}<div class='ft'>{foot}</div></section>"
A, B = section("Talk A"), section("Talk B")
foot = "MIT World Peace University, Pune · Resource Person: Dr. Sanket Salvi · Lucknow, December 2026 · No names needed"
pages = [
    page("Quick Quiz · AI Careers & Future Jobs", "Class XI–XII · 2 minutes · same quiz before and after the talk", quiz(A), foot),
    page("Feedback · AI Careers & Future Jobs", "Thank you! Your answers help us improve.", feedback(A), foot),
    page("Quick Quiz · Empowering Teachers with AI Tools", "Teacher Training Programme · 2 minutes · same quiz before and after", quiz(B), foot),
    page("Feedback · Empowering Teachers with AI Tools", "Thank you! Your answers help us improve.", feedback(B), foot),
]
open(os.path.join(ROOT, "docs/print_quiz_and_feedback.html"), "w").write(f"<!DOCTYPE html><html><head><meta charset='utf-8'><title>Quiz & feedback forms</title><style>{CSS}</style></head><body>{''.join(pages)}</body></html>")
print("forms ok")

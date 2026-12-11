#!/bin/sh
# Rebuild the PowerPoint versions from the HTML decks (run after src/build.py). Needs playwright + node pptxgenjs/jszip.
set -e
cd "$(dirname "$0")/../.."
mkdir -p pptx /tmp/px
python3 src/pptx/extract.py "$PWD/decks/talkA_students.html" /tmp/px/A.json
python3 src/pptx/extract.py "$PWD/decks/talkB_teachers.html" /tmp/px/B.json
node src/pptx/build.js /tmp/px/A.json "pptx/AI-Careers-Students-90min.pptx" "AI-Integrated Emerging Careers & Future Jobs" --video decks/talkA_opener.mp4
node src/pptx/build.js /tmp/px/A.json "pptx/AI-Careers-Students-60min.pptx" "AI-Integrated Emerging Careers & Future Jobs (60 min)" --video decks/talkA_opener.mp4 --hide-opt
node src/pptx/build.js /tmp/px/B.json "pptx/Empowering-Teachers-with-AI-Tools-90min.pptx" "Empowering Teachers with AI Tools for Their Uses in School"
python3 src/pptx/extract.py "$PWD/decks/talkC_aggression.html" /tmp/px/C.json
node src/pptx/build.js /tmp/px/C.json "pptx/Aggression-Management-in-School-90min.pptx" "Aggression Management in School" --video decks/talkC_opener.mp4

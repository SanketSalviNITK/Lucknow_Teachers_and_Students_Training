"""Single source of content for the web module, decks and handouts.
Run build.py after editing. Facts that need a final check are marked [VERIFY]."""

SITE_URL = "https://sanketsalvinitk.github.io/Lucknow_Teachers_and_Students_Training/"

SCHOOLS = [
    "Army Public School, SP Marg",
    "Army Public School, LBS Marg",
    "Greenberry World School",
    "Greenland Public School",
]

INTERESTS = [
    ("bio", "Biology & health"), ("math", "Maths & numbers"), ("tech", "Computers & gaming"),
    ("art", "Art & design"), ("write", "Writing & media"), ("biz", "Business & money"),
    ("law", "Law & society"), ("sport", "Sports & fitness"), ("nature", "Nature & farming"),
    ("defence", "Defence & service"), ("space", "Space & physics"), ("people", "Helping people"),
]

# name, one-line what, how AI changes it, streams, route (exams/courses), start-today, interests
CAREERS = [
    ("Machine Learning Engineer", "Builds the models behind apps like Google Lens and UPI fraud alerts.",
     "Core AI job: trains, tests and improves models.", "Science (PCM)",
     "B.Tech CSE / AI via JEE Main or state/CUET; strong maths.", "Kaggle Learn: Python + Intro to ML (free).", ["tech", "math"]),
    ("Data Analyst", "Turns numbers into decisions for shops, hospitals, cricket teams and governments.",
     "AI does the heavy lifting; analysts ask the right questions.", "Any stream with Maths",
     "B.Sc / BCA / B.Com / BBA (Analytics) via CUET.", "Analyse your class marks or IPL stats in Google Sheets.", ["math", "biz", "sport"]),
    ("AI Product Manager", "Decides what an AI product should do and for whom.",
     "New role: bridges users, engineers and business.", "Any stream",
     "B.Tech, BBA or Design degree, then work experience / MBA.", "Write a one-page idea for an AI app that solves a school problem.", ["biz", "tech", "people"]),
    ("Prompt & AI Content Specialist", "Designs prompts, checks AI writing and creates content with AI tools.",
     "New role inside media, marketing and edtech companies.", "Any stream",
     "BA English / Mass Media / BMM via CUET; build a portfolio.", "Compare a weak and a strong prompt for the same task.", ["write", "art", "tech"]),
    ("Robotics Engineer", "Designs robots for factories, hospitals, farms and space.",
     "AI gives robots vision and decision-making.", "Science (PCM)",
     "B.Tech Mechanical / Mechatronics / ECE via JEE.", "Build an Arduino project in your Atal Tinkering Lab, or simulate one on Tinkercad (free).", ["tech", "space", "math"]),
    ("AR/VR Developer", "Creates virtual labs, games, museum tours and training simulators.",
     "AI generates 3D worlds and characters faster.", "PCM, or any stream + coding",
     "B.Tech / BCA / B.Des (Game design) via JEE, UCEED or CUET.", "Unity Learn and Blender: free courses and software.", ["tech", "art"]),
    ("AI Ethicist & Policy Analyst", "Makes sure AI is fair, safe and lawful.",
     "Growing role in companies and government.", "Humanities / any",
     "BA LLB via CLAT, or BA Political Science / Philosophy via CUET.", "Read about deepfakes and India's data protection law (DPDP Act 2023).", ["law", "write", "people"]),
    ("Cybersecurity Analyst", "Protects banks, hospitals and the Army from hackers.",
     "AI helps attackers and defenders, so demand grows.", "Science (PCM) or BCA",
     "B.Tech CSE / Cybersecurity, BCA; certifications later.", "TryHackMe free rooms; learn how phishing works.", ["tech", "defence"]),
    ("Drone Pilot & Drone Technician", "Flies and maintains drones for farms, mapping, rescue and defence.",
     "AI drones spray crops and map land on their own.", "Any stream (10th pass+)",
     "DGCA Remote Pilot Certificate from an approved drone school; age 18–65, Class 10 pass (Drone Rules 2021).", "Learn how drones help farmers in UP (drone spraying schemes).", ["defence", "nature", "tech"]),
    ("Digital Health Specialist", "Uses AI and data to improve diagnosis and hospital care.",
     "AI reads X-rays and flags risks; humans decide.", "Science (PCB)",
     "MBBS / B.Pharm / B.Sc Nursing via NEET; Health Informatics later.", "Read about India's Ayushman Bharat Digital Mission (ABDM).", ["bio", "people"]),
    ("Bioinformatics Scientist", "Uses computers to study genes, diseases and new medicines.",
     "AI predicts protein shapes and speeds up drug discovery.", "PCB or PCM",
     "B.Sc / B.Tech Biotechnology via CUET or JEE.", "Read how AlphaFold changed biology (Nobel Prize 2024).", ["bio", "math", "tech"]),
    ("Legal-Tech Lawyer", "Lawyer who uses AI to search cases and draft faster.",
     "AI reads thousands of judgments; lawyers argue and judge.", "Any stream",
     "5-year BA LLB via CLAT / AILET.", "Watch a Supreme Court hearing live-stream; note what AI could and couldn't do.", ["law", "write"]),
    ("FinTech Analyst", "Works on digital payments, loans and investing apps.",
     "AI spots fraud and scores credit in seconds.", "Commerce (with Maths) / any",
     "B.Com / BBA / BMS via CUET; CA or CFA later.", "Find out how UPI moves money in under 5 seconds.", ["biz", "math", "tech"]),
    ("AgriTech Specialist", "Helps farmers grow more with sensors, drones and AI advice.",
     "AI predicts weather, pests and prices for farmers.", "PCB / PCM / Agriculture",
     "B.Sc Agriculture via CUET-UG (ICAR seats use CUET since 2023).", "Ask a farmer you know which problem AI could help with.", ["nature", "bio", "people"]),
    ("Sports Data Analyst", "Helps teams pick players and plan strategy using data.",
     "AI tracks every ball and every step.", "Any stream with Maths",
     "B.Sc Statistics / Sports Science / BBA, plus a data portfolio.", "Track your school team's scores in a spreadsheet and find one pattern.", ["sport", "math"]),
    ("Space & Climate Data Scientist", "Uses satellite data for weather, floods and space missions.",
     "AI reads ISRO satellite images at scale.", "Science (PCM)",
     "B.Tech / BS via JEE (IIST via JEE Advanced) or IISER (IAT).", "ISRO-IIRS free online courses for students [VERIFY].", ["space", "nature", "math"]),
    ("AI-Powered Designer & Animator", "Creates posters, videos, games and brands with AI as a tool.",
     "AI drafts; the designer's taste decides.", "Any stream",
     "B.Des via NID DAT, UCEED or NIFT; build a portfolio.", "Canva and Blender (free); make one poster with and without AI.", ["art", "write"]),
    ("Journalist & Fact-Checker", "Finds the truth, especially in the age of deepfakes.",
     "AI fakes spread fast; verifiers are in demand.", "Humanities / any",
     "BA Journalism / Mass Communication via CUET.", "Check a viral image with a reverse image search before sharing.", ["write", "law", "people"]),
    ("Defence Technology Officer", "Leads people and technology in the Army, Navy or Air Force.",
     "Drones, AI surveillance and cyber defence are now core skills.", "Any stream for Army; PCM for Navy & Air Force",
     "NDA exam (UPSC) after Class 12; or technical entry schemes.", "Join NCC; read about the Army's drone and AI units.", ["defence", "space", "tech"]),
    ("Teacher & EdTech Designer", "Teaches, and designs digital learning for millions.",
     "AI personalises practice; great teachers matter more.", "Any stream",
     "Integrated B.Ed (ITEP) via NCET, or degree + B.Ed.", "Teach a junior one topic using a quiz you made.", ["people", "write"]),
]

FREE_RESOURCES = [
    ("Elements of AI", "Free AI basics course, no coding (University of Helsinki)", "elementsofai.com"),
    ("Kaggle Learn", "Free short Python, data and ML courses", "kaggle.com/learn"),
    ("Khan Academy", "Free maths, science and computing", "khanacademy.org"),
    ("SWAYAM / NPTEL", "Free Indian online courses from IITs and universities", "swayam.gov.in"),
    ("Teachable Machine", "Train your own AI model in the browser, no code", "teachablemachine.withgoogle.com"),
    ("CS50 (Harvard)", "Free intro to computer science", "cs50.harvard.edu"),
]

ROADMAP = {
    "Science (PCM)": [
        ("Class XI", "Strong maths + physics base; start Python (Kaggle Learn); one small project."),
        ("Class XII", "Boards + JEE / CUET / NDA prep; finish one AI project for your portfolio."),
        ("After XII", "B.Tech / B.Sc / BCA in CSE, AI, ECE, Robotics; keep a GitHub portfolio."),
    ],
    "Science (PCB)": [
        ("Class XI", "Biology + chemistry depth; learn spreadsheets and basic data skills."),
        ("Class XII", "NEET / CUET prep; read one AI-in-health story a week."),
        ("After XII", "MBBS, B.Pharm, Biotech, Bioinformatics, Nursing; add health-informatics skills."),
    ],
    "Commerce": [
        ("Class XI", "Accounts + economics; learn Excel/Sheets well; follow fintech news."),
        ("Class XII", "Boards + CUET / IPMAT; build a small data project (sales, cricket, budget)."),
        ("After XII", "B.Com, BBA, BMS, Economics; CA / CFA / analytics certifications."),
    ],
    "Humanities": [
        ("Class XI", "Read and write a lot; learn to fact-check; try AI tools responsibly."),
        ("Class XII", "Boards + CUET / CLAT / design entrances; start a blog or portfolio."),
        ("After XII", "Law, journalism, psychology, design, policy: add AI literacy to any of them."),
    ],
}

STUDENT_PROMPTS = [
    ("Explain like a good teacher", "Explain [topic, e.g. electromagnetic induction] to a Class XII student in simple words, with one everyday Indian example. Then ask me 3 questions to check I understood. Don't give the answers until I reply."),
    ("Quiz me before the exam", "Make 10 MCQs on [chapter] at CBSE Class [XI/XII] level. Ask one at a time, wait for my answer, then explain why it is right or wrong."),
    ("Find my weak spots", "Here are the topics I find hard: [list]. Make a 2-week revision plan of 1 hour a day, starting with the hardest, with one practice task per day."),
    ("Career explorer", "I am in Class [XI/XII], [stream], and I enjoy [interests]. Suggest 5 careers that combine these with AI. For each: what the job is, the entrance exam or course, and one thing I can do this month to try it."),
    ("Compare two careers", "Compare [career A] and [career B] for a student in India: daily work, skills needed, entrance route, and how AI is changing each. Use a table."),
    ("Check my writing, don't rewrite it", "Read my paragraph below. Point out 3 things to improve in grammar, clarity and argument, but do NOT rewrite it for me. Paragraph: [paste]"),
    ("Step-by-step problem help", "Help me solve this problem step by step. Give only a hint for the first step and wait for me to try: [paste problem]"),
    ("Project idea from my town", "Suggest 3 simple AI or data project ideas that solve a real problem in Lucknow [or my town], for a Class XII student with one laptop and free tools."),
    ("Mock interview", "Act as an interviewer for [college / internship]. Ask me 5 questions one at a time and give me feedback on each answer."),
    ("Fact-check this", "Is this claim true: \"[paste claim]\"? Tell me how I can check it myself using reliable sources, and what would make you unsure."),
]

TEACHER_PROMPTS = [
    # (category, title, prompt)
    ("Planning", "Lesson plan in 2 minutes", "Act as an experienced CBSE [subject] teacher. Create a 40-minute lesson plan for Class [X] on \"[topic]\": learning objectives, a 5-minute hook with an Indian example, main activity, a quick check for understanding, and homework. Use a table."),
    ("Planning", "Differentiated tasks", "For Class [X] [subject], topic \"[topic]\", create three versions of the same task: support (for learners who struggle), core, and challenge. Keep each under 100 words."),
    ("Planning", "Unit plan", "Create a 2-week unit plan for Class [X] [subject] on \"[unit]\", aligned to NCERT, with weekly goals, activities, one project and assessment points."),
    ("Assessment", "Question paper with Bloom's levels", "Create a 20-mark test for Class [X] [subject] on \"[chapter]\" following the CBSE pattern. Label each question with its Bloom's level (remember, understand, apply, analyse, evaluate, create) and give a marking scheme."),
    ("Assessment", "Competency-based questions", "Write 2 case-based and 2 assertion-reason questions for Class [X] [subject], chapter \"[chapter]\", in CBSE sample-paper style, with answers. Then check each for errors."),
    ("Assessment", "Rubric", "Create a 4-level rubric (Beginning, Developing, Proficient, Excellent) for a Class [X] [project / presentation / essay] on \"[topic]\" with 4 criteria. Use a table."),
    ("Assessment", "Quick quiz for Google Forms", "Make 10 MCQs on \"[topic]\" for Class [X], with 4 options each and the correct answer marked, formatted so I can paste them into Google Forms."),
    ("Assessment", "Worksheet", "Create a printable worksheet for Class [X] on \"[topic]\": 5 fill-in-the-blanks, 5 short answers and 1 diagram/drawing task. Add an answer key on a separate section."),
    ("Classroom", "Explain it 3 ways", "Explain \"[concept]\" in three ways for Class [X]: a simple analogy from daily Indian life, a step-by-step explanation, and a 3-question check."),
    ("Classroom", "Activity without a lab", "Suggest 3 hands-on activities to teach \"[topic]\" in Class [X] using only paper, chalk and things found at home. 10 minutes each."),
    ("Classroom", "Story hook", "Write a 1-minute story to open a Class [X] lesson on \"[topic]\", set in an Indian town, ending with a question for students."),
    ("Classroom", "Presentation outline", "Create a 10-slide outline for a Class [X] lesson on \"[topic]\": slide titles, 3 bullet points each, and one image idea per slide. (Paste into Gamma or Canva to design.)"),
    ("Inclusion", "Simplify a text", "Rewrite this text for a Class [X] student who reads 2 years below grade level. Keep all key facts, use short sentences: [paste]"),
    ("Inclusion", "Hindi version", "Translate this into simple, natural Hindi for Class [X] students and parents. Keep subject terms in English in brackets: [paste]"),
    ("Inclusion", "Support a learner", "Suggest 5 classroom strategies to support a student who [describe need without name, e.g. has difficulty focusing] during [subject] lessons."),
    ("Communication", "Report card remarks", "Write report card remarks for these students (codes only): [S01: strong in X, needs work on Y; S02: ...]. 35 words each, specific, encouraging, with one next step. No two remarks should start the same way."),
    ("Communication", "Parent message", "Write a polite WhatsApp message to parents of Class [X] about [topic, e.g. unit test schedule / PTM]. Under 80 words, in English and Hindi."),
    ("Communication", "Difficult conversation", "Help me prepare for a meeting with a parent about [issue, no names]. Give an opening line, 3 key points, likely concerns with calm replies, and a closing next step."),
    ("Communication", "Circular / notice", "Draft a school circular for [audience] about [event], date [date]. Include subject line, details, and contact. Under 150 words."),
    ("Professional", "Reflect on a lesson", "I taught \"[topic]\" to Class [X]. What went well: [..]. What didn't: [..]. Suggest 3 specific changes for next time."),
    ("Professional", "CPD plan", "Suggest a 3-month plan to build my skills in using AI for [subject] teaching, 1 hour a week, using only free resources."),
    ("Integrity", "Design AI-proof homework", "Redesign this homework so students must show their own thinking even if they use AI: [paste]. Add one in-class follow-up task."),
    ("Integrity", "Talk to students about AI use", "Write a 5-minute talk for Class [X] students on using AI honestly for homework: what's allowed, what isn't, and why. Friendly tone."),
    ("Integrity", "Check for personal data", "Check this text for any personal data (names, phone numbers, marks linked to a child, Aadhaar, APAAR IDs). List what to remove: [paste]"),
]

TEACHER_TOOLS = [
    ("ChatGPT", "Chat assistant for planning, writing, questions", "Free tier + paid plans"),
    ("Gemini for Education", "Google's assistant; works with Docs, Forms, Classroom", "No cost with Google Workspace for Education; free tier on personal accounts"),
    ("Microsoft Copilot", "Assistant in Edge, Word, PowerPoint", "Free tier; Office features may need a licence"),
    ("NotebookLM (Gemini Notebook)", "Answers only from your own PDFs, e.g. NCERT chapters, with citations", "Free with a Google account"),
    ("Canva Education (Magic Studio)", "Posters, slides, worksheets with AI", "100% free for verified K-12 teachers; some AI features limited"),
    ("Google Forms", "Quizzes with auto-grading; paste AI-made questions", "Free"),
    ("Wayground (formerly Quizizz)", "Game-style quizzes, AI question generation, read-aloud and translation", "Free Starter plan for teachers"),
    ("Khanmigo for Teachers", "Lesson plans, rubrics, exit tickets; Hindi and English", "Free for teachers in India"),
    ("Diffit", "Levelled reading passages and questions", "Free tier + paid"),
    ("Gamma", "Turns an outline into a presentation", "Free credits + paid"),
]

ETHICS_CHECKLIST = [
    "I never enter students' names, marks, Aadhaar, APAAR IDs, phone numbers or photos into AI tools. I use codes (S01, S02).",
    "I check every fact, answer, date and number before I use AI output in class.",
    "I verify questions against NCERT and the CBSE sample paper before any test.",
    "I tell students when and how they may use AI, and when they may not.",
    "I design tasks that need students' own thinking: drafts, oral checks, in-class work.",
    "I don't rely on 'AI detectors' alone; I talk to the student and look at their process.",
    "I watch for bias and stereotypes in AI output and correct them.",
    "I follow my school's AI policy and India's data protection law (DPDP Act 2023).",
    "I am the teacher: AI drafts, I decide.",
]

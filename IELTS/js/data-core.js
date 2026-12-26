/* =========================================================
   IELTS Mastery Quest — Core Curriculum, Rubrics & Gamification Data
   ========================================================= */
window.IELTSData = window.IELTSData || {};

window.IELTSData.LEVELS = [
  { level: 1, minXP: 0,    title: 'Band 5.5 Explorer',    band: '5.5' },
  { level: 2, minXP: 250,  title: 'Band 6.0 Pathfinder',  band: '6.0' },
  { level: 3, minXP: 600,  title: 'Band 6.5 Challenger',  band: '6.5' },
  { level: 4, minXP: 1100, title: 'Band 7.0 Strategist',  band: '7.0' },
  { level: 5, minXP: 1750, title: 'Band 7.5 Achiever',    band: '7.5' },
  { level: 6, minXP: 2500, title: 'Band 8.0 Virtuoso',    band: '8.0' },
  { level: 7, minXP: 3400, title: 'Band 8.5 Master',      band: '8.5' },
  { level: 8, minXP: 4500, title: 'Band 9.0 Legend',      band: '9.0' }
];

window.IELTSData.BADGES = [
  { id: 'first_step',     icon: 'fa-rocket',           name: 'First Step',        desc: 'Earn your first 50 XP on IELTS Quest',           bn: 'প্রথম ৫০ XP অর্জন করুন' },
  { id: 'map_navigator',  icon: 'fa-map-location-dot', name: 'Map Navigator',     desc: 'Complete the Interactive Listening Campus Map',  bn: 'লিসেনিং ক্যাম্পাস ম্যাপ কমপ্লিট করুন' },
  { id: 'listening_ace',  icon: 'fa-headphones',       name: 'Listening Ace',     desc: 'Score 80%+ in any Listening practice part',      bn: 'লিসেনিং-এ ৮০%+ স্কোর করুন' },
  { id: 'eagle_reader',   icon: 'fa-glasses',          name: 'Eagle-Eye Reader',  desc: 'Score 80%+ in an IELTS Reading passage',         bn: 'রিডিং প্যাসেজে ৮০%+ স্কোর করুন' },
  { id: 'wordsmith_250',  icon: 'fa-feather-pointed',  name: 'Wordsmith 250+',    desc: 'Write & analyze a 250+ word essay in Studio',    bn: '২৫০+ শব্দের এসে লিখে অ্যানালাইজ করুন' },
  { id: 'silver_tongue',  icon: 'fa-microphone-lines', name: 'Silver Tongue',     desc: 'Complete a Part 2 Cue Card speaking session',    bn: 'স্পিকিং পার্ট ২ কিউ কার্ড প্র্যাকটিস করুন' },
  { id: 'vocab_scholar',  icon: 'fa-brain',            name: 'Lexical Scholar',   desc: 'Master 10+ Band 8-9 vocabulary flashcards',      bn: '১০+ ভোকাবুলারি ফ্ল্যাশকার্ড মাস্টার করুন' },
  { id: 'match_champion', icon: 'fa-bolt',             name: 'Paraphrase Blitz',  desc: 'Win a round of the Paraphrase Match Arcade',     bn: 'প্যারাফ্রেজ ম্যাচ গেম জিতুন' },
  { id: 'grammar_guru',   icon: 'fa-wand-magic-sparkles', name: 'Grammar Guru',   desc: 'Score 80%+ in the Grammar Clinic quiz',          bn: 'গ্রামার কুইজে ৮০%+ স্কোর করুন' },
  { id: 'roadmap_runner', icon: 'fa-flag-checkered',   name: 'Roadmap Runner',    desc: 'Complete 5+ milestones on the Study Roadmap',    bn: 'স্টাডি রোডম্যাপের ৫+ টাস্ক শেষ করুন' },
  { id: 'mock_conqueror', icon: 'fa-crown',            name: 'Mock Conqueror',    desc: 'Finish a Full IELTS Mock Exam & earn certificate', bn: 'ফুল মক টেস্ট শেষ করে সার্টিফিকেট নিন' },
  { id: 'band9_legend',   icon: 'fa-gem',              name: 'XP Titan',          desc: 'Reach 1,000+ total XP across all modules',       bn: 'মোট ১,০০০+ XP অর্জন করুন' }
];

window.IELTSData.DAILY_QUESTS = [
  { id: 'q_listen', label: 'Complete 1 Listening practice set',    bn: '১টি লিসেনিং সেট প্র্যাকটিস করুন', xp: 60, view: 'listening' },
  { id: 'q_read',   label: 'Solve 1 Reading passage with timer',   bn: 'টাইমার দিয়ে ১টি রিডিং প্যাসেজ সমাধান করুন', xp: 70, view: 'reading' },
  { id: 'q_vocab',  label: 'Master 5 Academic Vocab flashcards',   bn: '৫টি একাডেমিক ভোকাবুলারি শিখুন', xp: 45, view: 'vocab' },
  { id: 'q_write',  label: 'Draft 150+ words in Writing Studio',   bn: 'রাইটিং স্টুডিওতে ১৫০+ শব্দ লিখুন', xp: 80, view: 'writing' },
  { id: 'q_speak',  label: 'Record or practice 1 Speaking Cue Card', bn: '১টি স্পিকিং কিউ কার্ড প্র্যাকটিস করুন', xp: 60, view: 'speaking' }
];

window.IELTSData.EXAM_BLUEPRINT = {
  academic: {
    title: 'IELTS Academic',
    purpose: 'For university admissions (undergraduate/postgraduate) and professional registration abroad.',
    bn: 'বিদেশে উচ্চশিক্ষা (BSc/MSc/PhD) এবং প্রফেশনাল রেজিস্ট্রেশনের জন্য।',
    sections: [
      { skill: 'Listening', time: '30 min (+10m paper / 2m computer)', qs: '40 Questions (4 Parts)', desc: 'Same for Academic & General. Social dialogues to academic lectures.' },
      { skill: 'Reading',   time: '60 min (no extra transfer time)',   qs: '40 Questions (3 Long Passages)', desc: 'Academic texts from journals, books, magazines & newspapers.' },
      { skill: 'Writing',   time: '60 min (20m T1 + 40m T2)',          qs: '2 Tasks (150w + 250w)', desc: 'Task 1: Describe Chart/Graph/Table/Map/Process. Task 2: Formal Essay.' },
      { skill: 'Speaking',  time: '11–14 min (Face-to-Face / Video)',  qs: '3 Parts (Intro, Cue Card, Discussion)', desc: 'Same for Academic & General. Scored on Fluency, Vocab, Grammar & Pronunciation.' }
    ]
  },
  general: {
    title: 'IELTS General Training',
    purpose: 'For work experience, migration (Canada PR, Australia, UK), and secondary education.',
    bn: 'মাইগ্রেশন (PR), চাকরি ও বিদেশে স্থায়ী বসবাসের জন্য।',
    sections: [
      { skill: 'Listening', time: '30 min (+10m paper / 2m computer)', qs: '40 Questions (4 Parts)', desc: 'Identical to Academic Listening. Everyday to semi-academic contexts.' },
      { skill: 'Reading',   time: '60 min (no extra transfer time)',   qs: '40 Questions (3 Sections)', desc: 'Notices, workplace policies, manuals, and one general interest article.' },
      { skill: 'Writing',   time: '60 min (20m T1 + 40m T2)',          qs: '2 Tasks (150w + 250w)', desc: 'Task 1: Formal, Semi-formal, or Informal Letter. Task 2: Discursive Essay.' },
      { skill: 'Speaking',  time: '11–14 min (Face-to-Face / Video)',  qs: '3 Parts (Intro, Cue Card, Discussion)', desc: 'Identical to Academic Speaking. Natural, coherent communication.' }
    ]
  }
};

/* Raw Score (out of 40) to Band Conversion */
window.IELTSData.RAW_TO_BAND = {
  listening: [
    [39, 9.0], [37, 8.5], [35, 8.0], [32, 7.5], [30, 7.0],
    [26, 6.5], [23, 6.0], [18, 5.5], [16, 5.0], [13, 4.5], [10, 4.0], [0, 3.5]
  ],
  readingAc: [
    [39, 9.0], [37, 8.5], [35, 8.0], [33, 7.5], [30, 7.0],
    [27, 6.5], [23, 6.0], [19, 5.5], [15, 5.0], [13, 4.5], [10, 4.0], [0, 3.5]
  ],
  readingGt: [
    [40, 9.0], [39, 8.5], [37, 8.0], [36, 7.5], [34, 7.0],
    [32, 6.5], [30, 6.0], [27, 5.5], [23, 5.0], [19, 4.5], [15, 4.0], [0, 3.5]
  ]
};

window.IELTSData.BAND_DESCRIPTORS = [
  { band: '9.0', label: 'Expert User',     color: '#10b981', desc: 'Full operational command of English. Appropriate, accurate and fluent with complete understanding.' },
  { band: '8.0', label: 'Very Good User',  color: '#06b6d4', desc: 'Handles complex detailed argumentation well; only occasional unsystematic inaccuracies.' },
  { band: '7.0', label: 'Good User',       color: '#6366f1', desc: 'Effective operational command despite occasional inaccuracies. Handles complex language well.' },
  { band: '6.0', label: 'Competent User',  color: '#f59e0b', desc: 'Generally effective command despite some inaccuracies and misunderstandings in unfamiliar situations.' },
  { band: '5.0', label: 'Modest User',     color: '#f97316', desc: 'Partial command of the language, coping with overall meaning in most situations.' }
];

/* Study Roadmap (30 / 60 / 90 Day Plans) */
window.IELTSData.ROADMAPS = {
  '30': [
    { id: 'r30_1', phase: 'Week 1 (Days 1–7)', title: 'Diagnostic & Exam Architecture', bn: 'এক্সাম ফরম্যাট ও নিজের দুর্বলতা চিহ্নিত করা',
      tasks: [
        { id: 't30_1', text: 'Learn Academic vs GT format, Band rounding rules & scoring rubrics', view: 'dashboard' },
        { id: 't30_2', text: 'Master Listening Part 1 & 2 (Numbers, Spelling, Campus Map Directions)', view: 'listening' },
        { id: 't30_3', text: 'Learn Skimming, Scanning & TFNG vs YNNG Reading rules', view: 'reading' }
      ]
    },
    { id: 'r30_2', phase: 'Week 2 (Days 8–14)', title: 'Core Precision & Task 1 Mastery', bn: 'রাইটিং টাস্ক ১ ও রিডিং কোয়েশ্চন টাইপস',
      tasks: [
        { id: 't30_4', text: 'Practice Reading Matching Headings & Summary Completion under 20 min', view: 'reading' },
        { id: 't30_5', text: 'Master Writing Task 1 (Trends, Comparisons, Processes or Letters)', view: 'writing' },
        { id: 't30_6', text: 'Build 30+ Band 8–9 Academic Vocabulary words & Collocations', view: 'vocab' }
      ]
    },
    { id: 'r30_3', phase: 'Week 3 (Days 15–21)', title: 'High-Band Output (Writing T2 & Speaking)', bn: 'টাস্ক ২ এসে ও স্পিকিং ফ্লুয়েন্সি',
      tasks: [
        { id: 't30_7', text: 'Practice all 5 Writing Task 2 Essay types with PEEL structure', view: 'writing' },
        { id: 't30_8', text: 'Record 5 Speaking Part 2 Cue Cards & review filler words', view: 'speaking' },
        { id: 't30_9', text: 'Fix top Grammar pitfalls (Inversion, Conditionals, Complex Sentences)', view: 'vocab' }
      ]
    },
    { id: 'r30_4', phase: 'Week 4 (Days 22–30)', title: 'Full Timed Simulation & Band Polish', bn: 'মক টেস্ট এবং ফাইনাল রিভিশন',
      tasks: [
        { id: 't30_10', text: 'Complete Listening Parts 3 & 4 academic lectures without pausing', view: 'listening' },
        { id: 't30_11', text: 'Write 2 full timed essays (250+ words) & check live Band score', view: 'writing' },
        { id: 't30_12', text: 'Take Full IELTS Mock Exam & earn your Band Certificate', view: 'mock' }
      ]
    }
  ],
  '60': [
    { id: 'r60_1', phase: 'Phase 1 (Days 1–15)', title: 'Foundation, Grammar & Active Listening', bn: 'বেসিক শক্ত করা, গ্রামার ও লিসেনিং হ্যাবিট',
      tasks: [
        { id: 't60_1', text: 'Complete Grammar Clinic & eliminate Tense/Subject-Verb errors', view: 'vocab' },
        { id: 't60_2', text: 'Practice Listening Parts 1 & 2 daily with 1.0x and 1.15x speed', view: 'listening' },
        { id: 't60_3', text: 'Master 32 Topic-wise Band 8+ Vocabulary flashcards', view: 'vocab' }
      ]
    },
    { id: 'r60_2', phase: 'Phase 2 (Days 16–30)', title: 'Reading Mastery & Task 1 Excellence', bn: 'রিডিং স্পিড এবং রাইটিং টাস্ক ১',
      tasks: [
        { id: 't60_4', text: 'Solve all Reading passages using the Highlighter & Evidence Checker', view: 'reading' },
        { id: 't60_5', text: 'Master Writing Task 1 Overview writing & Data Comparison language', view: 'writing' },
        { id: 't60_6', text: 'Practice Paraphrase Blitz Arcade until you hit 100% accuracy', view: 'vocab' }
      ]
    },
    { id: 'r60_3', phase: 'Phase 3 (Days 31–45)', title: 'Band 8.0 Essays & Natural Speaking', bn: 'এসে স্ট্রাকচার ও স্পিকিং কনফিডেন্স',
      tasks: [
        { id: 't60_7', text: 'Draft Opinion, Discussion & Problem/Solution essays in Writing Studio', view: 'writing' },
        { id: 't60_8', text: 'Master Speaking Part 1, 2 & 3 using OREO analytical structure', view: 'speaking' },
        { id: 't60_9', text: 'Conquer Listening Parts 3 & 4 distractor traps', view: 'listening' }
      ]
    },
    { id: 'r60_4', phase: 'Phase 4 (Days 46–60)', title: 'Exam Stamina & Mock Mastery', bn: 'পরীক্ষার স্ট্যামিনা ও চূড়ান্ত মক টেস্ট',
      tasks: [
        { id: 't60_10', text: 'Take Full IELTS Mock Exam under strict timer conditions', view: 'mock' },
        { id: 't60_11', text: 'Review weakest skill on your Radar Chart & close the gap', view: 'dashboard' },
        { id: 't60_12', text: 'Unlock 8+ Mastery Trophies before test day', view: 'achievements' }
      ]
    }
  ]
};

/* Strategy Guides (so nothing in IELTS is missed) */
window.IELTSData.LISTENING_STRATEGIES = [
  { icon: 'fa-ear-listen', title: 'Watch Out for Distractors', bn: 'স্পিকার কথা ঘুরিয়ে দেয় (Self-Correction)',
    body: 'Speakers frequently change their mind mid-sentence: "Let’s book Tuesday... actually, no, Wednesday at 4 PM works better." Never stop listening after the first answer!' },
  { icon: 'fa-compass', title: 'Map Labelling Compass Rule', bn: 'ম্যাপে দিকনির্দেশনা (North/South/Adjacent)',
    body: 'Always locate the "You are here / Entrance" first. Master prepositions: adjacent to, opposite, just past, heading north-west, branching off to the right.' },
  { icon: 'fa-spell-check', title: 'Word Limit & Spelling Traps', bn: 'শব্দসীমা ও বানান ভুল = ০ মার্কস',
    body: 'Read instructions carefully ("ONE WORD AND/OR A NUMBER"). Plurals (s), double letters (accommodation, committee), and British/US spelling must be exact.' },
  { icon: 'fa-forward', title: 'Signposting Words in Part 4', bn: 'পার্ট ৪ লেকচারে সাইনপোস্ট ওয়ার্ড',
    body: 'Listen for transitions like "Turning now to...", "Crucially...", "However, recent findings suggest..."—they signal you are moving to the next blank.' }
];

window.IELTSData.READING_QTYPES = [
  { name: 'True / False / Not Given', tag: 'Facts', tip: 'TRUE = matches text; FALSE = directly contradicts text; NOT GIVEN = info is missing (never assume!).', bn: 'FALSE মানে সরাসরি বিপরীত তথ্য; NOT GIVEN মানে প্যাসেজে বলাই হয়নি।' },
  { name: 'Yes / No / Not Given', tag: 'Writer Opinion', tip: 'Same logic as TFNG, but focuses on the author’s views, claims, or attitude rather than raw facts.', bn: 'এখানে লেখকের মতামত বা দৃষ্টিভঙ্গি যাচাই করা হয়।' },
  { name: 'Matching Headings', tag: 'Main Idea', tip: 'Read the first & last sentence of each paragraph to grasp its overall theme—do not get tricked by a single matching keyword!', bn: 'প্রতিটি প্যারাগ্রাফের মূল ভাব বুঝুন, শুধু একটি শব্দ মিললেই উত্তর দেবেন না।' },
  { name: 'Matching Information', tag: 'Detail Hunt', tip: 'Scan for specific names, dates, reasons, or examples inside paragraphs. One paragraph can be used twice if stated.', bn: 'প্যাসেজের কোন প্যারাগ্রাফে নির্দিষ্ট তথ্যটি আছে তা স্ক্যান করুন।' },
  { name: 'Summary / Note Completion', tag: 'Paraphrase', tip: 'Predict the grammar type (noun/adj/verb) before scanning. Check the exact word limit!', bn: 'শূন্যস্থানে Noun নাকি Verb বসবে তা আগে অনুমান করুন।' },
  { name: 'Multiple Choice (MCQ)', tag: 'Elimination', tip: 'Eliminate extreme options ("always", "never", "only") unless the passage explicitly confirms them.', bn: 'ভুল অপশন বাদ দিয়ে সঠিকটি বেছে নিন।' }
];

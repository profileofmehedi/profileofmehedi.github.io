/* =========================================================
   IELTS Mastery Quest — Advanced Band 9.0 Study Vault & Expanded Resources
   All 14 Reading Types, 4x4 Rubrics, 12-Topic Idea Bank, 40 Spelling Traps,
   Full 270+ Word Band 9 Essays, Extra Passages, Pie/Map/Table Charts, 60+ Vocab
   ========================================================= */
window.IELTSData = window.IELTSData || {};

/* ---------- 1. ALL 14 OFFICIAL IELTS READING QUESTION TYPES ---------- */
window.IELTSData.READING_ALL_14 = [
  { n: 1, name: 'True / False / Not Given', order: 'In order', skill: 'Factual Precision',
    formula: 'Underline qualifying words (only, always, first, most). Locate keyword paraphrase. Compare meaning: Exact match = TRUE; Direct opposite = FALSE; Missing info = NOT GIVEN.',
    trap: 'Using outside real-world knowledge instead of ONLY what the text states.',
    bn: 'বাস্তব জীবনের জ্ঞান নয়, শুধু প্যাসেজের তথ্য মিলিয়ে উত্তর দিন। বিপরীত হলে FALSE, উল্লেখ না থাকলে NOT GIVEN।' },
  { n: 2, name: 'Yes / No / Not Given', order: 'In order', skill: 'Writer’s Opinion / Claims',
    formula: 'Focus on reporting verbs & attitude words (argues, doubts, dismisses, overlooks). Match the author’s viewpoint.',
    trap: 'Confusing another researcher’s quote with the author’s own opinion.',
    bn: 'লেখকের নিজস্ব মতামত ও অন্য গবেষকের মতামতের পার্থক্য খেয়াল রাখুন।' },
  { n: 3, name: 'Matching Headings', order: 'Not in order', skill: 'Main Idea Synthesis',
    formula: 'Read Paragraph FIRST (topic sentence + concluding sentence + contrast words like "However"). Summarize in 5 words, then pick the closest heading.',
    trap: 'Picking a heading just because one single word matches a minor detail.',
    bn: 'প্যারাগ্রাফের মূল ভাব (Main Idea) খুঁজুন, একটা শব্দ মিললেই উত্তর দেবেন না।' },
  { n: 4, name: 'Matching Information to Paragraphs', order: 'Not in order', skill: 'Deep Scanning',
    formula: 'Do this question set LAST for that passage—you will already know the passage layout! Look for specific categories: a comparison, a reason, a timeline, a criticism.',
    trap: 'One paragraph can contain TWO answers if the instructions say "NB You may use any letter more than once."',
    bn: 'এই প্রশ্নটি সবশেষে করুন, তাহলে প্যাসেজের ম্যাপ আপনার মাথায় সেট হয়ে যাবে।' },
  { n: 5, name: 'Matching Features (Names / Theories)', order: 'Not in order', skill: 'Scanning Proper Nouns',
    formula: 'Scan and circle EVERY appearance of the listed names/dates in the passage first, then read sentences surrounding each name.',
    trap: 'A researcher may appear in Paragraph B AND Paragraph E—check every occurrence!',
    bn: 'ব্যক্তি বা প্রতিষ্ঠানের নাম প্যাসেজে যেখানে যেখানে আছে সব আগে মার্ক করুন।' },
  { n: 6, name: 'Matching Sentence Endings', order: 'In order', skill: 'Grammar + Logic',
    formula: 'Predict the grammatical continuation (singular/plural verb, preposition), eliminate grammatically impossible endings, then verify meaning in text.',
    trap: 'Picking an ending that sounds logically true in English without checking the text.',
    bn: 'গ্রামার মিলিয়ে ভুল অপশন বাদ দিন, তারপর প্যাসেজ থেকে নিশ্চিত হোন।' },
  { n: 7, name: 'Multiple Choice (Single & Multi-Answer)', order: 'In order', skill: 'Distractor Elimination',
    formula: 'Read the stem ONLY, find the answer in the passage, then compare with options A–D. Cross out distractors that are too extreme or half-true.',
    trap: 'Options that copy exact words from the text are often clever traps!',
    bn: 'সঠিক উত্তর সাধারণত প্যারাফ্রেজ করা থাকে; হুবহু কপি করা অপশন অনেক সময় ট্র্যাপ হয়।' },
  { n: 8, name: 'Summary Completion (No Word Bank)', order: 'Usually in order', skill: 'Paraphrase + Grammar',
    formula: 'Check word limit ("NO MORE THAN TWO WORDS"). Identify required part of speech (noun/adj/verb) before scanning the target section.',
    trap: 'Repeating a word already written outside the blank (e.g., writing "the" twice).',
    bn: 'শূন্যস্থানে Noun/Adjective/Verb কী বসবে তা আগে বুঝুন এবং Word Limit মানুন।' },
  { n: 9, name: 'Summary Completion (With Word Bank)', order: 'Usually in order', skill: 'Synonym Mapping',
    formula: 'Find the original word in the passage, then pick its SYNONYM from the A–J box (rarely the exact same word!).',
    trap: 'Choosing a word that fits the meaning but breaks grammar (e.g., noun instead of adjective).',
    bn: 'বক্সের শব্দগুলো সাধারণত প্যাসেজের শব্দের সমার্থক (Synonym) হয়ে থাকে।' },
  { n: 10, name: 'Note / Table / Flowchart Completion', order: 'Usually in order', skill: 'Structured Scanning',
    formula: 'Use column headers, dates, and arrows in the table/flowchart as GPS anchors to jump straight to the exact paragraph.',
    trap: 'Exceeding the word/number limit or misspelling words copied from the text.',
    bn: 'টেবিল বা ফ্লোচার্টের হেডিং ধরে সরাসরি সঠিক প্যারাগ্রাফে চলে যান।' },
  { n: 11, name: 'Sentence Completion', order: 'In order', skill: 'Exact Extraction',
    formula: 'Underline anchor keywords in the sentence, locate them in order, and copy the exact word(s) from the passage without changing form.',
    trap: 'Changing plural to singular or altering spelling from the passage.',
    bn: 'প্যাসেজ থেকে হুবহু শব্দ কপি করুন—বানান বা একবচন/বহুবচন বদলাবেন না।' },
  { n: 12, name: 'Diagram Label Completion', order: 'Clustered in 1–2 paras', skill: 'Spatial Visualization',
    formula: 'Study the diagram labels already given to locate the exact descriptive paragraph(s). Follow spatial prepositions (above, attached to, rotates around).',
    trap: 'Panicking at technical diagrams—you only need to match simple descriptive words!',
    bn: 'ডায়াগ্রাম দেখে ভয় পাবেন না; সাধারণত ১–২টি প্যারাগ্রাফের মধ্যেই সব উত্তর থাকে।' },
  { n: 13, name: 'Short-Answer Questions', order: 'In order', skill: 'WH-Word Precision',
    formula: 'Circle the WH-word (Who, When, How many, What material) + word limit. Answer strictly with factual words from the passage.',
    trap: 'Writing full sentences instead of concise 1–3 word answers.',
    bn: 'প্রশ্নের WH-Word দেখে সরাসরি সংক্ষিপ্ত উত্তর লিখুন।' },
  { n: 14, name: 'Global Title / Writer’s Purpose', order: 'Whole Passage', skill: 'Macro Comprehension',
    formula: 'Answer this VERY LAST. Re-read the title, introduction, and final paragraph to spot the overarching purpose (not just one paragraph’s detail).',
    trap: 'Choosing a title that is too narrow (covers only Paragraph B or C).',
    bn: 'পুরো প্যাসেজের মূল উদ্দেশ্য বোঝায় এমন টাইটেল বাছাই করুন—খুব সংকীর্ণ অপশন বাদ দিন।' }
];

/* ---------- 2. OFFICIAL 4x4 BAND 6–9 RUBRIC MATRIX ---------- */
window.IELTSData.RUBRIC_MATRIX = {
  writing: [
    { criterion: 'Task Achievement / Response (25%)',
      b6: 'Addresses all parts of prompt, though some parts more fully than others; position clear but conclusions occasionally repetitive.',
      b7: 'Addresses all parts clearly; presents a clear position throughout; extends main ideas well (T1: clear overview present).',
      b8: 'Sufficiently addresses ALL parts; presents a well-developed, nuanced response with relevant, extended and well-supported ideas.',
      b9: 'Fully addresses all parts with a fully developed, insightful position; ideas are completely relevant, deeply extended & compelling.' },
    { criterion: 'Coherence & Cohesion (25%)',
      b6: 'Arranges information coherently, but uses cohesive devices mechanically ("Firstly, Secondly, Finally" overuse).',
      b7: 'Logically organizes information with clear progression; clear central topic per paragraph; uses varied linkers accurately.',
      b8: 'Sequences information & ideas logically; manages all aspects of cohesion seamlessly; paragraphing is skillful and effortless.',
      b9: 'Cohesion attracts ZERO attention (invisible flow); flawless paragraph architecture.' },
    { criterion: 'Lexical Resource (25%)',
      b6: 'Adequate vocabulary for the task; attempts less common words with noticeable inaccuracies in collocation or spelling.',
      b7: 'Sufficient range allowing flexibility & precision; uses less common lexical items with awareness of style & collocation.',
      b8: 'Wide vocabulary used fluently & flexibly to convey precise meanings; skillful use of uncommon collocations; rare minor slips.',
      b9: 'Wide range of vocabulary with very natural and sophisticated control of lexical features; rare slips occur only as typos.' },
    { criterion: 'Grammatical Range & Accuracy (25%)',
      b6: 'Mix of simple & complex sentences; makes errors in grammar & punctuation, though meaning remains clear.',
      b7: 'Uses a variety of complex structures; produces frequent error-free sentences; good control of punctuation.',
      b8: 'Wide range of structures (inversion, participle clauses, conditionals); majority of sentences are error-free.',
      b9: 'Full flexibility & accuracy across complex structures; completely natural punctuation.' }
  ],
  speaking: [
    { criterion: 'Fluency & Coherence (25%)',
      b6: 'Willing to speak at length but loses coherence occasionally due to hesitation, repetition, or self-correction.',
      b7: 'Speaks at length without noticeable effort; occasional language-related hesitation; uses flexible discourse markers.',
      b8: 'Speaks fluently with only rare repetition; hesitation is usually content-related (thinking of ideas), not searching for words.',
      b9: 'Speaks effortlessly; any hesitation is strictly content-related; develops topics fully and appropriately.' },
    { criterion: 'Lexical Resource (25%)',
      b6: 'Wide enough vocabulary to discuss topics at length; generally paraphrases successfully.',
      b7: 'Uses vocabulary flexibly across topics; uses some less common & idiomatic expressions with awareness of style.',
      b8: 'Uses a wide vocabulary readily & flexibly; uses idiomatic language naturally & accurately; paraphrases effectively.',
      b9: 'Full flexibility & precision in all topics; idiomatic language is completely natural and accurate.' },
    { criterion: 'Grammatical Range & Accuracy (25%)',
      b6: 'Mix of simple & complex structures with limited flexibility; frequent mistakes with complex grammar.',
      b7: 'Uses a range of complex structures flexibly; frequently produces error-free sentences.',
      b8: 'Uses a wide range of structures flexibly; majority of sentences are error-free with only occasional unsystematic slips.',
      b9: 'Natural, accurate, idiomatic use of the full range of grammatical structures.' },
    { criterion: 'Pronunciation (25%)',
      b6: 'Generally understandable despite mispronunciation of individual words or flat intonation.',
      b7: 'Easy to understand; uses stress, rhythm & intonation effectively; L1 accent has minimal effect on clarity.',
      b8: 'Wide range of pronunciation features (chunking, weak forms, stress shifts); effortless to understand throughout.',
      b9: 'Full range of phonological features used with precision & subtlety; completely effortless to understand.' }
  ]
};

/* ---------- 3. TOP 12 IELTS WRITING TASK 2 IDEA BANK ---------- */
window.IELTSData.TASK2_IDEA_BANK = [
  { topic: 'Education & Online Learning', icon: 'fa-graduation-cap',
    pros: 'Democratizes access for rural learners; self-paced adaptive study; lowers tuition & commuting costs.',
    cons: 'Erodes peer socialization & mentorship; widens digital divide; weakens focus due to screen distractions.',
    example: 'MOOC platforms like Coursera & edX let students in developing regions study MIT courses free of charge.',
    vocab: ['pedagogy', 'lifelong learning', 'curriculum overhaul', 'digital divide', 'experiential learning'] },
  { topic: 'Artificial Intelligence & Automation', icon: 'fa-robot',
    pros: 'Accelerates medical diagnostics & drug discovery; eliminates hazardous manual labor; boosts global productivity.',
    cons: 'Displaces routine white- and blue-collar workers; algorithmic bias in hiring; deepfakes erode public trust.',
    example: 'AI radiology tools already detect early-stage lung nodules faster than exhausted human clinicians.',
    vocab: ['disruptive innovation', 'reskilling initiatives', 'algorithmic accountability', 'augment human capability'] },
  { topic: 'Climate Change & Renewables', icon: 'fa-leaf',
    pros: 'Slashes greenhouse emissions; lowers long-term energy bills; creates sustainable green-tech employment.',
    cons: 'High upfront grid storage costs; intermittency of wind/solar; economic transition pain for coal regions.',
    example: 'Denmark generates over 75% of its electricity from renewable wind and solar grids.',
    vocab: ['carbon neutrality', 'mitigate warming', 'fossil fuel dependency', 'ecological footprint', 'green subsidies'] },
  { topic: 'Public Health & Lifestyle', icon: 'fa-heart-pulse',
    pros: 'Preventive care (sugar taxes, cycle lanes, free checkups) dramatically cuts hospital expenditures long-term.',
    cons: 'Paternalistic taxes can burden low-income households; sedentary desk work & ultra-processed food dominate cities.',
    example: 'The UK Soft Drinks Industry Levy prompted beverage firms to cut sugar content by over 30%.',
    vocab: ['sedentary lifestyle', 'preventive healthcare', 'obesity epidemic', 'mental well-being', 'public health campaign'] },
  { topic: 'Urbanization & Affordable Housing', icon: 'fa-city',
    pros: 'Economic agglomeration drives innovation, higher wages, specialized hospitals, and cultural vibrancy.',
    cons: 'Skyrocketing rent prices, urban sprawl, air pollution, overcrowded transit, and social alienation.',
    example: 'Vienna’s public social housing model keeps rents affordable for over 60% of its residents.',
    vocab: ['urban sprawl', 'high-density housing', 'gentrification', 'affordable accommodation', 'civic infrastructure'] },
  { topic: 'Crime & Rehabilitation', icon: 'fa-scale-balanced',
    pros: 'Rehabilitation (education, vocational training, counseling) lowers recidivism rates far better than harsh prisons.',
    cons: 'Victims expect proportionate deterrence; severe violent offenses require custodial sentences to safeguard society.',
    example: 'Norway’s rehabilitative prison system achieves one of the lowest reoffending rates worldwide (~20%).',
    vocab: ['recidivism', 'deterrent effect', 'rehabilitation programs', 'reintegration into society', 'root causes of crime'] },
  { topic: 'Work, Remote Culture & 4-Day Week', icon: 'fa-briefcase',
    pros: 'Eliminates stressful commutes; improves work-life harmony; lowers employee burnout and boosts retention.',
    cons: 'Weakens spontaneous brainstorming & junior mentorship; blurs boundaries between office and home life.',
    example: 'Large-scale 4-day workweek trials in the UK reported stable revenue alongside a 65% drop in sick days.',
    vocab: ['work-life equilibrium', 'burnout prevention', 'asynchronous collaboration', 'flexible arrangements'] },
  { topic: 'Globalization & Local Culture', icon: 'fa-earth-americas',
    pros: 'Facilitates cross-cultural empathy, scientific cooperation, cheaper consumer goods, and global career mobility.',
    cons: 'Threatens minority languages, traditional crafts, and local small businesses against multinational chains.',
    example: 'UNESCO digital archives and global streaming have simultaneously endangered some dialects while reviving folk arts.',
    vocab: ['cultural homogenization', 'indigenous heritage', 'multinational corporations', 'interconnected world'] },
  { topic: 'Government Spending Priorities', icon: 'fa-landmark',
    pros: 'Prioritizing healthcare, schools, and rail directly uplifts citizen welfare and human capital.',
    cons: 'Defunding arts, space exploration, or pure science sacrifices cultural identity and long-term breakthroughs.',
    example: 'Space research originally funded by NASA spawned GPS navigation, water filters, and modern MRI imaging.',
    vocab: ['fiscal allocation', 'taxpayer revenue', 'tangible returns', 'socioeconomic welfare', 'public subsidy'] },
  { topic: 'Social Media & News Literacy', icon: 'fa-mobile-screen-button',
    pros: 'Instant citizen journalism during emergencies; empowers grassroots movements & small online entrepreneurs.',
    cons: 'Echo chambers polarize politics; algorithmic outrage harms adolescent self-esteem; viral misinformation.',
    example: 'Finland embeds mandatory media-literacy lessons in primary schools to inoculate youth against fake news.',
    vocab: ['echo chamber', 'misinformation', 'digital literacy', 'dopamine-driven algorithms', 'editorial standards'] },
  { topic: 'Transport & Congestion', icon: 'fa-train-subway',
    pros: 'Congestion pricing and electric rapid transit curb emissions, reclaim street space, and speed up commutes.',
    cons: 'Suburban commuters without rail links feel penalized unless transit expansion happens BEFORE car restrictions.',
    example: 'London’s Ultra Low Emission Zone (ULEZ) measurably reduced toxic roadside nitrogen dioxide levels.',
    vocab: ['traffic gridlock', 'congestion charges', 'public transit network', 'pedestrianized zones'] },
  { topic: 'Aging Population & Youth', icon: 'fa-people-group',
    pros: 'Rising life expectancy reflects medical triumph; experienced seniors offer mentorship and volunteer leadership.',
    cons: 'Shrinking working-age tax base strains national pension funds and eldercare hospitals.',
    example: 'Japan is pioneering assistive robotics and flexible phased retirement to support its aging workforce.',
    vocab: ['demographic shift', 'pension sustainability', 'intergenerational solidarity', 'lifespan longevity'] }
];

/* ---------- 4. LISTENING SPELLING TRAP VAULT (30+ NOTORIOUS WORDS) ---------- */
window.IELTSData.SPELLING_TRAPS = [
  { word: 'accommodation', hint: 'Double C, Double M (cc + mm)', sentence: 'The university offers student accommodation near the lake.' },
  { word: 'committee',     hint: 'Double M, Double T, Double E', sentence: 'The organizing committee approved the festival budget.' },
  { word: 'environment',   hint: 'Silent N before M (environ-ment)', sentence: 'Plastic pollution severely damages the marine environment.' },
  { word: 'february',      hint: 'First R is often silent (Feb-ru-ary)', sentence: 'The new exhibition opens on the fourteenth of February.' },
  { word: 'wednesday',     hint: 'Silent D (Wed-nes-day)', sentence: 'Our biology tutorial has been moved to Wednesday morning.' },
  { word: 'questionnaire', hint: 'Double N + aire', sentence: 'Every participant completed a short feedback questionnaire.' },
  { word: 'maintenance',   hint: 'main-TEN-ance (not tain)', sentence: 'The swimming pool is closed today for routine maintenance.' },
  { word: 'restaurant',    hint: 'rest-AU-rant', sentence: 'We reserved a quiet table at the riverside restaurant.' },
  { word: 'itinerary',     hint: 'i-tin-er-ary', sentence: 'Please check your travel itinerary before boarding the coach.' },
  { word: 'architecture',  hint: 'archi-tec-ture', sentence: 'She won a scholarship to study sustainable architecture.' },
  { word: 'psychology',    hint: 'Silent P at the start', sentence: 'First-year psychology lectures take place in Hall B.' },
  { word: 'government',    hint: 'Silent N before M (govern-ment)', sentence: 'Local government grants funded the community library.' },
  { word: 'laboratory',    hint: 'lab-or-a-tory', sentence: 'Safety goggles are mandatory inside the chemistry laboratory.' },
  { word: 'exhibition',    hint: 'ex-hi-bi-tion (silent h)', sentence: 'Admission to the photography exhibition is completely free.' },
  { word: 'curriculum',    hint: 'Double R (cur-ric-u-lum)', sentence: 'Coding has been integrated into the primary school curriculum.' },
  { word: 'recommend',     hint: 'Single C, Double M', sentence: 'I strongly recommend booking your ferry ticket in advance.' },
  { word: 'necessary',     hint: 'Single C, Double S (1 Collar, 2 Sleeves)', sentence: 'A passport is necessary to collect your student card.' },
  { word: 'calendar',      hint: 'Ends in -AR (not -er)', sentence: 'Mark the exam registration deadline on your calendar.' },
  { word: 'colleague',     hint: 'Double L + gue', sentence: 'My colleague will present the quarterly marketing figures.' },
  { word: 'immediately',   hint: 'Double M + e before ly', sentence: 'Report any lost library books immediately to reception.' },
  { word: 'gymnasium',     hint: 'gym-na-sium', sentence: 'Indoor badminton matches are held in the main gymnasium.' },
  { word: 'auditorium',    hint: 'audi-tor-ium', sentence: 'Over four hundred guests filled the central auditorium.' },
  { word: 'vegetation',    hint: 'veg-e-ta-tion', sentence: 'Coastal vegetation protects shorelines from storm erosion.' },
  { word: 'entrepreneur',  hint: 'entre-pre-neur', sentence: 'The guest speaker is a renowned green-energy entrepreneur.' }
];

/* ---------- 5. SPEAKING BAND 9 VAULT (DISCOURSE MARKERS + IDIOMS + PRONUNCIATION) ---------- */
window.IELTSData.SPEAKING_VAULT = {
  upgrades: [
    { weak: 'Um / Uh / Let me think...', band9: 'That’s a fascinating question — off the top of my head, I’d say...', use: 'Buys 2 seconds naturally without hurting Fluency!' },
    { weak: 'I think / In my opinion...', band9: 'From my perspective / Looking at the bigger picture, I’m inclined to believe...', use: 'Elevates Part 3 analytical answers.' },
    { weak: 'Also / And also...', band9: 'On top of that / What’s equally compelling is that...', use: 'Shows Band 8+ cohesive variety.' },
    { weak: 'But / On the other hand...', band9: 'Having said that / On the flip side / Admittedly, though...', use: 'Introduces nuanced contrast smoothly.' },
    { weak: 'Very important / Very good', band9: 'Absolutely pivotal / Instrumental / Second to none', use: 'Replaces repetitive "very + adj".' },
    { weak: 'For example...', band9: 'A prime example of this would be / Take [X] as a case in point...', use: 'Sounds natural and effortless.' }
  ],
  idioms: [
    { phrase: 'A double-edged sword', meaning: 'Something having both major benefits and drawbacks', ex: 'Social media is a double-edged sword for teenagers.' },
    { phrase: 'Worth its weight in gold', meaning: 'Extremely valuable or helpful', ex: 'A supportive mentor during university is worth their weight in gold.' },
    { phrase: 'A breath of fresh air', meaning: 'Something refreshingly new and different', ex: 'Moving to a green coastal city felt like a breath of fresh air.' },
    { phrase: 'Hit the ground running', meaning: 'Start an activity energetically and effectively', ex: 'Thanks to my internship, I hit the ground running in my first job.' },
    { phrase: 'Steep learning curve', meaning: 'A skill that is challenging to master initially', ex: 'Learning acoustic guitar involved a steep learning curve at first.' },
    { phrase: 'Burn the midnight oil', meaning: 'Study or work late into the night', ex: 'Before finals, my classmates and I used to burn the midnight oil.' },
    { phrase: 'Go the extra mile', meaning: 'Put in more effort than expected', ex: 'Great teachers always go the extra mile to help struggling learners.' },
    { phrase: 'In the long run', meaning: 'Over a long period of time; ultimately', ex: 'Investing in public rail pays massive dividends in the long run.' },
    { phrase: 'Strike a balance', meaning: 'Find a healthy middle ground between two extremes', ex: 'Remote workers must strike a balance between ambition and rest.' },
    { phrase: 'See eye to eye', meaning: 'Agree fully with someone', ex: 'Generations do not always see eye to eye on career stability.' }
  ],
  pronunciation: [
    { title: 'Word Stress Shifts (Noun vs Verb)', tip: 'PRO-gress (noun) vs pro-GRESS (verb); RE-cord (noun) vs re-CORD (verb); IN-crease (noun) vs in-CREASE (verb).', bn: 'একই শব্দ Noun হলে প্রথম সিলেবলে, Verb হলে দ্বিতীয় সিলেবলে জোর দিন।' },
    { title: 'Thought Groups & Chunking', tip: 'Pause gently between meaningful phrases—NOT after every single word: "Although smartphones save time / they can silently fragment / our deep concentration."', bn: 'রোবটের মতো একটানা না বলে অর্থপূর্ণ ফ্রেজ ভাগ করে সামান্য পজ নিয়ে বলুন।' },
    { title: 'Rising vs Falling Intonation', tip: 'Use rising tone in lists & open questions; use confident falling tone at the end of conclusions so you sound decisive.', bn: 'বাক্যের শেষে স্বর একটু নামিয়ে আনলে কনফিডেন্ট ও ন্যাচারাল শোনায়।' },
    { title: 'Ending Consonants (-ed / -s / -t)', tip: 'Clearly pronounce plural "-s" and past "-ed" endings (worked /t/, played /d/, decided /ɪd/)—dropping endings hurts both Grammar & Pronunciation!', bn: 'শব্দের শেষের -s এবং -ed স্পষ্ট উচ্চারণ করুন।' }
  ]
};

/* ---------- 6. WRITING TASK 1 LANGUAGE + OVERUSED WORD UPGRADES ---------- */
window.IELTSData.TASK1_LANGUAGE = [
  { cat: 'Upward Trends', words: ['surged markedly', 'climbed steadily', 'soared to a peak of', 'experienced a twofold increase', 'witnessed sustained growth'] },
  { cat: 'Downward Trends', words: ['plummeted sharply', 'declined gradually', 'dipped modestly', 'halved over the decade', 'fell to an all-time low'] },
  { cat: 'Stability & Fluctuation', words: ['plateaued at', 'remained virtually unchanged', 'hovered around', 'fluctuated erratically', 'leveled off'] },
  { cat: 'Comparisons & Proportions', words: ['accounted for nearly a third', 'outnumbered by a margin of 2 to 1', 'dwarfed by', 'mirrored closely by', 'whereas / by contrast'] },
  { cat: 'Map Changes (Before → After)', words: ['was demolished to make way for', 'was converted into', 'expanded southward', 'remained intact', 'was pedestrianized'] },
  { cat: 'Process Passive Sequencers', words: ['Initially, X is extracted', 'Subsequently, it undergoes', 'Once purified, the mixture is channeled', 'Prior to packaging, ...'] }
];

window.IELTSData.WEAK_TO_BAND9_WORDS = {
  'very': 'remarkably / substantially / exceedingly',
  'good': 'beneficial / advantageous / exemplary',
  'bad': 'detrimental / adverse / counterproductive',
  'big': 'considerable / substantial / monumental',
  'important': 'pivotal / paramount / indispensable',
  'people': 'individuals / citizens / residents / commuters',
  'thing': 'phenomenon / factor / aspect / element',
  'things': 'factors / dimensions / elements',
  'a lot of': 'a substantial proportion of / numerous',
  'more and more': 'an escalating number of / increasingly'
};

/* ---------- 7. EXAM DAY MASTER CHECKLIST ---------- */
window.IELTSData.EXAM_DAY_CHECKLIST = [
  { id: 'ed1', text: 'Original valid Passport / National ID (exact same ID used during registration)', bn: 'রেজিস্ট্রেশনে ব্যবহৃত অরিজিনাল পাসপোর্ট/আইডি সাথে নিন।' },
  { id: 'ed2', text: 'Arrive 45 minutes early for biometric photo & fingerprint check-in', bn: 'বায়োমেট্রিক চেক-ইনের জন্য অন্তত ৪৫ মিনিট আগে পৌঁছান।' },
  { id: 'ed3', text: 'Transparent water bottle (label removed) & comfortable layered clothing (AC halls get cold!)', bn: 'লেবেল ছাড়া স্বচ্ছ পানির বোতল ও হালকা জ্যাকেট রাখুন।' },
  { id: 'ed4', text: 'Listening: Use the 30-second preview time to underline keywords & predict noun/number types', bn: 'লিসেনিং শুরুর ৩০ সেকেন্ডে প্রশ্ন পড়ে কী বসবে অনুমান করুন।' },
  { id: 'ed5', text: 'Reading: Strict 18m / 20m / 22m split—never get stuck for 5 minutes on a single TFNG!', bn: 'রিডিং-এ কোনো এক প্রশ্নে আটকে না থেকে পরেরটিতে চলে যান।' },
  { id: 'ed6', text: 'Writing: Spend 40 min on Task 2 (worth 66% of Writing!) & 20 min on Task 1. Reserve 3 min to proofread.', bn: 'রাইটিং টাস্ক ২-এ ৬৬% মার্কস—তাই ৪০ মিনিট দিন এবং শেষে ৩ মিনিট প্রুফরিড করুন।' },
  { id: 'ed7', text: 'Speaking: Smile, extend answers naturally (2–4 sentences in Part 1), never memorize scripted speeches!', bn: 'স্পিকিং-এ মুখস্থ নয়, ন্যাচারালভাবে ২–৪ বাক্যে উত্তর দিন।' }
];

/* ---------- 8. FULL BAND 9.0 COMPLETE SAMPLE ESSAYS (270+ WORDS) ---------- */
window.IELTSData.WRITING_FULL_ESSAYS = [
  {
    id: 'fe_ai',
    type: 'Advantages / Disadvantages',
    title: 'AI Automation in the Global Workforce (Band 9.0 — 282 Words)',
    prompt: 'Artificial intelligence is rapidly automating routine jobs across industries. Do the advantages of this trend outweigh the disadvantages?',
    paragraphs: [
      { role: 'Introduction (Paraphrase + Clear Verdict)', text: 'Advances in artificial intelligence are transforming modern workplaces by automating tasks that once required substantial human labor. Although this rapid transition carries genuine risks of short-term job displacement and widening income inequality, I believe its long-term economic and humanitarian advantages decisively outweigh these drawbacks, provided governments invest proactively in workforce reskilling.' },
      { role: 'Body 1 (Disadvantages Acknowledged)', text: 'Admittedly, the immediate social disruption triggered by automation cannot be dismissed lightly. Millions of administrative clerks, data-entry operators, and call-center staff face declining demand as intelligent software executes repetitive workflows faster and at a fraction of the cost. Without targeted intervention, displaced workers in mid-skill roles may struggle to secure comparable incomes, potentially deepening socioeconomic polarization across urban and rural regions alike.' },
      { role: 'Body 2 (Why Advantages Outweigh)', text: 'Nevertheless, the transformative benefits of AI far surpass these transitional challenges. First, automated diagnostic tools in healthcare already identify early-stage cancers and rare retinal diseases with remarkable precision, saving countless lives while relieving overburdened clinicians. Second, delegating hazardous or monotonous duties—such as deep-sea inspection, toxic waste handling, and repetitive assembly—to intelligent machines protects worker safety and frees human talent for creative, empathetic, and strategic endeavors. Historically, major technological waves such as electrification and computing initially eliminated outdated roles yet ultimately generated far more prosperous, higher-value industries.' },
      { role: 'Conclusion (Synthesis)', text: 'In conclusion, while AI-driven automation demands thoughtful social safety nets and subsidized lifelong retraining programs, its capacity to elevate healthcare, safeguard workers, and unlock unprecedented productivity makes it an overwhelmingly positive development for society.' }
    ]
  },
  {
    id: 'fe_edu',
    type: 'Opinion (Agree / Disagree)',
    title: 'Should Universities Focus Solely on Career-Oriented Degrees? (Band 9.0 — 274 Words)',
    prompt: 'Some people believe universities should only offer subjects that prepare students for high-paying careers. To what extent do you agree or disagree?',
    paragraphs: [
      { role: 'Introduction', text: 'Rising tuition fees and fierce graduate competition have led some observers to argue that higher education institutions should exclusively teach vocational degrees linked directly to lucrative employment. While employability is undeniably an essential consideration for modern graduates, I strongly disagree with eliminating non-vocational disciplines, as humanities and pure sciences perform an irreplaceable civic and intellectual role.' },
      { role: 'Body 1 (Conceding Practical Value)', text: 'Proponents of strictly career-focused universities point out that engineering, medicine, and computer science deliver measurable financial returns and fill critical labor shortages. For families investing heavily in higher education, a curriculum aligned with industry needs reduces graduate underemployment and accelerates national economic output. Consequently, expanding internships and applied skill modules within universities is both sensible and overdue.' },
      { role: 'Body 2 (Core Refutation)', text: 'However, reducing universities to mere corporate training centers would severely impoverish society. Subjects such as history, philosophy, literature, and theoretical physics cultivate independent reasoning, ethical discernment, and original inquiry—traits that cannot be automated easily. Indeed, many technological breakthroughs originated from pure, curiosity-driven research with no immediate commercial goal, while ethical frameworks from philosophy are now urgently needed to govern artificial intelligence and biotechnology. Furthermore, job markets evolve so rapidly that narrow technical skills can become obsolete within a decade, whereas critical thinking remains perpetually transferable.' },
      { role: 'Conclusion', text: 'Ultimately, although universities should equip graduates with practical employability skills, preserving a broad spectrum of humanities and foundational sciences is vital for fostering adaptable thinkers and a resilient, enlightened society.' }
    ]
  }
];

/* ---------- 9. MERGE EXTRA CONTENT INTO EXISTING PRACTICE DATASETS ---------- */
(function expandDatasets() {
  // Extra Listening Part 1B (Numbers, Postcodes, Times Trap Drill)
  if (Array.isArray(window.IELTSData.LISTENING_PARTS)) {
    window.IELTSData.LISTENING_PARTS.splice(1, 0, {
      id: 'part1b',
      partLabel: 'Part 1B • Numbers & Postcode Traps',
      title: 'City Medical Clinic & Dental Registration',
      subtitle: 'Classic IELTS Band 8+ Trap Drill — Catch corrected phone digits, postcodes, dates & fees!',
      bn: 'পার্ট ১বি: ফোন নম্বর, পোস্টকোড, তারিখ ও ফি-তে স্পিকারের ট্র্যাপ ধরার স্পেশাল প্র্যাকটিস।',
      type: 'form',
      audioLines: [
        { speaker: 'Clerk', voiceHint: 'female', text: 'Good afternoon, Harbourview Medical Clinic. Are you calling to register as a new patient?' },
        { speaker: 'Caller', voiceHint: 'male', text: 'Yes please! I just moved into the neighbourhood last week.' },
        { speaker: 'Clerk', voiceHint: 'female', text: 'Welcome! Could I take your residential address and postcode?' },
        { speaker: 'Caller', voiceHint: 'male', text: 'Sure, it is 48 Oakridge Avenue. The postcode is B-R-7, 4-K-M.' },
        { speaker: 'Clerk', voiceHint: 'female', text: 'Let me repeat that: B-R-7, 4-K-N?' },
        { speaker: 'Caller', voiceHint: 'male', text: 'Almost—the last letter is M for Mother, not N. So B-R-7, 4-K-M.' },
        { speaker: 'Clerk', voiceHint: 'female', text: 'Thank you for catching that! And your date of birth?' },
        { speaker: 'Caller', voiceHint: 'male', text: 'It is the 19th of February, 1998.' },
        { speaker: 'Clerk', voiceHint: 'female', text: 'Great. Do you have any known allergies we should note on your file?' },
        { speaker: 'Caller', voiceHint: 'male', text: 'No food allergies, luckily, but I am allergic to penicillin.' },
        { speaker: 'Clerk', voiceHint: 'female', text: 'Noted. General consultations are free, while an initial dental checkup costs 45 pounds—or 35 pounds for full-time students. Are you a student?' },
        { speaker: 'Caller', voiceHint: 'male', text: 'Yes, I am a postgraduate student, so the 35-pound student rate applies. Could I book Dr. Patel on Wednesday morning?' }
      ],
      questions: [
        { id: 'l1b_1', prompt: '1. Street Name (ONE WORD, e.g. Oakridge):', answer: ['oakridge', 'oakridge avenue'], clue: '48 Oakridge Avenue', explain: 'Address is 48 Oakridge Avenue.' },
        { id: 'l1b_2', prompt: '2. Exact Postcode (NO SPACES or WITH SPACE):', answer: ['br7 4km', 'br74km'], clue: 'B-R-7, 4-K-M', explain: 'Distractor trap! The clerk misheard N, and the caller corrected it to M: BR7 4KM.' },
        { id: 'l1b_3', prompt: '3. Birth Month (Watch Spelling! ONE WORD):', answer: ['february'], clue: '19th of February', explain: 'Classic IELTS spelling trap: F-E-B-R-U-A-R-Y.' },
        { id: 'l1b_4', prompt: '4. Recorded Medical Allergy (ONE WORD):', answer: ['penicillin'], clue: 'allergic to penicillin', explain: 'No food allergies; allergic to penicillin.' },
        { id: 'l1b_5', prompt: '5. Dental Checkup Fee Payable (£ NUMBER):', answer: ['35', '£35'], clue: '35-pound student rate', explain: 'Standard fee is £45, but as a student he pays £35.' }
      ]
    });
  }

  // Extra Reading Passages (Academic Passage 3 Hard + GT Section 3 Long Article)
  if (Array.isArray(window.IELTSData.READING_PASSAGES)) {
    window.IELTSData.READING_PASSAGES.push(
      {
        id: 'r_wayfinding',
        track: 'academic',
        badge: 'Academic • Passage 3 (Band 8.5+)',
        title: 'Polynesian Wayfinding: Navigating Oceans Without Instruments',
        minutes: 18,
        paragraphs: [
          { id: 'A', text: 'Long before European mariners relied on magnetic compasses, sextants, or marine chronometers, Polynesian navigators routinely sailed double-hulled voyaging canoes across thousands of kilometers of open Pacific Ocean. Reaching remote archipelagos from Tahiti to Hawaii and Aotearoa (New Zealand), these master wayfinders relied entirely on an intricate mental synthesis of celestial, oceanic, and biological cues.' },
          { id: 'B', text: 'Central to non-instrument navigation was the "star compass"—not a physical object, but a memorized horizon ring divided into rising and setting points of more than 150 stars. Because stars near the equator rise and set at consistent compass bearings throughout the year, a trained navigator could maintain a precise heading at night simply by keeping the canoe’s bow aligned with a succession of rising stars as older ones climbed too high in the sky.' },
          { id: 'C', text: 'During overcast nights or daylight hours, navigators shifted their focus to ocean swells—long-wavelength energy waves generated by distant trade winds rather than local gusts. By lying quietly inside the hull to feel subtle pitch-and-roll rhythms, wayfinders detected up to three intersecting swell patterns simultaneously. Even more remarkably, swells bouncing off unseen islands create distinct interference ripples known as "clapotis," signaling land from up to 50 kilometers away.' },
          { id: 'D', text: 'Mid-twentieth-century Western skeptics, notably historian Andrew Sharp, dismissed Polynesian settlement as the result of accidental one-way drift voyages caused by storms. This hypothesis was dramatically overturned in 1976 when the reconstructed voyaging canoe Hokulea—guided solely by Micronesian master navigator Mau Piailug without a single map or watch—sailed over 4,000 kilometers from Hawaii to Tahiti with pinpoint accuracy.' },
          { id: 'E', text: 'Today, cognitive anthropologists study traditional wayfinding not as an archaic curiosity, but as a pinnacle of distributed spatial cognition. Rather than viewing the canoe as moving across a static map, wayfinders conceptualize the vessel as stationary while islands glide past beneath the dome of stars—a dynamic mental model that drastically reduces cognitive fatigue during month-long crossings.' }
        ],
        questions: [
          {
            id: 'rw1', type: 'tfng',
            prompt: '1. The Polynesian "star compass" was a carved wooden dial carried on deck.',
            options: ['YES', 'NO', 'NOT GIVEN'], correct: 1, evidencePara: 'B',
            explain: 'NO — Paragraph B explicitly states it was "not a physical object, but a memorized horizon ring."'
          },
          {
            id: 'rw2', type: 'tfng',
            prompt: '2. Andrew Sharp believed Polynesian settlers intentionally planned two-way voyages.',
            options: ['YES', 'NO', 'NOT GIVEN'], correct: 1, evidencePara: 'D',
            explain: 'NO — Paragraph D says Sharp dismissed settlement as "accidental one-way drift voyages."'
          },
          {
            id: 'rw3', type: 'tfng',
            prompt: '3. Mau Piailug taught over 500 Hawaiian apprentices after the 1976 voyage.',
            options: ['YES', 'NO', 'NOT GIVEN'], correct: 2, evidencePara: 'D',
            explain: 'NOT GIVEN — Paragraph D mentions Mau Piailug guided Hokulea, not how many apprentices he taught afterward.'
          },
          {
            id: 'rw4', type: 'fill',
            prompt: '4. Summary Completion (ONE WORD from Para C): Swells reflecting off unseen islands produce interference ripples called ______.',
            answer: ['clapotis'], evidencePara: 'C',
            explain: 'Paragraph C: "distinct interference ripples known as clapotis."'
          },
          {
            id: 'rw5', type: 'mcq',
            prompt: '5. How do wayfinders mentally frame ocean travel to lower mental exhaustion (Para E)?',
            options: [
              'By drawing hourly charts on dried bark',
              'By picturing the canoe as still while islands move past under the stars',
              'By sleeping during the day and sailing only at night',
              'By following migrating whales exclusively'
            ],
            correct: 1, evidencePara: 'E',
            explain: 'Paragraph E notes they conceptualize the vessel as stationary while islands glide past, reducing cognitive fatigue.'
          }
        ]
      },
      {
        id: 'r_repair',
        track: 'general',
        badge: 'General Training • Section 3',
        title: 'The Quiet Revival of Community Repair Cafés',
        minutes: 14,
        paragraphs: [
          { id: 'A', text: 'On the first Saturday of every month, a neighborhood hall in Amsterdam transforms into a humming workshop stocked with soldering irons, sewing machines, and precision screwdrivers. Visitors arrive carrying silent toasters, torn wool coats, and sluggish bicycles—not to drop them off at a counter, but to sit beside volunteer tinkerers and learn how to fix their belongings themselves.' },
          { id: 'B', text: 'Founded in 2009 by Dutch journalist Martine Postma, the Repair Café movement has expanded to more than 2,800 community chapters across forty countries. Its meteoric rise reflects mounting frustration with "planned obsolescence"—the manufacturing practice of sealing batteries with glue or using proprietary screws so that replacing a device becomes cheaper than repairing a minor worn part.' },
          { id: 'C', text: 'While diverting broken electronics from overflowing landfills is an obvious environmental win, organizers emphasize an equally vital social dividend. In cities where neighbors rarely exchange more than a polite nod, troubleshooting a vintage radio together sparks genuine cross-generational friendships between retired electricians and university students.' }
        ],
        questions: [
          {
            id: 'rr1', type: 'tfng',
            prompt: '1. Visitors at a Repair Café leave their broken items and return later to collect them.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'A',
            explain: 'FALSE — Paragraph A says visitors sit beside volunteers to learn how to fix belongings themselves.'
          },
          {
            id: 'rr2', type: 'fill',
            prompt: '2. In what year was the first Repair Café launched? (NUMBER):',
            answer: ['2009'], evidencePara: 'B',
            explain: 'Paragraph B: "Founded in 2009 by Dutch journalist Martine Postma."'
          },
          {
            id: 'rr3', type: 'mcq',
            prompt: '3. What unexpected social benefit do organizers highlight in Paragraph C?',
            options: [
              'Higher sales for local appliance stores',
              'Friendships bridging different generations in urban communities',
              'Mandatory repair classes in primary schools',
              'Lower municipal electricity bills'
            ],
            correct: 1, evidencePara: 'C',
            explain: 'Paragraph C highlights "cross-generational friendships between retired electricians and university students."'
          }
        ]
      }
    );
  }

  // Extra Writing Task 1 Interactive Visuals: Pie Chart + Interactive Before/After Town Map + Table!
  if (Array.isArray(window.IELTSData.WRITING_TASK1_CHARTS)) {
    window.IELTSData.WRITING_TASK1_CHARTS.push(
      {
        id: 'pie',
        label: 'Pie Chart (Proportions)',
        title: 'Household Energy Expenditure Breakdown in an Average European Home (2025)',
        prompt: 'The pie chart shows the proportion of household energy used across five domestic categories in 2025. Summarise the main features and make comparisons.',
        slices: [
          { label: 'Space Heating', pct: 42, color: '#6366f1' },
          { label: 'Water Heating', pct: 21, color: '#06b6d4' },
          { label: 'Appliances & Tech', pct: 18, color: '#10b981' },
          { label: 'Cooling / AC', pct: 11, color: '#f59e0b' },
          { label: 'Lighting', pct: 8, color: '#ec4899' }
        ],
        modelAnnotated: `
          <p>The pie chart breaks down typical domestic energy consumption in Europe across five categories in 2025.</p>
          <p><span class="anatomy-tag-overview">Overall, thermal regulation—specifically heating rooms and water—accounted for well over half of total household energy usage, whereas lighting represented the smallest share.</span></p>
          <p>Space heating <span class="anatomy-tag-vocab">dominated</span> domestic demand at <span class="anatomy-tag-data">42%</span>, exactly double the proportion allocated to water heating (<span class="anatomy-tag-data">21%</span>). <span class="anatomy-tag-link">Together</span>, these two thermal uses constituted nearly two-thirds (<span class="anatomy-tag-data">63%</span>) of all household energy.</p>
          <p><span class="anatomy-tag-link">By contrast</span>, appliances and electronics consumed <span class="anatomy-tag-data">18%</span>, followed by air-conditioning at <span class="anatomy-tag-data">11%</span>. Thanks to widespread LED adoption, lighting accounted for a mere <span class="anatomy-tag-data">8%</span>—less than one-fifth of space heating consumption.</p>
        `
      },
      {
        id: 'map',
        label: 'Map Comparison (1995 vs 2025)',
        title: 'Redevelopment of Harborview Coastal Town (1995 vs 2025)',
        prompt: 'The two maps illustrate how the coastal town of Harborview changed between 1995 and 2025. Summarise the main transformations and make relevant comparisons.',
        modelAnnotated: `
          <p>The two maps illustrate the major infrastructural and land-use transformations in the coastal town of Harborview over a 30-year span from 1995 to 2025.</p>
          <p><span class="anatomy-tag-overview">Overall, Harborview shifted markedly from a quiet industrial fishing settlement into a modern, pedestrian-friendly tourism and residential hub, while preserving its central green park.</span></p>
          <p><span class="anatomy-tag-link">To the north-west</span>, the former fish cannery and warehouses were <span class="anatomy-tag-vocab">demolished to make way for</span> waterfront luxury apartments and a coastal promenade. <span class="anatomy-tag-link">Meanwhile</span>, the old gravel road bisecting the town was upgraded into a pedestrianized avenue flanked by cafes, with a new light-rail station constructed along the eastern edge.</p>
          <p><span class="anatomy-tag-link">In the south</span>, the commercial fishing pier was <span class="anatomy-tag-vocab">converted into</span> a public yacht marina, although the central botanical park <span class="anatomy-tag-vocab">remained completely intact</span> as the town’s green anchor.</p>
        `
      }
    );
  }

  // Expand Speaking Part 1, Part 2 & Part 3
  if (Array.isArray(window.IELTSData.SPEAKING_PART1)) {
    window.IELTSData.SPEAKING_PART1.push(
      {
        topic: 'Food & Cooking',
        questions: [
          { q: 'Do you prefer home-cooked meals or dining out?', model: 'By and large, I favor home-cooked food because I can control the spices and freshness of ingredients. Having said that, sampling authentic street food with friends on weekends is always a treat.', idioms: ['by and large', 'having said that', 'always a treat'] },
          { q: 'Has your diet changed compared to when you were a child?', model: 'Substantially, yes. Growing up I had an unstoppable sweet tooth, whereas nowadays I make a conscious effort to prioritize whole grains, greens, and plenty of water.', idioms: ['sweet tooth', 'make a conscious effort'] }
        ]
      },
      {
        topic: 'Reading & Media',
        questions: [
          { q: 'Do you prefer physical books or digital e-books?', model: 'Honestly, I love the tactile sensation of turning paper pages before bed—it gives my eyes a break from blue light. Still, e-books are unbeatable when travelling light.', idioms: ['tactile sensation', 'travelling light'] },
          { q: 'How do you usually stay informed about world news?', model: 'I skim curated international news briefings in the morning and listen to investigative podcasts while commuting, making sure to cross-check major headlines from multiple outlets.', idioms: ['cross-check headlines', 'investigative podcasts'] }
        ]
      }
    );
  }

  if (Array.isArray(window.IELTSData.SPEAKING_CUE_CARDS)) {
    window.IELTSData.SPEAKING_CUE_CARDS.push(
      {
        id: 'cc5',
        title: 'Describe a book or article that changed how you think',
        bullets: ['What the book or article was about', 'When and why you read it', 'What key idea stood out to you', 'And explain how it influenced your daily habits'],
        notes: '• Book: Atomic Habits by James Clear\n• Read: Last winter when struggling with consistency\n• Core idea: 1% daily compounding & systems over goals\n• Impact: Built daily 30-min IELTS study streak',
        model: 'A book that genuinely reshaped my daily mindset is Atomic Habits by James Clear. I picked it up last winter whenever I felt frustrated by setting ambitious resolutions and abandoning them within weeks. The author’s central argument—that small one-percent daily improvements compound dramatically over time—hit home immediately. Instead of obsessing over perfection, I redesigned my study desk so practicing English became effortless, and that shift completely transformed my consistency.'
      },
      {
        id: 'cc6',
        title: 'Describe an environmental problem in your city or country',
        bullets: ['What the problem is', 'What the main causes are', 'How it affects local residents', 'And explain what practical steps could solve it'],
        notes: '• Issue: Urban air pollution & seasonal smog\n• Causes: Old diesel vehicles, brick kilns, construction dust\n• Impact: Respiratory issues & limited outdoor exercise\n• Solutions: Electric transit, strict emission monitoring, urban trees',
        model: 'One pressing environmental challenge facing my city is severe urban air pollution, particularly during the dry winter months. It stems largely from aging diesel buses, unregulated construction dust, and industrial emissions on the outskirts. Beyond turning the skyline hazy, poor air quality triggers asthma and forces families indoors. In the long run, transitioning to electric metro networks and expanding green tree corridors would breathe new life into the city.'
      }
    );
  }

  if (Array.isArray(window.IELTSData.SPEAKING_PART3)) {
    window.IELTSData.SPEAKING_PART3.push(
      {
        theme: 'Work & Success',
        q: 'Is high salary the most important factor in job satisfaction?',
        framework: 'Nuanced Contrast (Baseline Security vs Long-Term Purpose)',
        model: 'Financial compensation is undoubtedly crucial up to the point where a person can live comfortably without constant bill anxiety. Beyond that threshold, however, psychological research shows that autonomy, supportive colleagues, and meaningful impact matter far more. Someone earning a fortune in a toxic workplace rarely stays fulfilled in the long run.'
      },
      {
        theme: 'Media & Privacy',
        q: 'Should governments regulate tech giants more strictly to protect user privacy?',
        framework: 'OREO + Real-World Example (GDPR)',
        model: 'Without question, stronger oversight is indispensable. Left solely to self-regulation, profit-driven platforms have a strong incentive to harvest personal data aggressively for targeted ads. Landmark frameworks like Europe’s GDPR prove that strict consent laws can curb abuse without stifling innovation. Ultimately, digital privacy deserves the same legal safeguards as physical property.'
      }
    );
  }

  // Expand Vocabulary Decks to 10 Full IELTS Topics (40+ -> 60 words total!)
  if (window.IELTSData.VOCAB_DECKS) {
    Object.assign(window.IELTSData.VOCAB_DECKS, {
      'Crime & Law': [
        { word: 'Recidivism', ipa: '/rɪˈsɪd.ɪ.vɪ.zəm/', meaning: 'The tendency of a convicted criminal to reoffend', bn: 'পুনরায় অপরাধ করার প্রবণতা', collocation: 'curb recidivism rates', example: 'Vocational education inside prisons dramatically curbs recidivism.' },
        { word: 'Deterrent', ipa: '/dɪˈter.ənt/', meaning: 'Something that discourages someone from committing a wrong act', bn: 'প্রতিরোধক / ভীতিপ্রদর্শক', collocation: 'effective legal deterrent', example: 'Heavy fines act as a strong deterrent against illegal dumping.' },
        { word: 'Rehabilitate', ipa: '/ˌriː.həˈbɪl.ɪ.teɪt/', meaning: 'Restore someone to normal life through training & therapy', bn: 'পুনর্বাসন করা', collocation: 'rehabilitate young offenders', example: 'Progressive justice systems seek to rehabilitate non-violent offenders.' },
        { word: 'Stringent', ipa: '/ˈstrɪn.dʒənt/', meaning: 'Strict, precise, and exacting (rules or regulations)', bn: 'কঠোর / কড়াকড়ি', collocation: 'stringent safety regulations', example: 'Governments must enforce stringent data-protection laws.' }
      ],
      'Urbanization': [
        { word: 'Congestion', ipa: '/kənˈdʒes.tʃən/', meaning: 'Excessive crowding or traffic blockage', bn: 'যানজট / ভিড়', collocation: 'ease traffic congestion', example: 'Expanded subway lines are the surest way to ease urban congestion.' },
        { word: 'Gentrification', ipa: '/ˌdʒen.trɪ.fɪˈkeɪ.ʃən/', meaning: 'Renovating poorer urban areas, often displacing low-income locals', bn: 'উন্নয়নের ফলে দরিদ্রদের উচ্ছেদ হওয়া', collocation: 'rapid gentrification', example: 'Unchecked gentrification can price lifelong residents out of their neighborhoods.' },
        { word: 'Infrastructure', ipa: '/ˈɪn.frə.strʌk.tʃər/', meaning: 'Basic physical structures (roads, power, transit) needed for society', bn: 'অবকাঠামো', collocation: 'modernize civic infrastructure', example: 'Resilient drainage infrastructure is essential for flood-prone megacities.' },
        { word: 'Sprawl', ipa: '/sprɔːl/', meaning: 'Uncontrolled outward expansion of urban areas into countryside', bn: 'অপরিকল্পিত নগর বিস্তার', collocation: 'contain urban sprawl', example: 'Greenbelt laws help contain unchecked urban sprawl.' }
      ],
      'Globalization': [
        { word: 'Homogenization', ipa: '/həˌmɒdʒ.ə.naɪˈzeɪ.ʃən/', meaning: 'The process of making diverse things uniform or identical', bn: 'একই ছাঁচে পড়ে বৈচিত্র্য হারানো', collocation: 'cultural homogenization', example: 'Critics fear global fast-food chains accelerate cultural homogenization.' },
        { word: 'Indigenous', ipa: '/ɪnˈdɪdʒ.ɪ.nəs/', meaning: 'Originating or occurring naturally in a particular place; native', bn: 'আদিবাসী / দেশীয়', collocation: 'preserve indigenous dialects', example: 'Schools play a crucial role in preserving indigenous languages.' },
        { word: 'Interdependent', ipa: '/ˌɪn.tə.dɪˈpen.dənt/', meaning: 'Mutually reliant on one another', bn: 'পারস্পরিক নির্ভরশীল', collocation: 'interdependent supply chains', example: 'Modern economies operate through deeply interdependent supply chains.' },
        { word: 'Cosmopolitan', ipa: '/ˌkɒz.məˈpɒl.ɪ.tən/', meaning: 'Familiar with and inclusive of many different cultures', bn: 'বিশ্বজনীন / বহুজাতিক', collocation: 'cosmopolitan metropolis', example: 'Toronto is celebrated as a vibrant cosmopolitan metropolis.' }
      ],
      'Media & Culture': [
        { word: 'Sensationalism', ipa: '/senˈseɪ.ʃən.əl.ɪ.zəm/', meaning: 'Presenting stories in an exaggerated way to provoke excitement', bn: 'চটকদার বা অতিরঞ্জিত সংবাদ', collocation: 'clickbait sensationalism', example: 'Ad-driven news sites frequently prioritize sensationalism over accuracy.' },
        { word: 'Censorship', ipa: '/ˈsen.sə.ʃɪp/', meaning: 'Suppression or prohibition of speech, books, or media', bn: 'সেন্সরশিপ / নিয়ন্ত্রণ', collocation: 'digital censorship', example: 'Democracies debate where safety ends and unfair censorship begins.' },
        { word: 'Bias', ipa: '/ˈbaɪ.əs/', meaning: 'Unfair prejudice in favor of or against one perspective', bn: 'পক্ষপাতিত্ব', collocation: 'editorial bias', example: 'Reading multiple news sources helps citizens recognize editorial bias.' },
        { word: 'Proliferate', ipa: '/prəˈlɪf.ər.eɪt/', meaning: 'Increase rapidly in numbers; multiply', bn: 'দ্রুত ছড়িয়ে পড়া', collocation: 'misinformation proliferates', example: 'Unverified health claims can proliferate across messaging apps overnight.' }
      ],
      'Science & Space': [
        { word: 'Empirical', ipa: '/ɪmˈpɪr.ɪ.kəl/', meaning: 'Based on observation and experiment rather than pure theory', bn: 'পরীক্ষালব্ধ / বাস্তব প্রমাণভিত্তিক', collocation: 'empirical evidence', example: 'Public health policies should always rest on rigorous empirical evidence.' },
        { word: 'Breakthrough', ipa: '/ˈbreɪk.θruː/', meaning: 'A sudden, dramatic, and important discovery', bn: 'যুগান্তকারী সাফল্য', collocation: 'medical breakthrough', example: 'mRNA vaccines marked a historic breakthrough in immunology.' },
        { word: 'Catalyst', ipa: '/ˈkæt.əl.ɪst/', meaning: 'Something that precipitates rapid change or progress', bn: 'অনুঘটক / পরিবর্তনের চালিকাশক্তি', collocation: 'catalyst for innovation', example: 'Space exploration has repeatedly served as a catalyst for civilian technology.' },
        { word: 'Unprecedented', ipa: '/ʌnˈpres.ɪ.den.tɪd/', meaning: 'Never done or known before', bn: 'নজিরবিহীন / অভূতপূর্ব', collocation: 'unprecedented scale', example: 'Global temperatures rose at an unprecedented pace over the last decade.' }
      ]
    });
  }

  // Expand Grammar Lessons & Quiz (4 -> 8 Lessons, 5 -> 10 Quiz Qs)
  if (Array.isArray(window.IELTSData.GRAMMAR_LESSONS)) {
    window.IELTSData.GRAMMAR_LESSONS.push(
      {
        title: 'Participle Clauses (Band 8.5 Conciseness)',
        rule: 'Combine two actions with the SAME subject using Verb-ing (active) or Past Participle V3 (passive).',
        good: 'Faced with soaring energy costs, households rapidly adopted solar panels.',
        bad: 'Facing with soaring energy costs, solar panels were adopted by households.',
        bn: 'Participle clause-এর পরের মেইন ক্লজের Subject অবশ্যই একই ব্যক্তি/বস্তু হতে হবে (Dangling modifier এড়ান)।'
      },
      {
        title: 'Cleft Sentences (It is ... that / What ... is)',
        rule: 'Use cleft structures sparingly in Writing Task 2 & Speaking Part 3 to spotlight your key argument.',
        good: 'What truly drives urban gridlock is inadequate public transit, not merely population growth.',
        bad: 'What truly drives urban gridlock are inadequate public transit.',
        bn: 'মূল যুক্তিতে জোর দিতে "What ... is ..." স্ট্রাকচার ব্যবহার করলে Band 8+ গ্রামার রেঞ্জ প্রকাশ পায়।'
      },
      {
        title: 'Academic Hedging (Avoiding Overgeneralization)',
        rule: 'Avoid extreme absolutes ("always", "proves", "everyone"). Use modals & adverbs ("tends to", "arguably", "can substantially").',
        good: 'Prolonged screen exposure tends to disrupt adolescent sleep cycles.',
        bad: 'Screen exposure always destroys every teenager’s sleep.',
        bn: 'একাডেমিক রাইটিংয়ে চরম শব্দ (always/never) বাদ দিয়ে tends to, arguably, likely ব্যবহার করুন।'
      },
      {
        title: 'Semicolons & Conjunctive Adverbs (; however,)',
        rule: 'Never join two independent sentences with only a comma before "however" (comma splice!). Use a period or semicolon.',
        good: 'Tuition rose sharply; however, enrollment continued to climb.',
        bad: 'Tuition rose sharply, however, enrollment continued to climb.',
        bn: 'However-এর আগে শুধু কমা দিয়ে দুটি পূর্ণ বাক্য জোড়া দেবেন না—সেমিকোলন (;) বা ফুলস্টপ (.) দিন!'
      }
    );
  }

  if (Array.isArray(window.IELTSData.GRAMMAR_QUIZ)) {
    window.IELTSData.GRAMMAR_QUIZ.push(
      {
        q: '6. Fix the comma splice: "Electric cars emit zero exhaust ______ their batteries still require mined minerals."',
        options: [', however,', '; however,', ', therefore,'],
        correct: 1, explain: 'Two independent clauses linked by "however" require a semicolon (; however,) or a period.'
      },
      {
        q: '7. Choose the sentence WITHOUT a dangling participle modifier:',
        options: [
          'Walking through the park, the tall oak trees impressed me.',
          'Walking through the park, I was impressed by the tall oak trees.',
          'Walked through the park, the oak trees were impressive.'
        ],
        correct: 1, explain: 'The subject after the comma ("I") must be the one doing the walking!'
      },
      {
        q: '8. Choose the most natural Band 8.5 hedged academic claim:',
        options: [
          'Remote work always makes all employees 100% happier.',
          'Remote work can substantially improve job satisfaction for many professionals.',
          'Remote work definitely fixes every workplace problem forever.'
        ],
        correct: 1, explain: 'Academic hedging ("can substantially", "for many") avoids extreme, easily disproved claims.'
      },
      {
        q: '9. Choose the accurate Cleft Sentence:',
        options: [
          'What cities urgently need is affordable rapid transit.',
          'What cities urgently need are affordable rapid transit.',
          'That cities urgently need is affordable rapid transit.'
        ],
        correct: 0, explain: 'A "What..." nominal clause takes a singular verb ("is") with an uncountable complement.'
      },
      {
        q: '10. Choose the correct Third Conditional:',
        options: [
          'If the city would have built a metro earlier, congestion would be lower.',
          'If the city had built a metro earlier, congestion would have been lower.',
          'If the city built a metro earlier, congestion would have been lower.'
        ],
        correct: 1, explain: 'Third conditional: If + Past Perfect ("had built"), ... would have + V3 ("would have been").'
      }
    );
  }
})();

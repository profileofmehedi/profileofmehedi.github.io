/* =========================================================
   IELTS Mastery Quest — Complete Practice Datasets
   Listening (Parts 1-4 + Campus Map), Reading (3 Passages),
   Writing (Interactive Charts + Letters + 5 Essay Types),
   Speaking (Parts 1-3), Vocabulary (64 Cards), Grammar & Mock
   ========================================================= */
window.IELTSData = window.IELTSData || {};

/* ---------------- 1. LISTENING LAB DATA ---------------- */
window.IELTSData.LISTENING_PARTS = [
  {
    id: 'part1',
    partLabel: 'Part 1 • Everyday Dialogue',
    title: 'Student Accommodation Booking',
    subtitle: 'Form & Note Completion — Watch out for self-corrections & spelling!',
    bn: 'পার্ট ১: দৈনন্দিন কথোপকথন। তারিখ, টাকা, নাম ও স্পিকারের মত পরিবর্তনের দিকে খেয়াল রাখুন।',
    type: 'form',
    audioLines: [
      { speaker: 'Receptionist', voiceHint: 'female', text: 'Good morning, Greenfield Student Residences. How can I help you today?' },
      { speaker: 'Student', voiceHint: 'male', text: 'Hi! I am an incoming postgraduate student and I would like to reserve a studio room for the autumn term.' },
      { speaker: 'Receptionist', voiceHint: 'female', text: 'Certainly! Let me open a booking form. Could I take your surname first, please?' },
      { speaker: 'Student', voiceHint: 'male', text: 'Sure, it is Chowdhury. That is spelled C-H-O-W-D-H-U-R-Y.' },
      { speaker: 'Receptionist', voiceHint: 'female', text: 'Got it. And when would you like to move in? Most students arrive on September 12th.' },
      { speaker: 'Student', voiceHint: 'male', text: 'I originally planned for the 12th, oh wait—my flight lands late, so let us make it September 15th instead.' },
      { speaker: 'Receptionist', voiceHint: 'female', text: 'No problem, September 15th noted. Now, we have two studio tiers. The standard studio is 185 pounds per week, and the balcony studio is 215 pounds.' },
      { speaker: 'Student', voiceHint: 'male', text: 'The balcony sounds lovely, but I am on a tight budget, so I will take the standard studio at 185 pounds.' },
      { speaker: 'Receptionist', voiceHint: 'female', text: 'Great choice. That includes heating, high-speed internet, and free access to the bicycle shed. Would you like to add the meal plan or gym membership?' },
      { speaker: 'Student', voiceHint: 'male', text: 'I love cooking my own meals, so skip the meal plan, but definitely add the gym membership please.' },
      { speaker: 'Receptionist', voiceHint: 'female', text: 'Wonderful. One last thing: what is your preferred contact email or phone? Actually, just give me your reference code from the university.' },
      { speaker: 'Student', voiceHint: 'male', text: 'Yes, it is U-K-4-9-2-B.' }
    ],
    questions: [
      { id: 'l1_1', prompt: '1. Applicant Surname (ONE WORD):', answer: ['chowdhury'], clue: 'C-H-O-W-D-H-U-R-Y', explain: 'Spelled out clearly in the audio: Chowdhury.' },
      { id: 'l1_2', prompt: '2. Confirmed Move-in Date (e.g. September 15 / 15th September):', answer: ['september 15', 'september 15th', '15 september', '15th september', '15'], clue: 'September 15th instead', explain: 'Distractor trap! September 12th was his original plan, but he changed it to September 15th.' },
      { id: 'l1_3', prompt: '3. Weekly Rent Selected (NUMBER ONLY in £):', answer: ['185', '£185'], clue: '185 pounds', explain: 'He rejected the £215 balcony studio due to budget and chose £185.' },
      { id: 'l1_4', prompt: '4. Extra Facility Added (ONE WORD):', answer: ['gym', 'gym membership'], clue: 'add the gym membership', explain: 'He skipped the meal plan and chose the gym membership.' },
      { id: 'l1_5', prompt: '5. University Reference Code:', answer: ['uk492b', 'uk-492-b'], clue: 'U-K-4-9-2-B', explain: 'Alphanumeric code read letter-by-letter: UK492B.' }
    ]
  },
  {
    id: 'part2',
    partLabel: 'Part 2 • Interactive Campus Map',
    title: 'Westbridge Park & Campus Tour',
    subtitle: 'Interactive Image Map Labelling — Listen to the tour guide & click pins A–F on the illustrated map!',
    bn: 'পার্ট ২: অডিও শুনে নিচের ইন্টারেক্টিভ ম্যাপের A–F পিনে ক্লিক করে সঠিক জায়গাগুলো চিহ্নিত করুন।',
    type: 'map',
    mapImage: 'assets/listening-campus-map.jpg',
    audioLines: [
      { speaker: 'Tour Guide', voiceHint: 'female', text: 'Welcome everyone to Westbridge University Park! Right now we are standing at the Main Entrance Gate at the bottom center of your map, facing north.' },
      { speaker: 'Tour Guide', voiceHint: 'female', text: 'Walk straight north along the wide stone path and you will reach the heart of campus—a circular courtyard with water jets. That central landmark is the Heritage Fountain Plaza.' },
      { speaker: 'Tour Guide', voiceHint: 'female', text: 'From the central fountain, if you take the diagonal footpath heading north-west, you will arrive at an octagonal building with a grand glass dome. That is our Innovation Library.' },
      { speaker: 'Tour Guide', voiceHint: 'female', text: 'Now look directly across to the north-east corner of the park. Next to the large rectangular hall, you can spot the outdoor lanes—yes, that whole zone is the Aquatic & Sports Complex.' },
      { speaker: 'Tour Guide', voiceHint: 'female', text: 'Heading down to the far south-west side, tucked among the trees, there is a sprawling transparent glass conservatory. That is the Botanical Greenhouse, home to tropical orchids.' },
      { speaker: 'Tour Guide', voiceHint: 'female', text: 'On the eastern side, curving around a stone stage with stepped outdoor seating, we host summer debates and concerts at the Open-Air Amphitheatre.' },
      { speaker: 'Tour Guide', voiceHint: 'female', text: 'Finally, when you need coffee, head south-east beside the blue pond with a wooden jetty. The cozy red-roofed building with outdoor umbrellas is the Lakeside Bistro.' }
    ],
    mapPins: [
      { code: 'A', x: 26, y: 21, correctLandmark: 'Innovation Library', hint: 'North-West octagonal glass-domed building' },
      { code: 'B', x: 74, y: 19, correctLandmark: 'Aquatic & Sports Complex', hint: 'North-East swimming pool & sports hall' },
      { code: 'C', x: 13, y: 65, correctLandmark: 'Botanical Greenhouse', hint: 'South-West glass conservatory' },
      { code: 'D', x: 50, y: 50, correctLandmark: 'Heritage Fountain Plaza', hint: 'Center circular fountain plaza' },
      { code: 'E', x: 79, y: 49, correctLandmark: 'Open-Air Amphitheatre', hint: 'East stepped semi-circular seating' },
      { code: 'F', x: 69, y: 73, correctLandmark: 'Lakeside Bistro', hint: 'South-East red-roofed cafe by the pond' }
    ],
    landmarks: [
      'Innovation Library',
      'Aquatic & Sports Complex',
      'Botanical Greenhouse',
      'Heritage Fountain Plaza',
      'Open-Air Amphitheatre',
      'Lakeside Bistro'
    ]
  },
  {
    id: 'part3',
    partLabel: 'Part 3 • Academic Discussion',
    title: 'Urban Vertical Farming Research Project',
    subtitle: 'Multiple Choice — Follow agreement & disagreement between two students and a tutor.',
    bn: 'পার্ট ৩: ইউনিভার্সিটি প্রোজেক্ট নিয়ে একাধিক ব্যক্তির আলোচনা। কে কোন মতের সাথে একমত তা বুঝুন।',
    type: 'mcq',
    audioLines: [
      { speaker: 'Tutor', voiceHint: 'male', text: 'So Liam and Priya, how is your dissertation proposal on urban vertical farming progressing?' },
      { speaker: 'Priya', voiceHint: 'female', text: 'Well, we initially wanted to compare five Asian megacities, but the datasets were inconsistent. So we narrowed it down to Singapore and Tokyo.' },
      { speaker: 'Liam', voiceHint: 'male', text: 'Right, and what really surprised me was the water efficiency—hydroponic towers use up to 95 percent less water than traditional farms. I thought energy cost would be minimal too, but LED lighting actually makes electricity the biggest expense.' },
      { speaker: 'Tutor', voiceHint: 'male', text: 'Good catch, Liam. That nuance will strengthen your literature review. What methodology have you settled on?' },
      { speaker: 'Priya', voiceHint: 'female', text: 'Liam suggested surveying supermarket shoppers, whereas I felt interviews with farm engineers would yield richer technical data. In the end, we agreed to combine engineer interviews with official municipal yield reports.' },
      { speaker: 'Tutor', voiceHint: 'male', text: 'Excellent. Just remember to submit your ethics approval form before Friday, otherwise your interviews will be delayed.' }
    ],
    questions: [
      {
        id: 'l3_1',
        prompt: '1. Why did the students narrow their study to Singapore and Tokyo?',
        options: ['They only had funding for two cities', 'Data from the other cities was inconsistent', 'Their tutor disliked the original topic'],
        correct: 1,
        explain: 'Priya explicitly says "the datasets were inconsistent" across five megacities.'
      },
      {
        id: 'l3_2',
        prompt: '2. What turned out to be the largest operating cost for vertical farms?',
        options: ['Water irrigation systems', 'Land rental fees', 'Electricity for LED lighting'],
        correct: 2,
        explain: 'Liam mentions LED lighting makes electricity the biggest expense.'
      },
      {
        id: 'l3_3',
        prompt: '3. Which research methods did Liam and Priya finally agree to use?',
        options: ['Supermarket shopper surveys only', 'Engineer interviews and municipal yield reports', 'Laboratory soil testing'],
        correct: 1,
        explain: 'They dropped shopper surveys and agreed on engineer interviews + municipal yield reports.'
      },
      {
        id: 'l3_4',
        prompt: '4. What must they submit before Friday?',
        options: ['The complete literature review', 'An ethics approval form', 'A travel budget sheet'],
        correct: 1,
        explain: 'The tutor warns them to submit the ethics approval form before Friday.'
      }
    ]
  },
  {
    id: 'part4',
    partLabel: 'Part 4 • Academic Lecture',
    title: 'Marine Bioluminescence in the Deep Ocean',
    subtitle: 'Lecture Note Completion (ONE WORD ONLY) — Follow academic signposting cues.',
    bn: 'পার্ট ৪: একাডেমিক লেকচার। প্রতি শূন্যস্থানে মাত্র ১টি শব্দ বসিয়ে নোট সম্পূর্ণ করুন।',
    type: 'form',
    audioLines: [
      { speaker: 'Professor', voiceHint: 'male', text: 'Today we examine one of nature’s most astonishing phenomena: marine bioluminescence, the production of light by living ocean organisms.' },
      { speaker: 'Professor', voiceHint: 'male', text: 'Below 200 meters, sunlight fades almost completely. Remarkably, researchers estimate that over 75 percent of deep-sea creatures can generate their own glow.' },
      { speaker: 'Professor', voiceHint: 'male', text: 'Chemically, this glow occurs when a light-emitting molecule called luciferin reacts with oxygen. Because almost no heat is released, scientists describe it as cold light.' },
      { speaker: 'Professor', voiceHint: 'male', text: 'Turning now to survival functions. First, many squid use flashes of light for camouflage, matching the faint light from above so predators below cannot see their shadow.' },
      { speaker: 'Professor', voiceHint: 'male', text: 'Second, the deep-sea anglerfish uses a glowing lure dangling in front of its mouth to attract unsuspecting prey in pitch darkness.' },
      { speaker: 'Professor', voiceHint: 'male', text: 'Finally, bioluminescence has inspired modern medicine. Biologists now attach glowing proteins to cells to track how tumors grow or respond to treatment.' }
    ],
    questions: [
      { id: 'l4_1', prompt: '1. Over 75% of deep-sea creatures emit light below ____ meters (NUMBER):', answer: ['200'], clue: 'Below 200 meters', explain: 'Sunlight fades below 200 meters.' },
      { id: 'l4_2', prompt: '2. Luciferin reacts with ____ to produce light (ONE WORD):', answer: ['oxygen'], clue: 'reacts with oxygen', explain: 'Chemically, luciferin reacts with oxygen.' },
      { id: 'l4_3', prompt: '3. Scientists call it "____ light" because almost no heat is produced (ONE WORD):', answer: ['cold'], clue: 'cold light', explain: 'Described as cold light due to minimal heat emission.' },
      { id: 'l4_4', prompt: '4. Many squid use light flashes for ____ against predators (ONE WORD):', answer: ['camouflage'], clue: 'flashes of light for camouflage', explain: 'Used as camouflage to hide their silhouette.' },
      { id: 'l4_5', prompt: '5. Glowing proteins help medical researchers monitor ____ growth (ONE WORD):', answer: ['tumor', 'tumors', 'tumour', 'tumours'], clue: 'track how tumors grow', explain: 'Used in medicine to track tumor growth.' }
    ]
  }
];

/* ---------------- 2. READING ARENA DATA ---------------- */
window.IELTSData.READING_PASSAGES = [
  {
    id: 'r_urban',
    track: 'academic',
    badge: 'Academic • Passage 1',
    title: 'The Architecture of Urban Microclimates',
    minutes: 15,
    paragraphs: [
      { id: 'A', text: 'As global urbanization accelerates, metropolitan centers frequently record temperatures three to five degrees Celsius warmer than surrounding rural landscapes. Known as the Urban Heat Island (UHI) effect, this localized warming is driven primarily by heat-absorbing asphalt roads, dense concrete facades, and waste heat emitted by air-conditioning units and combustion vehicles.' },
      { id: 'B', text: 'Historically, municipal planners viewed rising city temperatures as an unavoidable byproduct of economic growth, relying almost exclusively on mechanical cooling inside buildings. However, this reactive approach creates a self-reinforcing cycle: higher indoor cooling demand pushes more exhaust heat onto streets, intensifying outdoor thermal stress and straining electrical grids during summer peaks.' },
      { id: 'C', text: 'Contemporary bioclimatic architects are reversing this paradigm by drawing inspiration from vernacular desert architecture. In Abu Dhabi’s Masdar City, narrow shaded pedestrian alleys channel cool prevailing breezes while preventing direct solar radiation from striking walls at midday. Wind towers—modern reinterpretations of ancient Persian badgirs—capture cooler air aloft and funnel it downward to public courtyards without consuming electricity.' },
      { id: 'D', text: 'Material science plays an equally pivotal role. High-albedo "cool pavements" coated with reflective titanium dioxide pigments bounce up to 40 percent more solar energy back into the atmosphere than conventional dark tarmac. Meanwhile, Singapore has mandated extensive vertical greenery through its Landscape Replacement Areas policy, requiring developers to replace any ground-level foliage lost during construction with sky terraces and living facades.' },
      { id: 'E', text: 'Critics caution that retrofitting historic districts with reflective coatings or green roofs entails substantial upfront capital. Yet longitudinal cost-benefit studies conducted in Stuttgart and Melbourne demonstrate that every dollar invested in urban cooling infrastructure yields between three and six dollars in avoided healthcare expenses, reduced energy bills, and higher outdoor retail productivity within a decade.' }
    ],
    questions: [
      {
        id: 'rq1', type: 'tfng',
        prompt: '1. Urban centers can be up to five degrees Celsius hotter than nearby countryside areas.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 0, evidencePara: 'A',
        explain: 'Paragraph A states cities record temperatures "three to five degrees Celsius warmer than surrounding rural landscapes."'
      },
      {
        id: 'rq2', type: 'tfng',
        prompt: '2. Using more indoor air-conditioning helps lower outdoor street temperatures.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'B',
        explain: 'FALSE — Paragraph B explains that indoor cooling pushes MORE exhaust heat onto streets, intensifying outdoor heat.'
      },
      {
        id: 'rq3', type: 'tfng',
        prompt: '3. Masdar City’s wind towers are cheaper to manufacture than conventional air conditioners.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 2, evidencePara: 'C',
        explain: 'NOT GIVEN — Paragraph C notes they operate without electricity, but never compares their manufacturing cost.'
      },
      {
        id: 'rq4', type: 'mcq',
        prompt: '4. What does Singapore’s Landscape Replacement Areas policy require developers to do?',
        options: [
          'Paint all commercial rooftops white',
          'Ban private cars in newly built residential zones',
          'Compensate for lost ground greenery using vertical gardens and sky terraces',
          'Build traditional Persian wind towers on skyscrapers'
        ],
        correct: 2, evidencePara: 'D',
        explain: 'Paragraph D states developers must replace ground-level foliage with sky terraces and living facades.'
      },
      {
        id: 'rq5', type: 'fill',
        prompt: '5. Summary Completion (ONE WORD from Paragraph D): Cool pavements use reflective ______ dioxide pigments.',
        answer: ['titanium'], evidencePara: 'D',
        explain: 'Paragraph D: "coated with reflective titanium dioxide pigments."'
      },
      {
        id: 'rq6', type: 'mcq',
        prompt: '6. Choose the best Heading for Paragraph E:',
        options: [
          'Why ancient desert architecture failed in Europe',
          'Upfront costs versus long-term economic returns',
          'The chemical composition of dark asphalt',
          'Mandatory building codes in Abu Dhabi'
        ],
        correct: 1, evidencePara: 'E',
        explain: 'Paragraph E weighs substantial upfront capital against 3x–6x long-term economic returns.'
      }
    ]
  },
  {
    id: 'r_habit',
    track: 'academic',
    badge: 'Academic • Passage 2',
    title: 'Neuroplasticity and the Architecture of Habits',
    minutes: 15,
    paragraphs: [
      { id: 'A', text: 'For much of the twentieth century, neuroscientists assumed that the adult human brain was essentially hardwired after adolescence. Groundbreaking neuroimaging studies over the past three decades have overturned this dogma, revealing that neural pathways continually reorganize in response to repeated thoughts, behaviors, and sensory environments—a capacity termed neuroplasticity.' },
      { id: 'B', text: 'At the center of habit formation lies the basal ganglia, a deep brain structure responsible for chunking complex sequences of actions into automatic routines. When you first learn to drive, your prefrontal cortex works intensely to monitor mirrors, pedals, and traffic. After months of repetition, control shifts to the basal ganglia, freeing conscious attention while executing the same task with minimal metabolic energy.' },
      { id: 'C', text: 'Behavioral psychologists describe every habit as a three-step neurological loop: a cue that triggers the brain, a routine executed in response, and a reward that signals whether the loop is worth encoding. Crucially, research by Ann Graybiel at MIT indicates that once a habit loop is deeply etched into memory, it is rarely erased completely; instead, old circuits lie dormant and can reactivate if original environmental cues return.' },
      { id: 'D', text: 'Consequently, attempts to break undesirable habits solely through willpower frequently falter under stress or fatigue. A far more durable intervention is "habit substitution"—retaining the familiar cue and satisfying the underlying craving with a healthier routine. Equally effective is altering physical friction: making positive behaviors effortless to initiate while adding minor obstacles to distracting ones.' }
    ],
    questions: [
      {
        id: 'rh1', type: 'tfng',
        prompt: '1. In the twentieth century, scientists widely believed the adult brain remained fixed.',
        options: ['YES', 'NO', 'NOT GIVEN'], correct: 0, evidencePara: 'A',
        explain: 'YES — Paragraph A states neuroscientists assumed the adult brain was "essentially hardwired after adolescence."'
      },
      {
        id: 'rh2', type: 'tfng',
        prompt: '2. Habit loops are permanently deleted from the brain once you stop performing them for a month.',
        options: ['YES', 'NO', 'NOT GIVEN'], correct: 1, evidencePara: 'C',
        explain: 'NO — Paragraph C explains old circuits are rarely erased completely; they lie dormant.'
      },
      {
        id: 'rh3', type: 'mcq',
        prompt: '3. Why does the brain transfer repeated actions to the basal ganglia?',
        options: [
          'To increase emotional attachment to routines',
          'To conserve energy and free up conscious attention',
          'To prevent the prefrontal cortex from aging',
          'To permanently erase childhood memories'
        ],
        correct: 1, evidencePara: 'B',
        explain: 'Paragraph B notes it frees conscious attention while using minimal metabolic energy.'
      },
      {
        id: 'rh4', type: 'fill',
        prompt: '4. Complete the sentence (ONE WORD from Paragraph D): Relying purely on ______ often fails during stress.',
        answer: ['willpower'], evidencePara: 'D',
        explain: 'Paragraph D: "solely through willpower frequently falter under stress or fatigue."'
      },
      {
        id: 'rh5', type: 'mcq',
        prompt: '5. According to Paragraph D, what is "habit substitution"?',
        options: [
          'Eliminating all rewards from daily life',
          'Keeping the same cue and reward while replacing the routine',
          'Avoiding any change to your physical workspace',
          'Practicing meditation for two hours daily'
        ],
        correct: 1, evidencePara: 'D',
        explain: 'Paragraph D defines habit substitution as retaining the cue and reward while swapping in a healthier routine.'
      }
    ]
  },
  {
    id: 'r_gt',
    track: 'general',
    badge: 'General Training • Section 2',
    title: 'Northstar Tech: Hybrid Workplace Policy',
    minutes: 12,
    paragraphs: [
      { id: 'A', text: 'Effective April 1st, Northstar Tech operates a structured Hybrid Workplace Model designed to balance focused remote work with in-person collaboration. Full-time staff in Engineering, Design, and Operations are expected to attend their assigned regional hub two days per week—specifically Tuesdays and Thursdays—unless granted a formal exemption.' },
      { id: 'B', text: 'Employees who have completed their six-month probationary period may apply for up to four weeks of "Work From Anywhere" per calendar year, provided their working hours overlap with core team hours (10:00 AM to 2:00 PM GMT). Requests must be logged in the HR Portal at least 14 days prior to departure.' },
      { id: 'C', text: 'To ensure ergonomic safety at home, every permanent employee receives a one-time £450 Home Office Stipend upon joining, plus a monthly £40 broadband allowance. Equipment purchased with the stipend remains company property during the first 12 months of employment, after which ownership transfers automatically to the employee.' }
    ],
    questions: [
      {
        id: 'rgt1', type: 'tfng',
        prompt: '1. Newly hired employees on probation can immediately apply for Work From Anywhere weeks.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'B',
        explain: 'FALSE — Staff must complete their six-month probationary period first.'
      },
      {
        id: 'rgt2', type: 'fill',
        prompt: '2. How many days in advance must Work From Anywhere requests be submitted? (NUMBER):',
        answer: ['14'], evidencePara: 'B',
        explain: 'Paragraph B states "at least 14 days prior to departure."'
      },
      {
        id: 'rgt3', type: 'mcq',
        prompt: '3. When does home office equipment bought with the £450 stipend belong to the employee?',
        options: ['Immediately after purchase', 'After 6 months', 'After 12 months of employment', 'Never—it must always be returned'],
        correct: 2, evidencePara: 'C',
        explain: 'Paragraph C: "after 12 months of employment, ownership transfers automatically to the employee."'
      },
      {
        id: 'rgt4', type: 'fill',
        prompt: '4. What is the monthly broadband allowance in pounds? (NUMBER):',
        answer: ['40', '£40'], evidencePara: 'C',
        explain: 'Paragraph C states "a monthly £40 broadband allowance."'
      }
    ]
  }
];

/* ---------------- 3. WRITING STUDIO DATA ---------------- */
window.IELTSData.WRITING_TASK1_CHARTS = [
  {
    id: 'line',
    label: 'Line Graph (Trends)',
    title: 'Renewable Energy Share of Total Electricity Generation (2000–2025)',
    prompt: 'The line graph compares the percentage of electricity generated from renewable sources in three countries—Denmark, Germany, and Japan—between 2000 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    years: [2000, 2005, 2010, 2015, 2020, 2025],
    series: [
      { name: 'Denmark', color: '#06b6d4', values: [16, 28, 36, 56, 74, 84] },
      { name: 'Germany', color: '#10b981', values: [7, 11, 18, 30, 45, 58] },
      { name: 'Japan',   color: '#f59e0b', values: [9, 10, 11, 15, 21, 29] }
    ],
    modelAnnotated: `
      <p>The line graph illustrates the proportion of electricity produced from renewable energy across Denmark, Germany, and Japan over a 25-year period from 2000 to 2025.</p>
      <p><span class="anatomy-tag-overview">Overall, all three nations experienced a sustained upward trajectory in green electricity generation, with Denmark consistently maintaining a commanding lead throughout the quarter-century.</span></p>
      <p>In 2000, Denmark already led the group at <span class="anatomy-tag-data">16%</span>, roughly double Germany’s <span class="anatomy-tag-data">7%</span> and well ahead of Japan’s <span class="anatomy-tag-data">9%</span>. <span class="anatomy-tag-link">Over the subsequent decade</span>, Danish adoption <span class="anatomy-tag-vocab">surged markedly</span> to 36%, before climbing steeply to reach an impressive <span class="anatomy-tag-data">84%</span> by 2025.</p>
      <p><span class="anatomy-tag-link">Similarly</span>, Germany demonstrated <span class="anatomy-tag-vocab">rapid acceleration</span> after 2010, jumping from 18% to <span class="anatomy-tag-data">58%</span> in 2025—more than an eightfold increase from its starting figure. <span class="anatomy-tag-link">By contrast</span>, Japan’s transition remained comparatively modest, hovering near 10% until 2010 and rising gradually to <span class="anatomy-tag-data">29%</span> by the end of the period.</p>
    `
  },
  {
    id: 'bar',
    label: 'Bar Chart (Comparison)',
    title: 'University Graduates by Academic Field & Gender (2024, in Thousands)',
    prompt: 'The bar chart compares the number of male and female university graduates across five disciplines in 2024. Summarise the main features and make relevant comparisons.',
    categories: ['Medicine', 'Computer Sci', 'Engineering', 'Business', 'Arts'],
    male:   [38, 72, 68, 54, 29],
    female: [64, 31, 24, 58, 61],
    modelAnnotated: `
      <p>The bar chart compares male and female graduation totals across five major university disciplines in 2024.</p>
      <p><span class="anatomy-tag-overview">Overall, gender distribution was sharply polarized in STEM and healthcare fields, whereas Business showed near-parity between both groups.</span></p>
      <p>Male graduates <span class="anatomy-tag-vocab">dominated</span> technical fields, with Computer Science peaking at <span class="anatomy-tag-data">72,000</span> men compared to just <span class="anatomy-tag-data">31,000</span> women. <span class="anatomy-tag-link">A similar disparity</span> occurred in Engineering, where male figures (<span class="anatomy-tag-data">68,000</span>) were nearly triple those of females (<span class="anatomy-tag-data">24,000</span>).</p>
      <p><span class="anatomy-tag-link">Conversely</span>, women significantly outnumbered men in Medicine (<span class="anatomy-tag-data">64,000 vs 38,000</span>) and Arts (<span class="anatomy-tag-data">61,000 vs 29,000</span>). Business emerged as the most balanced discipline, recording <span class="anatomy-tag-data">58,000</span> female and <span class="anatomy-tag-data">54,000</span> male graduates.</p>
    `
  },
  {
    id: 'process',
    label: 'Process Diagram',
    title: 'How a Geothermal Power Plant Generates Electricity',
    prompt: 'The diagram illustrates the stages involved in producing electricity using geothermal energy. Summarise the information by reporting the main stages.',
    steps: [
      { n: 1, title: 'Cold Water Injection', desc: 'Cold water stored in a surface tank is pumped 4.5 km underground through an injection well.' },
      { n: 2, title: 'Geothermal Heating Zone', desc: 'Water passes through porous hot volcanic rocks deep underground, absorbing intense heat.' },
      { n: 3, title: 'Production Well Extraction', desc: 'Superheated water is pumped back to the surface via the production well.' },
      { n: 4, title: 'Condenser & Steam Conversion', desc: 'Inside the condenser chamber, pressurized hot water flashes into high-velocity steam.' },
      { n: 5, title: 'Turbine Rotation', desc: 'The expanding steam drives the blades of a mechanical turbine at high speed.' },
      { n: 6, title: 'Generator & Grid Supply', desc: 'The spinning turbine powers an electrical generator, sending electricity to power towers.' }
    ],
    modelAnnotated: `
      <p>The diagram outlines the six-stage industrial process by which geothermal energy from beneath the Earth’s surface is harnessed to generate electricity.</p>
      <p><span class="anatomy-tag-overview">Overall, the system relies on a continuous closed-loop cycle in which cold water is heated underground, converted into steam, and used to drive an electrical generator.</span></p>
      <p><span class="anatomy-tag-link">Initially</span>, cold water is pumped downward approximately <span class="anatomy-tag-data">4.5 kilometers</span> through an injection well into a geothermal zone of hot rocks. <span class="anatomy-tag-link">As it percolates</span> through these heated strata, its temperature rises dramatically before being <span class="anatomy-tag-vocab">extracted</span> back to the surface via a production well.</p>
      <p><span class="anatomy-tag-link">Subsequently</span>, the hot water enters a condenser where it is transformed into pressurized steam. This steam <span class="anatomy-tag-vocab">propels</span> a turbine, which in turn activates a generator to transmit usable electricity into the national power grid.</p>
    `
  }
];

window.IELTSData.WRITING_GT_TONES = [
  {
    tone: 'Formal (To Stranger / Manager / Council)',
    greeting: 'Dear Sir or Madam, / Dear Mr. Henderson,',
    opening: 'I am writing to express my serious concern regarding the recent disruption to local bus services.',
    request: 'I would be grateful if you could investigate this matter promptly and inform me of any planned improvements.',
    closing: 'Yours faithfully, (if name unknown) / Yours sincerely, (if name known)'
  },
  {
    tone: 'Semi-Formal (To Landlord / Colleague / Neighbour)',
    greeting: 'Dear Ms. Carter,',
    opening: 'I am writing to let you know about a small issue with the heating system in Apartment 4B.',
    request: 'Could you possibly arrange for a technician to take a look sometime this week?',
    closing: 'Kind regards, / Best regards,'
  },
  {
    tone: 'Informal (To Close Friend / Family)',
    greeting: 'Hi Maya,',
    opening: 'Hope you’re doing awesome! I’m writing because I’ve got some exciting news about our summer trip.',
    request: 'Let me know which weekend works best for you so I can grab our train tickets!',
    closing: 'Warm wishes, / Catch up soon,'
  }
];

window.IELTSData.WRITING_TASK2_TYPES = [
  {
    id: 'opinion', name: 'Opinion (Agree / Disagree)',
    prompt: 'Some people believe universities should only teach subjects that lead directly to high-paying careers. To what extent do you agree or disagree?',
    structure: ['Intro: Paraphrase + Clear Thesis (Strongly disagree / Partly agree)', 'Body 1 (PEEL): Value of career-focused degrees (practicality, economic ROI)', 'Body 2 (PEEL): Why arts, humanities & pure sciences remain indispensable', 'Conclusion: Restate stance + forward-looking summary'],
    sample: 'While vocational relevance is undoubtedly important in a competitive job market, restricting higher education exclusively to lucrative fields would be shortsighted. Disciplines such as history, philosophy, and pure research cultivate critical thinking, ethical judgment, and creative breakthroughs that underpin long-term societal progress.'
  },
  {
    id: 'discussion', name: 'Discussion (Both Views + Opinion)',
    prompt: 'Some people argue remote work improves productivity, while others claim office collaboration is essential. Discuss both views and give your own opinion.',
    structure: ['Intro: Paraphrase both perspectives + State your position', 'Body 1: View A — Autonomy, zero commute, deep focus at home', 'Body 2: View B — Spontaneous mentorship, team cohesion + Your balanced stance', 'Conclusion: Summarize both views and reinforce hybrid solution'],
    sample: 'Advocates of remote work highlight the elimination of exhausting commutes and fewer office interruptions. Nevertheless, physical workplaces foster spontaneous brainstorming and mentorship that digital calls struggle to replicate. In my view, a flexible hybrid schedule captures the strongest advantages of both arrangements.'
  },
  {
    id: 'adv', name: 'Advantages & Disadvantages',
    prompt: 'Artificial intelligence is rapidly automating routine jobs worldwide. Do the advantages of this trend outweigh the disadvantages?',
    structure: ['Intro: Introduce trend + Clear judgment (outweigh or not)', 'Body 1: Major advantages (efficiency, medical breakthroughs, safety)', 'Body 2: Major disadvantages (job displacement, widening inequality) + Why one side outweighs', 'Conclusion: Reaffirm verdict clearly'],
    sample: 'Although AI-driven automation threatens short-term job displacement in administrative sectors, its transformative benefits—from early cancer diagnostics to eliminating hazardous manual labor—ultimately outweigh the drawbacks, provided governments invest aggressively in lifelong reskilling.'
  },
  {
    id: 'problem', name: 'Problem & Solution',
    prompt: 'Traffic congestion in major cities continues to worsen every year. What are the main causes of this problem, and what measures can governments take to address it?',
    structure: ['Intro: Paraphrase issue + Outline causes & solutions', 'Body 1 (Causes): Rapid urban sprawl + Inadequate public transit', 'Body 2 (Solutions): Congestion pricing + High-frequency electric rail/bus corridors', 'Conclusion: Recap key causes and actionable remedies'],
    sample: 'Severe urban gridlock stems primarily from over-reliance on private vehicles combined with underfunded public transit networks. To reverse this trend, municipal authorities should introduce peak-hour congestion charges and reinvest the revenue into fast, reliable electric metro systems.'
  },
  {
    id: 'double', name: 'Two-Part / Direct Question',
    prompt: 'Nowadays many young adults prefer living alone rather than with family. Why is this happening, and is it a positive or negative development?',
    structure: ['Intro: Paraphrase + Briefly answer BOTH questions', 'Body 1: Answer Q1 (Career mobility, financial independence, personal space)', 'Body 2: Answer Q2 (Positive for self-reliance, though watch out for loneliness)', 'Conclusion: Concise synthesis of both answers'],
    sample: 'The growing preference for solo living among young adults is largely driven by career migration and rising personal autonomy. On balance, this is a positive development that fosters financial maturity, provided communities preserve accessible social spaces to prevent isolation.'
  }
];

window.IELTSData.COHESIVE_DEVICES = [
  'however', 'nevertheless', 'furthermore', 'moreover', 'consequently', 'therefore',
  'although', 'whereas', 'conversely', 'similarly', 'in addition', 'by contrast',
  'for instance', 'specifically', 'ultimately', 'overall', 'initially', 'subsequently',
  'despite', 'provided that', 'not only', 'on balance', 'undoubtedly'
];

/* ---------------- 4. SPEAKING STUDIO DATA ---------------- */
window.IELTSData.SPEAKING_PART1 = [
  {
    topic: 'Hometown & Living',
    questions: [
      { q: 'Where is your hometown, and what do you like most about it?', model: 'I hail from a lively metropolitan area known for its vibrant street food and warm hospitality. What I cherish most is the sense of community—neighbors still genuinely look out for one another despite the fast pace of modern life.', idioms: ['hail from', 'fast pace of modern life', 'look out for one another'] },
      { q: 'Has your hometown changed much over the last ten years?', model: 'Dramatically, yes. Over the past decade, it has undergone rapid urban transformation—new metro corridors, sleek shopping complexes, and green parks have replaced many older low-rise neighborhoods.', idioms: ['undergone rapid transformation', 'low-rise neighborhoods'] }
    ]
  },
  {
    topic: 'Work & Study',
    questions: [
      { q: 'Do you work or are you a student?', model: 'Currently I am focusing on advancing my professional skills while preparing for international postgraduate studies. I find balancing structured learning with hands-on projects deeply rewarding.', idioms: ['hands-on projects', 'deeply rewarding'] },
      { q: 'What kind of technology do you use most in your daily routine?', model: 'Without question, my laptop and smartphone are indispensable. I rely on them not only for coding and research, but also for listening to English podcasts during my morning commute.', idioms: ['without question', 'indispensable'] }
    ]
  },
  {
    topic: 'Hobbies & Relaxation',
    questions: [
      { q: 'How do you usually unwind after a stressful day?', model: 'I love stepping away from screens for an evening walk or brewing a cup of spiced tea while reading non-fiction. It helps me decompress and recharge my batteries for the next morning.', idioms: ['unwind', 'decompress', 'recharge my batteries'] },
      { q: 'Is there a new skill you would like to pick up soon?', model: 'I am eager to learn photography properly—especially street and architectural photography—because it trains your eye to notice beauty in everyday details.', idioms: ['pick up a skill', 'trains your eye'] }
    ]
  }
];

window.IELTSData.SPEAKING_CUE_CARDS = [
  {
    id: 'cc1',
    title: 'Describe a skill that took you a long time to learn',
    bullets: ['What the skill was', 'Why you decided to learn it', 'What challenges you faced along the way', 'And explain how you felt once you mastered it'],
    notes: '• Skill: Public speaking / Presenting in English\n• Why: Career growth & IELTS confidence\n• Challenge: Stage fright, speaking too fast\n• Result: Delivered 15-min workshop, felt empowered',
    model: 'One skill that demanded immense patience from me was speaking confidently in front of an audience. Early on, my mind would go blank whenever all eyes turned to me. To overcome this hurdle, I practiced recording two-minute talks daily and joined a peer feedback group. After several months of consistent effort, I finally delivered a fifteen-minute technical presentation without trembling—and that milestone gave me an extraordinary sense of accomplishment.'
  },
  {
    id: 'cc2',
    title: 'Describe a memorable journey you went on',
    bullets: ['Where you went and who you went with', 'How you travelled there', 'What happened during the trip', 'And explain why it left such a lasting impression on you'],
    notes: '• Place: Coastal hill town at sunrise\n• Travel: Overnight train with two close friends\n• Highlight: Sudden rain clearing into misty mountains\n• Why memorable: Total digital detox & deep conversations',
    model: 'A journey that remains vividly etched in my memory is an overnight train trip I took with two close friends to a coastal hill region. Although a heavy downpour delayed our arrival, waking up to golden sunlight piercing through misty valleys was breathtaking. Disconnecting from our phones for three days reminded me how restorative unhurried travel can be.'
  },
  {
    id: 'cc3',
    title: 'Describe a piece of technology you find genuinely useful',
    bullets: ['What the technology is', 'When you started using it', 'How it helps you in everyday life', 'And explain whether you think it has any drawbacks'],
    notes: '• Tech: Noise-cancelling headphones + spaced-repetition app\n• Start: Two years ago for focused study\n• Benefit: Instant flow state anywhere\n• Drawback: Battery dependency & less awareness outdoors',
    model: 'A remarkably practical piece of technology in my life is my pair of active noise-cancelling headphones. I bought them two years ago to study in noisy cafes, and they immediately revolutionized my concentration. While I do have to stay mindful of traffic when wearing them outside, they are worth their weight in gold for deep work.'
  },
  {
    id: 'cc4',
    title: 'Describe a person who has inspired you positively',
    bullets: ['Who this person is', 'How you know them', 'What qualities make them admirable', 'And explain how they have influenced your goals'],
    notes: '• Person: Former university mentor / senior engineer\n• Qualities: Calm under pressure, generous with feedback\n• Influence: Taught me to break big goals into daily habits',
    model: 'Someone who has profoundly shaped my mindset is my former mentor, Professor Rahman. What sets him apart is his calm resilience under pressure and his willingness to explain complex ideas without ever making anyone feel small. Watching his disciplined work ethic inspired me to break daunting ambitions into steady daily habits.'
  }
];

window.IELTSData.SPEAKING_PART3 = [
  {
    theme: 'Education & AI',
    q: 'Will artificial intelligence eventually replace human teachers in classrooms?',
    framework: 'OREO: Opinion → Reason → Example → Outcome',
    model: 'I seriously doubt AI will ever fully replace teachers. While intelligent software excels at personalizing drills and instant grading, great educators provide emotional mentorship, empathy, and ethical guidance. For instance, an encouraging teacher can spot a student losing confidence and adapt on the spot. Consequently, the future classroom will likely be a partnership between human mentors and AI assistants.'
  },
  {
    theme: 'Environment & Cities',
    q: 'Should governments or individuals bear greater responsibility for combating climate change?',
    framework: 'Balanced Analytical View (Both sides + Priority)',
    model: 'Although individual habits like reducing plastic waste and taking public transit create cultural momentum, governments undoubtedly hold the primary lever for systemic change. Only policymakers can subsidize renewable power grids, enforce corporate emission caps, and design walkable cities. Therefore, individual action matters, yet bold regulation is indispensable.'
  },
  {
    theme: 'Globalization & Culture',
    q: 'Does globalization threaten local traditions and languages?',
    framework: 'Past vs Present Contrast + Nuanced Conclusion',
    model: 'There is certainly a risk of cultural homogenization, especially as global streaming platforms dominate youth entertainment. Having said that, digital connectivity has also empowered younger generations to archive folk music, revive endangered dialects, and showcase local cuisine globally. So rather than erasing culture, globalization transforms how heritage is preserved.'
  }
];

/* ---------------- 5. VOCABULARY & GRAMMAR ARCADE ---------------- */
window.IELTSData.VOCAB_DECKS = {
  'Environment': [
    { word: 'Mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', meaning: 'To make something harmful less severe or painful', bn: 'ক্ষতি বা তীব্রতা কমানো', collocation: 'mitigate climate risks', example: 'Urban tree canopies help mitigate extreme summer heatwaves.' },
    { word: 'Deplete', ipa: '/dɪˈpliːt/', meaning: 'To reduce the supply or amount of a resource drastically', bn: 'নিঃশেষ বা ক্ষয় করে ফেলা', collocation: 'deplete natural reserves', example: 'Unsustainable farming can rapidly deplete groundwater aquifers.' },
    { word: 'Viable', ipa: '/ˈvaɪ.ə.bəl/', meaning: 'Capable of working successfully; feasible', bn: 'কার্যকর / বাস্তবায়নযোগ্য', collocation: 'economically viable alternative', example: 'Solar microgrids are now a financially viable alternative to diesel.' },
    { word: 'Carbon Footprint', ipa: '/ˈkɑː.bən ˈfʊt.prɪnt/', meaning: 'Total greenhouse gases generated by actions or organizations', bn: 'কার্বন নিঃসরণের পরিমাণ', collocation: 'shrink one’s carbon footprint', example: 'Commuting by rail dramatically shrinks an individual’s carbon footprint.' }
  ],
  'Education': [
    { word: 'Pedagogy', ipa: '/ˈped.ə.ɡɒdʒ.i/', meaning: 'The method and practice of teaching', bn: 'শিক্ষাদান পদ্ধতি', collocation: 'interactive pedagogy', example: 'Modern universities are shifting toward inquiry-based pedagogy.' },
    { word: 'Fostering', ipa: '/ˈfɒs.tər.ɪŋ/', meaning: 'Encouraging the development of a skill or positive quality', bn: 'লালন বা উৎসাহিত করা', collocation: 'foster critical thinking', example: 'Debate clubs are vital for fostering critical thinking among adolescents.' },
    { word: 'Curriculum', ipa: '/kəˈrɪk.jə.ləm/', meaning: 'The subjects comprising a course of study', bn: 'পাঠ্যক্রম', collocation: 'overhaul the curriculum', example: 'Policymakers should update the curriculum to include financial literacy.' },
    { word: 'Holistic', ipa: '/həʊˈlɪs.tɪk/', meaning: 'Considering the whole person or system, not just isolated parts', bn: 'সামগ্রিক / পূর্ণাঙ্গ', collocation: 'holistic development', example: 'Sports and arts contribute to a child’s holistic development.' }
  ],
  'Technology': [
    { word: 'Ubiquitous', ipa: '/juːˈbɪk.wɪ.təs/', meaning: 'Present, appearing, or found everywhere', bn: 'সর্বত্র বিদ্যমান', collocation: 'ubiquitous smartphones', example: 'Contactless digital payments have become ubiquitous in major cities.' },
    { word: 'Disruptive', ipa: '/dɪsˈrʌp.tɪv/', meaning: 'Radically changing an existing industry or way of working', bn: 'বৈপ্লবিক পরিবর্তনকারী', collocation: 'disruptive innovation', example: 'Generative AI is a disruptive technology reshaping creative workflows.' },
    { word: 'Obsolete', ipa: '/ˌɒb.səlˈiːt/', meaning: 'Out of date; no longer used or needed', bn: 'অপ্রচলিত / সেকেলে', collocation: 'render skills obsolete', example: 'Rapid automation can quickly render repetitive clerical jobs obsolete.' },
    { word: 'Algorithmic', ipa: '/ˌæl.ɡəˈrɪð.mɪk/', meaning: 'Relating to automated rules used by computers to make decisions', bn: 'অ্যালগরিদম-ভিত্তিক', collocation: 'algorithmic bias', example: 'Regulators must audit hiring software to eliminate algorithmic bias.' }
  ],
  'Health & Society': [
    { word: 'Sedentary', ipa: '/ˈsed.ən.tər.i/', meaning: 'Involving little physical exercise and lots of sitting', bn: 'বসে থাকা / কায়িক শ্রমহীন', collocation: 'sedentary lifestyle', example: 'A sedentary office lifestyle significantly elevates cardiovascular risk.' },
    { word: 'Alleviate', ipa: '/əˈliː.vi.eɪt/', meaning: 'To make suffering, poverty, or a problem less severe', bn: 'উপশম বা লাঘব করা', collocation: 'alleviate urban poverty', example: 'Affordable childcare programs can alleviate financial strain on young families.' },
    { word: 'Disparity', ipa: '/dɪˈspær.ə.ti/', meaning: 'A great and often unfair difference between groups', bn: 'বৈষম্য / পার্থক্য', collocation: 'widening income disparity', example: 'Public healthcare helps bridge the disparity between wealthy and low-income citizens.' },
    { word: 'Resilience', ipa: '/rɪˈzɪl.jəns/', meaning: 'The capacity to recover quickly from difficulties', bn: 'সহনশীলতা / ঘুরে দাঁড়ানোর ক্ষমতা', collocation: 'psychological resilience', example: 'Strong social networks cultivate psychological resilience during crises.' }
  ],
  'Economy & Work': [
    { word: 'Lucrative', ipa: '/ˈluː.krə.tɪv/', meaning: 'Producing a great deal of profit or income', bn: 'লাভজনক / উচ্চ আয়ের', collocation: 'lucrative career path', example: 'Data engineering has evolved into a highly lucrative career path.' },
    { word: 'Incentivize', ipa: '/ɪnˈsen.tɪ.vaɪz/', meaning: 'To motivate or encourage someone to do something via rewards', bn: 'প্রণোদনা দেওয়া', collocation: 'incentivize green startups', example: 'Tax rebates can incentivize homeowners to install rooftop solar panels.' },
    { word: 'Stagnation', ipa: '/stæɡˈneɪ.ʃən/', meaning: 'Lack of activity, growth, or development', bn: 'স্থবিরতা', collocation: 'economic stagnation', example: 'Underinvestment in infrastructure often leads to prolonged economic stagnation.' },
    { word: 'Pragmatic', ipa: '/præɡˈmæt.ɪk/', meaning: 'Dealing with things sensibly and realistically', bn: 'বাস্তবসম্মত', collocation: 'pragmatic compromise', example: 'A pragmatic housing policy balances tenant protection with new construction.' }
  ]
};

window.IELTSData.MATCH_PAIRS = [
  ['Mitigate', 'Reduce severity'],
  ['Ubiquitous', 'Found everywhere'],
  ['Lucrative', 'Highly profitable'],
  ['Obsolete', 'Outdated / unused'],
  ['Alleviate', 'Ease suffering'],
  ['Sedentary', 'Physically inactive'],
  ['Disparity', 'Unfair gap'],
  ['Viable', 'Workable / feasible'],
  ['Deplete', 'Exhaust supply'],
  ['Pragmatic', 'Practical & realistic'],
  ['Holistic', 'Whole-system view'],
  ['Incentivize', 'Motivate with rewards']
];

window.IELTSData.GRAMMAR_LESSONS = [
  {
    title: 'Inversion for Band 8.5+ Emphasis',
    rule: 'Start with a negative/limiting adverbial ("Not only", "Rarely", "Seldom") + Auxiliary + Subject + Verb.',
    good: 'Not only does public transit reduce emissions, but it also eases congestion.',
    bad: 'Not only public transit reduces emissions, but it also eases congestion.',
    bn: 'বাক্যের শুরুতে Not only / Rarely বসলে Subject-এর আগে Auxiliary Verb (does/do/have) আনতে হয়।'
  },
  {
    title: 'Complex Concession Clauses',
    rule: 'Use "Although / Even though" + Clause, OR "Despite / In spite of" + Noun / Verb-ing (never "Despite of"!).',
    good: 'Despite facing budget constraints, the city expanded its cycle lanes.',
    bad: 'Despite of the city faced budget constraints, it expanded cycle lanes.',
    bn: 'Despite-এর পরে কখনো of বসে না; সরাসরি Noun বা Verb+ing বসে।'
  },
  {
    title: 'Non-Defining Relative Clauses',
    rule: 'Use commas + "which" to refer to an entire preceding clause (Band 8 Grammatical Range!).',
    good: 'Remote work eliminates daily commutes, which substantially boosts employee morale.',
    bad: 'Remote work eliminates daily commutes, that substantially boosts employee morale.',
    bn: 'কমার পরে পুরো বাক্যাংশকে বোঝাতে that নয়, which ব্যবহার করুন।'
  },
  {
    title: 'Mixed & Third Conditionals',
    rule: 'Past unreal condition → Present result: If + had + V3, subject + would + base verb.',
    good: 'If planners had invested in rail earlier, traffic would be far lighter today.',
    bad: 'If planners would have invested in rail earlier, traffic will be lighter.',
    bn: 'If clause-এ কখনো would বসে না; Had + V3 ব্যবহার করুন।'
  }
];

window.IELTSData.GRAMMAR_QUIZ = [
  {
    q: '1. Choose the Band 9 grammatically accurate sentence:',
    options: [
      'Not only solar power is clean, it is also affordable.',
      'Not only is solar power clean, but it is also affordable.',
      'Not only does solar power clean, but also affordable.'
    ],
    correct: 1, explain: 'Negative inversion requires Auxiliary/Be verb ("is") before the subject ("solar power").'
  },
  {
    q: '2. Fix the concession error: "______ the rapid rise in tuition fees, university enrollment remains high."',
    options: ['Despite of', 'Although', 'Despite'],
    correct: 2, explain: '"the rapid rise" is a noun phrase, so "Despite" (without "of") is required.'
  },
  {
    q: '3. Choose the accurate non-defining relative clause:',
    options: [
      'Emissions rose by 12%, which alarmed climate scientists.',
      'Emissions rose by 12%, that alarmed climate scientists.',
      'Emissions rose by 12%, what alarmed climate scientists.'
    ],
    correct: 0, explain: 'Use ", which" (never ", that") to comment on the whole previous clause.'
  },
  {
    q: '4. Choose the correct verb agreement: "The number of electric cars sold annually ______ tripled since 2020."',
    options: ['have', 'has', 'are'],
    correct: 1, explain: '"The number of + plural noun" takes a SINGULAR verb ("has"). ("A number of..." takes plural.)'
  },
  {
    q: '5. Choose the correct passive academic sentence for Writing Task 1:',
    options: [
      'After the beans are roast, they grind into powder.',
      'After the beans are roasted, they are ground into powder.',
      'After roasting, the beans grinding into powder.'
    ],
    correct: 1, explain: 'Process diagrams require Present Simple Passive: be + past participle ("are roasted", "are ground").'
  }
];

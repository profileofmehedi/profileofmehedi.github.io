/* =========================================================
   IELTS Mastery Quest — 20-Question Grammar Mastery + 100+ Vocab Expansion
   ========================================================= */
window.IELTSData = window.IELTSData || {};

(function () {
  /* --- Expand Grammar Quiz to 20 Comprehensive Band 8.5–9.0 Questions --- */
  if (Array.isArray(window.IELTSData.GRAMMAR_QUIZ)) {
    window.IELTSData.GRAMMAR_QUIZ.push(
      { q: '11. Choose the accurate subject-verb agreement: "Neither the mayor nor the city planners ______ approved the highway yet."', options: ['has', 'have', 'is'], correct: 1, explain: 'With "neither... nor...", the verb agrees with the CLOSER subject ("city planners" → plural "have").' },
      { q: '12. Fix the article error for academic writing: "______ rapid urbanization poses serious challenges to freshwater supplies."', options: ['The rapid urbanization', 'A rapid urbanization', 'Rapid urbanization (zero article)'], correct: 2, explain: 'Abstract uncountable concepts used generally take ZERO article.' },
      { q: '13. Choose the accurate Task 1 past-perfect comparison: "By 2020, solar power output ______ tripled compared to 2010."', options: ['has', 'had', 'was'], correct: 1, explain: '"By + past year (2020)" signals Past Perfect ("had tripled").' },
      { q: '14. Choose the correct preposition for trends: "House prices rose ______ 15% between 2018 and 2022."', options: ['by', 'at', 'until'], correct: 0, explain: 'Use "rise BY [amount]" for the size of an increase ("rose by 15%").' },
      { q: '15. Choose the accurate reduced relative clause: "Products ______ locally generate far lower transport emissions."', options: ['manufacturing', 'manufactured', 'are manufactured'], correct: 1, explain: 'Passive reduced relative clause: "Products [which are] manufactured locally..."' },
      { q: '16. Spot the Band 9 parallelism:', options: [
        'Good cities should be walkable, affordable, and have lots of safety.',
        'Good cities should be walkable, affordable, and safe.',
        'Good cities should be walking, affordable, and safely.'
      ], correct: 1, explain: 'Parallel structure aligns three matching adjectives: walkable, affordable, and safe.' },
      { q: '17. Choose the correct formal connector: "Public rail is expensive to construct; ______, its long-term economic returns are immense."', options: ['despite', 'nonetheless', 'although'], correct: 1, explain: '"Nonetheless" is a conjunctive adverb that properly follows a semicolon and comma.' },
      { q: '18. Choose the accurate countable/uncountable usage:', options: [
        'The study uncovered several valuable evidences.',
        'The study uncovered several compelling pieces of evidence.',
        'The study uncovered many useful informations.'
      ], correct: 1, explain: '"Evidence" and "information" are uncountable—never add -s! Use "pieces of evidence".' },
      { q: '19. Choose the accurate Inversion with "Seldom":', options: [
        'Seldom have economists witnessed such rapid digital adoption.',
        'Seldom economists have witnessed such rapid digital adoption.',
        'Seldom did economists witnessed such rapid digital adoption.'
      ], correct: 0, explain: 'Negative adverbial "Seldom" triggers auxiliary-subject inversion: "Seldom have economists witnessed..."' },
      { q: '20. Choose the accurate Task 2 concession with "Much as":', options: [
        'Much as technology simplifies daily tasks, it cannot replace human empathy.',
        'Much as technology simplifies daily tasks, but it cannot replace human empathy.',
        'Although technology simplifies daily tasks, yet it cannot replace human empathy.'
      ], correct: 0, explain: 'Never pair "Although / Much as" with "but" in the same sentence!' }
    );
  }

  /* --- Expand Vocabulary Decks from 4 words/topic -> 10 words/topic (100 C1/C2 Words!) --- */
  const extraWords = {
    'Environment': [
      { word: 'Biodiversity', ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/', meaning: 'The variety of plant and animal life in an ecosystem', bn: 'জীববৈচিত্র্য', collocation: 'safeguard marine biodiversity', example: 'Protected coastal zones help safeguard fragile marine biodiversity.' },
      { word: 'Erosion', ipa: '/ɪˈrəʊ.ʒən/', meaning: 'Gradual wearing away of soil or coastline by wind/water', bn: 'ভূমি বা উপকূল ক্ষয়', collocation: 'prevent coastal erosion', example: 'Mangrove forests act as natural shields against coastal erosion.' },
      { word: 'Emission', ipa: '/ɪˈmɪʃ.ən/', meaning: 'Release of gas or radiation into the atmosphere', bn: 'গ্যাস নিঃসরণ', collocation: 'curb carbon emissions', example: 'Electrifying public buses can dramatically curb urban emissions.' },
      { word: 'Conservation', ipa: '/ˌkɒn.səˈveɪ.ʃən/', meaning: 'Protection and careful management of natural resources', bn: 'প্রকৃতি সংরক্ষণ', collocation: 'wildlife conservation', example: 'Eco-tourism generates vital funding for wildlife conservation.' },
      { word: 'Sustainable', ipa: '/səˈsteɪ.nə.bəl/', meaning: 'Able to continue long-term without depleting resources', bn: 'টেকসই', collocation: 'sustainable agriculture', example: 'Crop rotation is a cornerstone of sustainable agriculture.' },
      { word: 'Contaminate', ipa: '/kənˈtæm.ɪ.neɪt/', meaning: 'Make impure or poisonous through pollution', bn: 'দূষিত করা', collocation: 'contaminate freshwater supplies', example: 'Untreated factory runoff can contaminate local rivers.' }
    ],
    'Education': [
      { word: 'Literacy', ipa: '/ˈlɪt.ər.ə.si/', meaning: 'Competence or knowledge in reading, writing, or a domain', bn: 'সাক্ষরতা / দক্ষতা', collocation: 'digital media literacy', example: 'Schools must prioritize digital literacy alongside mathematics.' },
      { word: 'Vocational', ipa: '/vəʊˈkeɪ.ʃən.əl/', meaning: 'Directed at practical skills for a specific trade or career', bn: 'কারিগরি / বৃত্তিমূলক', collocation: 'vocational apprenticeship', example: 'High-quality vocational apprenticeships offer debt-free careers.' },
      { word: 'Cognitive', ipa: '/ˈkɒɡ.nə.tɪv/', meaning: 'Related to mental processes of thinking and memory', bn: 'বুদ্ধিবৃত্তিক / মানসিক', collocation: 'cognitive flexibility', example: 'Learning a second language strengthens cognitive flexibility.' },
      { word: 'Tuition', ipa: '/tjuːˈɪʃ.ən/', meaning: 'Fee charged for academic instruction', bn: 'শিক্ষা ফি', collocation: 'skyrocketing tuition fees', example: 'Scholarships shield talented students from skyrocketing tuition fees.' },
      { word: 'Mentorship', ipa: '/ˈmen.tɔː.ʃɪp/', meaning: 'Guidance provided by an experienced advisor', bn: 'মেন্টরশিপ / পথনির্দেশনা', collocation: 'academic mentorship', example: 'Personalized mentorship significantly lowers university dropout rates.' },
      { word: 'Rote Learning', ipa: '/rəʊt ˈlɜː.nɪŋ/', meaning: 'Memorization through repetition without deep understanding', bn: 'মুখস্থবিদ্যা', collocation: 'move beyond rote learning', example: 'Exams should assess analytical reasoning rather than rote learning.' }
    ],
    'Technology': [
      { word: 'Automation', ipa: '/ˌɔː.təˈmeɪ.ʃən/', meaning: 'Use of machines/software to perform tasks automatically', bn: 'স্বয়ংক্রিয়করণ', collocation: 'workplace automation', example: 'Automation eliminates repetitive manual errors in factories.' },
      { word: 'Cybersecurity', ipa: '/ˌsaɪ.bə.sɪˈkjʊə.rə.ti/', meaning: 'Protection of internet-connected systems from digital attacks', bn: 'সাইবার নিরাপত্তা', collocation: 'bolster cybersecurity', example: 'Hospitals must bolster cybersecurity to safeguard patient records.' },
      { word: 'Seamless', ipa: '/ˈsiːm.ləs/', meaning: 'Smooth and continuous, with no awkward gaps', bn: 'নিরবচ্ছিন্ন / মসৃণ', collocation: 'seamless user experience', example: 'Modern transit apps enable seamless ticketing across trains and buses.' },
      { word: 'Privacy', ipa: '/ˈprɪv.ə.si/', meaning: 'Right to keep personal data free from intrusion', bn: 'ব্যক্তিগত গোপনীয়তা', collocation: 'erode digital privacy', example: 'Unregulated data brokers can silently erode citizen privacy.' },
      { word: 'Connectivity', ipa: '/ˌkɒn.ekˈtɪv.ə.ti/', meaning: 'Ability to link devices, people, or regions digitally', bn: 'সংযোগ ব্যবস্থা', collocation: 'rural broadband connectivity', example: 'Reliable connectivity unlocks remote work for rural towns.' },
      { word: 'Innovation', ipa: '/ˌɪn.əˈveɪ.ʃən/', meaning: 'Introduction of a new method, idea, or product', bn: 'উদ্ভাবন', collocation: 'foster technological innovation', example: 'Public research grants foster long-term technological innovation.' }
    ],
    'Health & Society': [
      { word: 'Preventive', ipa: '/prɪˈven.tɪv/', meaning: 'Designed to stop illness or problems before they arise', bn: 'প্রতিরোধমূলক', collocation: 'preventive healthcare', example: 'Investing in preventive checkups saves billions in hospital bills.' },
      { word: 'Longevity', ipa: '/lɒnˈdʒev.ə.ti/', meaning: 'Long duration of individual human life', bn: 'দীর্ঘায়ু', collocation: 'increase human longevity', example: 'Clean water and vaccines dramatically increased human longevity.' },
      { word: 'Well-being', ipa: '/ˌwelˈbiː.ɪŋ/', meaning: 'State of being comfortable, healthy, and happy', bn: 'সুস্থতা ও কল্যাণ', collocation: 'psychological well-being', example: 'Green parks measurably improve residents’ psychological well-being.' },
      { word: 'Epidemic', ipa: '/ˌep.ɪˈdem.ɪk/', meaning: 'Widespread occurrence of an illness or harmful trend', bn: 'মহামারি / ব্যাপক প্রাদুর্ভাব', collocation: 'loneliness epidemic', example: 'Urban planners are designing social plazas to tackle the loneliness epidemic.' },
      { word: 'Malnutrition', ipa: '/ˌmæl.njuːˈtrɪʃ.ən/', meaning: 'Lack of proper nutrition from insufficient or unbalanced food', bn: 'অপুষ্টি', collocation: 'eradicate child malnutrition', example: 'Free school lunches help eradicate child malnutrition.' },
      { word: 'Cohesion', ipa: '/kəʊˈhiː.ʒən/', meaning: 'Unity and social harmony within a community', bn: 'সামাজিক সংহতি', collocation: 'strengthen social cohesion', example: 'Neighborhood sports leagues strengthen social cohesion.' }
    ],
    'Economy & Work': [
      { word: 'Inflation', ipa: '/ɪnˈfleɪ.ʃən/', meaning: 'General rise in prices reducing purchasing power', bn: 'মুদ্রাস্ফীতি', collocation: 'curb soaring inflation', example: 'High housing inflation squeezes household disposable income.' },
      { word: 'Productivity', ipa: '/ˌprɒd.ʌkˈtɪv.ə.ti/', meaning: 'Effectiveness of productive effort per unit of time', bn: 'উৎপাদনশীলতা', collocation: 'boost labor productivity', example: 'Shorter, focused workdays often boost overall productivity.' },
      { word: 'Entrepreneurship', ipa: '/ˌɒn.trə.prəˈnɜː.ʃɪp/', meaning: 'Activity of setting up new businesses taking financial risks', bn: 'উদ্যোক্তা হওয়া', collocation: 'nurture youth entrepreneurship', example: 'Microloans nurture grassroots entrepreneurship in developing towns.' },
      { word: 'Subsidy', ipa: '/ˈsʌb.sɪ.di/', meaning: 'Financial grant from government to keep prices affordable', bn: 'ভর্তুকি', collocation: 'renewable energy subsidy', example: 'Targeted subsidies accelerated rooftop solar installation.' },
      { word: 'Volatility', ipa: '/ˌvɒl.əˈtɪl.ə.ti/', meaning: 'Liability to change rapidly and unpredictably', bn: 'অস্থিরতা', collocation: 'market volatility', example: 'Diversifying exports shields small economies from price volatility.' },
      { word: 'Equilibrium', ipa: '/ˌiː.kwɪˈlɪb.ri.əm/', meaning: 'State of healthy balance between opposing forces', bn: 'ভারসাম্য', collocation: 'work-life equilibrium', example: 'Flexible hours help parents sustain work-life equilibrium.' }
    ],
    'Crime & Law': [
      { word: 'Legislation', ipa: '/ˌledʒ.ɪˈsleɪ.ʃən/', meaning: 'Laws enacted collectively by a parliament or government', bn: 'আইন প্রণয়ন', collocation: 'enact strict legislation', example: 'Parliament enacted strict legislation against online fraud.' },
      { word: 'Accountability', ipa: '/əˌkaʊn.təˈbɪl.ə.ti/', meaning: 'Obligation to accept responsibility for one’s actions', bn: 'জবাবদিহিতা', collocation: 'corporate accountability', example: 'Transparent audits enforce greater corporate accountability.' },
      { word: 'Surveillance', ipa: '/səˈveɪ.ləns/', meaning: 'Close observation, especially via cameras or digital tracking', bn: 'নজরদারি', collocation: 'mass surveillance', example: 'Citizens debate whether street surveillance deters theft or invades privacy.' },
      { word: 'Jurisdiction', ipa: '/ˌdʒʊə.rɪsˈdɪk.ʃən/', meaning: 'Official legal authority over a territory or issue', bn: 'আইনি এখতিয়ার', collocation: 'cross-border jurisdiction', example: 'Cybercrime requires international cooperation beyond national jurisdiction.' },
      { word: 'Compliance', ipa: '/kəmˈplaɪ.əns/', meaning: 'Action of obeying a rule, law, or standard', bn: 'আইন মেনে চলা', collocation: 'regulatory compliance', example: 'Independent inspections verify factory safety compliance.' },
      { word: 'Vigilance', ipa: '/ˈvɪdʒ.ɪ.ləns/', meaning: 'Careful watchfulness for possible danger or fraud', bn: 'সতর্কতা', collocation: 'civic vigilance', example: 'Public vigilance helps communities prevent phishing scams.' }
    ],
    'Urbanization': [
      { word: 'Metropolis', ipa: '/məˈtrɒp.əl.ɪs/', meaning: 'A very large, densely populated capital or major city', bn: 'মহানগরী', collocation: 'bustling metropolis', example: 'Tokyo functions as an ultra-efficient modern metropolis.' },
      { word: 'Commuter', ipa: '/kəˈmjuː.tər/', meaning: 'Person who travels regularly between home and work', bn: 'নিত্যযাত্রী', collocation: 'suburban commuters', example: 'Express rail lines save suburban commuters two hours daily.' },
      { word: 'Pedestrianize', ipa: '/pəˈdes.tri.ə.naɪz/', meaning: 'Convert a street into a car-free walking zone', bn: 'শুধু পথচারীদের জন্য উন্মুক্ত করা', collocation: 'pedestrianize historic centers', example: 'Many European mayors pedestrianize old squares to boost cafe footfall.' },
      { word: 'Sanitation', ipa: '/ˌsæn.ɪˈteɪ.ʃən/', meaning: 'Public health conditions related to clean water and sewage', bn: 'পয়ঃনিষ্কাশন ও পরিচ্ছন্নতা', collocation: 'urban sanitation', example: 'Upgrading sanitation networks prevents waterborne outbreaks.' },
      { word: 'Zoning', ipa: '/ˈzəʊ.nɪŋ/', meaning: 'Urban planning rules dividing land into residential/commercial areas', bn: 'জোনিং / ভূমি পরিকল্পনা', collocation: 'mixed-use zoning', example: 'Mixed-use zoning lets residents walk to shops and clinics easily.' },
      { word: 'Revitalize', ipa: '/ˌriːˈvaɪ.təl.aɪz/', meaning: 'Imbue an aging neighborhood with new life and vitality', bn: 'পুনরুজ্জীবিত করা', collocation: 'revitalize abandoned docks', example: 'Waterfront parks helped revitalize abandoned industrial docks.' }
    ],
    'Globalization': [
      { word: 'Multicultural', ipa: '/ˌmʌl.tiˈkʌl.tʃər.əl/', meaning: 'Containing several distinct cultural or ethnic groups', bn: 'বহুসাংস্কৃতিক', collocation: 'multicultural society', example: 'Multicultural cities thrive on diverse cuisines and ideas.' },
      { word: 'Outsourcing', ipa: '/ˈaʊt.sɔː.sɪŋ/', meaning: 'Contracting work out to external or overseas suppliers', bn: 'আউটসোর্সিং', collocation: 'global IT outsourcing', example: 'Remote IT outsourcing created thousands of tech jobs in South Asia.' },
      { word: 'Tariff', ipa: '/ˈtær.ɪf/', meaning: 'Tax or duty imposed on imported or exported goods', bn: 'শুল্ক', collocation: 'lower trade tariffs', example: 'Removing tariffs on solar panels accelerates green adoption.' },
      { word: 'Migration', ipa: '/maɪˈɡreɪ.ʃən/', meaning: 'Movement of people to a new country or region to live/work', bn: 'অভিবাসন', collocation: 'skilled labor migration', example: 'Skilled migration helps aging nations fill healthcare shortages.' },
      { word: 'Diaspora', ipa: '/daɪˈæs.pər.ə/', meaning: 'Dispersion of people from their original homeland worldwide', bn: 'প্রবাসী সম্প্রদায়', collocation: 'global diaspora network', example: 'Remittances from the diaspora support millions of families.' },
      { word: 'Sovereignty', ipa: '/ˈsɒv.rən.ti/', meaning: 'Supreme authority of a state to govern itself', bn: 'সার্বভৌমত্ব', collocation: 'national sovereignty', example: 'International treaties balance shared climate goals with sovereignty.' }
    ],
    'Media & Culture': [
      { word: 'Credibility', ipa: '/ˌkred.əˈbɪl.ə.ti/', meaning: 'Quality of being trusted and believed in', bn: 'বিশ্বাসযোগ্যতা', collocation: 'journalistic credibility', example: 'Rigorous fact-checking safeguards journalistic credibility.' },
      { word: 'Propaganda', ipa: '/ˌprɒp.əˈɡæn.də/', meaning: 'Biased or misleading information used to promote a cause', bn: 'অপপ্রচার', collocation: 'political propaganda', example: 'Critical readers distinguish investigative reporting from propaganda.' },
      { word: 'Mainstream', ipa: '/ˈmeɪn.striːm/', meaning: 'Dominant, conventional ideas or media outlets', bn: 'মূলধারা', collocation: 'mainstream cinema', example: 'Independent podcasts now rival mainstream radio broadcasts.' },
      { word: 'Viral', ipa: '/ˈvaɪə.rəl/', meaning: 'Spreading rapidly from person to person online', bn: 'ভাইরাল / দ্রুত ছড়িয়ে পড়া', collocation: 'go viral overnight', example: 'Emotional headlines tend to go viral faster than nuanced analyses.' },
      { word: 'Heritage', ipa: '/ˈher.ɪ.tɪdʒ/', meaning: 'Valued traditions, architecture, and arts passed down', bn: 'ঐতিহ্য', collocation: 'intangible cultural heritage', example: 'Folk music festivals keep intangible cultural heritage alive.' },
      { word: 'Patronage', ipa: '/ˈpæt.rə.nɪdʒ/', meaning: 'Financial support granted to artists or cultural institutions', bn: 'পৃষ্ঠপোষকতা', collocation: 'public arts patronage', example: 'State patronage allows local theaters to stage daring original plays.' }
    ],
    'Science & Space': [
      { word: 'Hypothesis', ipa: '/haɪˈpɒθ.ə.sɪs/', meaning: 'Proposed explanation tested through scientific investigation', bn: 'অনুমান / প্রকল্প', collocation: 'test a hypothesis', example: 'Clinical trials rigorously test every medical hypothesis.' },
      { word: 'Feasible', ipa: '/ˈfiː.zə.bəl/', meaning: 'Possible and practical to achieve easily or conveniently', bn: 'বাস্তবায়নযোগ্য', collocation: 'technologically feasible', example: 'Grid-scale battery storage is now commercially feasible.' },
      { word: 'Anomaly', ipa: '/əˈnɒm.ə.li/', meaning: 'Something that deviates from what is standard or expected', bn: 'ব্যতিক্রম / অসঙ্গতি', collocation: 'statistical anomaly', example: 'Astronomers spotted an orbital anomaly hinting at a distant planet.' },
      { word: 'Simulate', ipa: '/ˈsɪm.jʊ.leɪt/', meaning: 'Imitate the conditions of a real system using models', bn: 'অনুকরণ / সিমুলেট করা', collocation: 'simulate climate scenarios', example: 'Supercomputers simulate hurricane trajectories days in advance.' },
      { word: 'Paradigm', ipa: '/ˈpær.ə.daɪm/', meaning: 'A typical pattern or foundational model of thinking', bn: 'দৃষ্টান্ত / মূল কাঠামো', collocation: 'paradigm shift', example: 'Gene editing triggered a paradigm shift in rare-disease therapy.' },
      { word: 'Trajectory', ipa: '/trəˈdʒek.tər.i/', meaning: 'Path followed by a moving object or long-term trend', bn: 'গতিপথ / ধারা', collocation: 'upward growth trajectory', example: 'Clean-tech investment remains on a steep upward trajectory.' }
    ]
  };

  if (window.IELTSData.VOCAB_DECKS) {
    Object.keys(extraWords).forEach(topic => {
      if (Array.isArray(window.IELTSData.VOCAB_DECKS[topic])) {
        window.IELTSData.VOCAB_DECKS[topic].push(...extraWords[topic]);
      }
    });
  }

  /* --- Add Extra Paraphrase Match Pairs (Total 20 Pairs!) --- */
  if (Array.isArray(window.IELTSData.MATCH_PAIRS)) {
    window.IELTSData.MATCH_PAIRS.push(
      ['Stringent', 'Strict & exacting'],
      ['Empirical', 'Evidence-based'],
      ['Unprecedented', 'Never seen before'],
      ['Catalyst', 'Spark for change'],
      ['Proliferate', 'Multiply rapidly'],
      ['Deterrent', 'Discouraging force'],
      ['Longevity', 'Long lifespan'],
      ['Seamless', 'Smooth & effortless']
    );
  }
})();

/* =========================================================
   IELTS Mastery Quest — 20 Full Reading Passages Pack
   (Adds 15 rich Academic & General Training passages -> Total 20!)
   ========================================================= */
window.IELTSData = window.IELTSData || {};

(function () {
  if (!Array.isArray(window.IELTSData.READING_PASSAGES)) window.IELTSData.READING_PASSAGES = [];

  const extraPassages = [
    {
      id: 'r_p6_coral', track: 'academic', badge: 'Academic • Passage 6', title: '3D-Printed Reefs: Engineering Marine Resilience', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'Warming ocean temperatures have bleached nearly half of the world’s shallow coral reefs since 1990. Because natural reef skeletons grow barely one to two centimeters annually, marine biologists are turning to terracotta 3D-printing to jumpstart habitat recovery.' },
        { id: 'B', text: 'Unlike smooth concrete blocks—which leach alkaline chemicals hostile to coral larvae—fired terracotta tiles closely mimic natural calcium carbonate porosity. Their micro-crevices shield juvenile polyps from predatory parrotfish and turbulent currents.' },
        { id: 'C', text: 'In Hong Kong’s Hoi Ha Wan Marine Park, terracotta reef tiles achieved a 98 percent coral survival rate after two years, quadrupling biodiversity compared to bare sandy seabeds. Researchers emphasize, however, that artificial reefs merely buy critical time; curbing global carbon emissions remains indispensable.' }
      ],
      questions: [
        { id: 'r6_1', type: 'tfng', prompt: '1. Natural coral skeletons grow more than ten centimeters every year.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'A', explain: 'FALSE — Para A states they grow barely 1–2 centimeters annually.' },
        { id: 'r6_2', type: 'fill', prompt: '2. One Word (Para B): Smooth concrete blocks release ______ chemicals harmful to larvae.', answer: ['alkaline'], evidencePara: 'B', explain: 'Para B: "leach alkaline chemicals hostile to coral larvae."' },
        { id: 'r6_3', type: 'mcq', prompt: '3. What caution do researchers express in Paragraph C?', options: ['Terracotta tiles dissolve in 6 months', 'Artificial reefs cannot replace reducing carbon emissions', 'Parrotfish destroyed Hong Kong’s tiles'], correct: 1, evidencePara: 'C', explain: 'Para C states artificial reefs only buy time; curbing carbon emissions remains indispensable.' }
      ]
    },
    {
      id: 'r_p7_bilingual', track: 'academic', badge: 'Academic • Passage 7', title: 'The Bilingual Brain & Cognitive Reserve', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'Early twentieth-century educators frequently discouraged immigrant families from raising bilingual children, fearing two vocabularies would cause linguistic confusion. Modern neuroimaging has decisively dismantled this misconception.' },
        { id: 'B', text: 'When a bilingual speaker converses in one language, the second language does not switch off; instead, both lexical systems remain simultaneously active. Constantly suppressing the non-target language exercises the brain’s dorsolateral prefrontal cortex—the command center for executive control and task switching.' },
        { id: 'C', text: 'Longitudinal clinical studies led by Ellen Bialystok revealed that lifelong bilinguals develop symptoms of Alzheimer’s dementia an average of four to five years later than monolinguals with identical brain pathology, illustrating remarkable cognitive reserve.' }
      ],
      questions: [
        { id: 'r7_1', type: 'tfng', prompt: '1. When a bilingual speaks English, their other language shuts down completely.', options: ['YES', 'NO', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'NO — Para B explains both lexical systems remain simultaneously active.' },
        { id: 'r7_2', type: 'fill', prompt: '2. Lifelong bilinguals show dementia symptoms ____ to five years later (ONE WORD/NUMBER):', answer: ['four', '4'], evidencePara: 'C', explain: 'Para C: "an average of four to five years later."' },
        { id: 'r7_3', type: 'mcq', prompt: '3. Which brain function is strengthened by managing two active languages?', options: ['Musical pitch recognition', 'Executive control and task switching', 'Peripheral night vision'], correct: 1, evidencePara: 'B', explain: 'Para B highlights executive control and task switching.' }
      ]
    },
    {
      id: 'r_p8_clock', track: 'academic', badge: 'Academic • Passage 8', title: 'John Harrison and the Quest for Longitude', minutes: 15,
      paragraphs: [
        { id: 'A', text: 'During the Age of Sail, determining latitude north or south of the equator was straightforward using the midday sun. Measuring longitude east or west, however, baffled Europe’s finest astronomers, leading to catastrophic shipwrecks such as the 1707 Scilly naval disaster.' },
        { id: 'B', text: 'In 1714, the British Parliament passed the Longitude Act, offering a colossal £20,000 prize for a practical solution. While Isaac Newton and Royal Astronomers sought celestial tables of lunar distances, a self-taught Yorkshire carpenter named John Harrison bet on mechanical horology.' },
        { id: 'C', text: 'Pendulum clocks failed miserably at sea due to rolling decks and humidity swings. Over thirty years, Harrison engineered his masterpiece H4—a pocket-sized marine chronometer with bimetallic temperature compensation—which lost barely five seconds across an 81-day Atlantic crossing to Jamaica in 1761.' }
      ],
      questions: [
        { id: 'r8_1', type: 'tfng', prompt: '1. John Harrison was a university-trained astronomer from Oxford.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'FALSE — Para B describes him as a "self-taught Yorkshire carpenter."' },
        { id: 'r8_2', type: 'fill', prompt: '2. Harrison’s prize-winning sea watch H4 lost only ____ seconds on its 1761 voyage (ONE WORD/NUMBER):', answer: ['five', '5'], evidencePara: 'C', explain: 'Para C: "lost barely five seconds across an 81-day Atlantic crossing."' },
        { id: 'r8_3', type: 'mcq', prompt: '3. Why did traditional pendulum clocks fail aboard ships?', options: ['They required too much whale oil', 'Rolling decks and humidity swings disrupted accuracy', 'Sailors refused to wind them'], correct: 1, evidencePara: 'C', explain: 'Para C cites rolling decks and humidity swings.' }
      ]
    },
    {
      id: 'r_p9_biomimicry', track: 'academic', badge: 'Academic • Passage 9', title: 'Biomimicry: How Kingfishers Reshaped Bullet Trains', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'When Japan’s 500-Series Shinkansen bullet trains began exceeding 300 km/h in the 1990s, engineers confronted an unexpected acoustic crisis: as blunt train noses entered narrow mountain tunnels, compressed air waves exited the far end with thunderous sonic booms disturbing residents 400 meters away.' },
        { id: 'B', text: 'Chief engineer Eiji Nakatsu, an avid birdwatcher, looked to nature for aerodynamic elegance. The kingfisher dives from air into water—a fluid 800 times denser—creating virtually no splash thanks to its long, wedge-shaped beak.' },
        { id: 'C', text: 'Modeled directly on the kingfisher’s beak, the redesigned 15-meter Shinkansen nose sliced cleanly through tunnel pressure waves. Not only did it satisfy strict noise regulations, but it also cut electricity consumption by 15 percent while boosting top speed by 10 percent.' }
      ],
      questions: [
        { id: 'r9_1', type: 'tfng', prompt: '1. Early Shinkansen sonic booms could be heard by residents 400 meters from tunnels.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 0, evidencePara: 'A', explain: 'TRUE — Para A states booms disturbed residents 400 meters away.' },
        { id: 'r9_2', type: 'fill', prompt: '2. The kingfisher-inspired train nose lowered electricity usage by ____ percent (NUMBER):', answer: ['15', '15%'], evidencePara: 'C', explain: 'Para C: "cut electricity consumption by 15 percent."' },
        { id: 'r9_3', type: 'mcq', prompt: '3. Which natural feature inspired Eiji Nakatsu’s redesign?', options: ['A shark’s skin scales', 'A kingfisher’s wedge-shaped beak', 'An owl’s silent feathers'], correct: 1, evidencePara: 'B', explain: 'Para B credits the kingfisher’s wedge-shaped beak.' }
      ]
    },
    {
      id: 'r_p10_coffee', track: 'academic', badge: 'Academic • Passage 10', title: 'The Economics of Specialty Coffee & Climate Shift', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'Over two billion cups of coffee are consumed daily worldwide, yet roughly 60 percent of global production relies on a single thermally sensitive species: Coffea arabica. Thriving only in cool tropical highlands between 18°C and 21°C, arabica suffers rapid leaf-rust outbreaks when nights warm.' },
        { id: 'B', text: 'Climate models predict up to half of today’s prime arabica regions in Brazil, Ethiopia, and Colombia could become unsuitable by 2050. In response, botanists recently rediscovered Coffea stenophylla in Sierra Leone—a wild heat-tolerant species that tastes remarkably like prized arabica while enduring temperatures 6°C hotter.' },
        { id: 'C', text: 'Simultaneously, direct-trade roasters are paying farmers transparent premiums above volatile commodity prices so smallholders can afford shade-tree agroforestry that naturally cools plantations.' }
      ],
      questions: [
        { id: 'r10_1', type: 'tfng', prompt: '1. Coffea arabica thrives best in scorching lowland deserts above 30°C.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'A', explain: 'FALSE — Para A states it thrives in cool highlands between 18°C and 21°C.' },
        { id: 'r10_2', type: 'fill', prompt: '2. Wild heat-tolerant Coffea stenophylla was rediscovered in Sierra ____ (ONE WORD):', answer: ['leone'], evidencePara: 'B', explain: 'Para B: "rediscovered Coffea stenophylla in Sierra Leone."' },
        { id: 'r10_3', type: 'mcq', prompt: '3. How does shade-tree agroforestry help coffee smallholders?', options: ['It replaces harvesting labor', 'It naturally cools coffee plantations', 'It eliminates shipping tariffs'], correct: 1, evidencePara: 'C', explain: 'Para C notes shade trees naturally cool plantations.' }
      ]
    },
    {
      id: 'r_p11_memory', track: 'academic', badge: 'Academic • Passage 11', title: 'The Method of Loci: Ancient Memory Palaces', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'In an era before affordable paper, Roman orators like Cicero delivered multi-hour legal speeches flawlessly without notes using the Method of Loci—mentally placing vivid symbolic images along a familiar architectural route such as their childhood home.' },
        { id: 'B', text: 'Modern memory athletes competing in the World Memory Championships still use this 2,500-year-old technique to memorize shuffled decks of cards in under twenty seconds. Brain scans confirm champions do not possess larger hippocampi by birth; rather, spatial encoding activates navigation circuits evolutionarily honed over millennia.' },
        { id: 'C', text: 'Neuroscientists at Radboud University demonstrated that ordinary volunteers trained in memory palaces for just 30 minutes daily over six weeks doubled their word-recall accuracy—with neural connectivity patterns beginning to mirror elite competitors.' }
      ],
      questions: [
        { id: 'r11_1', type: 'tfng', prompt: '1. Memory champions are born with abnormally large brains compared to average people.', options: ['YES', 'NO', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'NO — Para B states they do not possess larger hippocampi by birth.' },
        { id: 'r11_2', type: 'fill', prompt: '2. Volunteers trained for six weeks ____ their word-recall accuracy (ONE WORD):', answer: ['doubled'], evidencePara: 'C', explain: 'Para C: "doubled their word-recall accuracy."' },
        { id: 'r11_3', type: 'mcq', prompt: '3. Why is the Method of Loci so effective?', options: ['It relies on rote repetition', 'It leverages deeply evolved spatial navigation brain circuits', 'It works only for Latin vocabulary'], correct: 1, evidencePara: 'B', explain: 'Para B explains it taps navigation circuits honed over millennia.' }
      ]
    },
    {
      id: 'r_p12_concrete', track: 'academic', badge: 'Academic • Passage 12', title: 'Why Ancient Roman Concrete Outlasts Modern Steel', minutes: 15,
      paragraphs: [
        { id: 'A', text: 'While modern Portland cement seawalls often crumble within fifty years as saltwater corrodes internal steel rebar, ancient Roman harbor piers have withstood relentless Mediterranean waves for over two millennia.' },
        { id: 'B', text: 'For decades, engineers attributed this longevity purely to volcanic ash from Pozzuoli. However, a 2023 MIT investigation uncovered tiny millimeter-scale white lime clasts previously dismissed as sloppy mixing. Researchers proved Romans used "hot mixing" with quicklime at high temperatures.' },
        { id: 'C', text: 'Whenever microscopic cracks later form, infiltrating rainwater dissolves those lime clasts into calcium-rich solutions that recrystallize and seal fractures autonomously within two weeks—making Roman concrete genuinely self-healing.' }
      ],
      questions: [
        { id: 'r12_1', type: 'tfng', prompt: '1. Scientists previously thought white lime clasts in Roman concrete were accidental mixing flaws.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 0, evidencePara: 'B', explain: 'TRUE — Para B notes they were "previously dismissed as sloppy mixing."' },
        { id: 'r12_2', type: 'fill', prompt: '2. Cracks in Roman concrete can self-seal within two ____ when rainwater enters (ONE WORD):', answer: ['weeks'], evidencePara: 'C', explain: 'Para C: "seal fractures autonomously within two weeks."' },
        { id: 'r12_3', type: 'mcq', prompt: '3. What causes modern reinforced seawalls to deteriorate within 50 years?', options: ['Volcanic ash reactions', 'Saltwater corroding internal steel rebar', 'Marine algae growth'], correct: 1, evidencePara: 'A', explain: 'Para A states saltwater corrodes internal steel rebar.' }
      ]
    },
    {
      id: 'r_p13_circadian', track: 'academic', badge: 'Academic • Passage 13', title: 'Chronobiology: Designing Cities Around Biological Clocks', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'Virtually every cell in the human body follows an endogenous 24-hour circadian rhythm synchronized by specialized retinal ganglion cells sensitive to short-wavelength blue morning light.' },
        { id: 'B', text: 'Artificial streetlamps and nocturnal LED screens trick the pineal gland into suppressing melatonin, leaving shift workers and night-owl urbanites vulnerable to metabolic disorders and impaired immune function.' },
        { id: 'C', text: 'Pioneering hospitals in Denmark now install dynamic "circadian lighting" that shifts from crisp blue-enriched white during daytime to warm amber after dusk—reducing patient delirium rates and shortening post-surgery recovery stays.' }
      ],
      questions: [
        { id: 'r13_1', type: 'tfng', prompt: '1. Exposure to bright blue LED light at night boosts melatonin secretion.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'FALSE — Para B says nocturnal screens suppress melatonin.' },
        { id: 'r13_2', type: 'fill', prompt: '2. Danish hospital wards shift to warm ____ lighting after dusk (ONE WORD):', answer: ['amber'], evidencePara: 'C', explain: 'Para C: "shifts... to warm amber after dusk."' },
        { id: 'r13_3', type: 'mcq', prompt: '3. What clinical benefit did dynamic lighting deliver in Danish hospitals?', options: ['Eliminated the need for nurses', 'Lowered patient delirium and shortened recovery stays', 'Cut electricity bills by 90%'], correct: 1, evidencePara: 'C', explain: 'Para C cites reduced delirium and shorter recovery stays.' }
      ]
    },
    {
      id: 'r_p14_whale', track: 'academic', badge: 'Academic • Passage 14', title: 'Whale Falls: Deep-Sea Oases of Life', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'When a 40-ton whale dies and sinks onto the frigid, nutrient-starved abyssal plain two kilometers below the surface, it creates a localized biological boom known as a "whale fall" capable of sustaining ecosystems for over fifty years.' },
        { id: 'B', text: 'Ecologists classify whale falls into three overlapping succession stages. First, mobile scavengers such as sleeper sharks and hagfish strip soft tissue over months. Next, opportunistic polychaete worms and bone-eating Osedax ("zombie") worms colonize nutrient-rich sediments.' },
        { id: 'C', text: 'Finally, during the sulfophilic stage lasting decades, anaerobic bacteria break down lipids trapped inside massive whale bones, releasing hydrogen sulfide that powers chemosynthetic clams and mussels—remarkably similar to deep hydrothermal vents.' }
      ],
      questions: [
        { id: 'r14_1', type: 'tfng', prompt: '1. A single whale fall can support deep-ocean organisms for more than half a century.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 0, evidencePara: 'A', explain: 'TRUE — Para A says "sustaining ecosystems for over fifty years."' },
        { id: 'r14_2', type: 'fill', prompt: '2. Bone-eating worms that arrive in the second stage are nicknamed ____ worms (ONE WORD):', answer: ['zombie', 'osedax'], evidencePara: 'B', explain: 'Para B: "bone-eating Osedax (zombie) worms."' },
        { id: 'r14_3', type: 'mcq', prompt: '3. What powers chemosynthetic clams during the final decades-long stage?', options: ['Filtered sunlight', 'Hydrogen sulfide released by bacteria breaking down bone lipids', 'Warm volcanic magma'], correct: 1, evidencePara: 'C', explain: 'Para C explains anaerobic bacteria release hydrogen sulfide from bone lipids.' }
      ]
    },
    {
      id: 'r_p15_paradox', track: 'academic', badge: 'Academic • Passage 15', title: 'The Paradox of Choice in Digital Marketplaces', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'Classical economics assumed that expanding consumer choice inevitably maximizes human welfare. Yet psychologist Barry Schwartz argued that once options surpass a comfortable threshold, abundance induces decision paralysis and post-purchase regret.' },
        { id: 'B', text: 'In a landmark 2000 field study by Sheena Iyengar, shoppers encountering a tasting booth with 24 jam flavors stopped more frequently than those shown only 6 flavors—yet an astonishing 30 percent of the 6-jam group purchased a jar, compared with just 3 percent of the 24-jam group.' },
        { id: 'C', text: 'Consequently, leading streaming and e-commerce platforms now invest heavily in curated "Top 5 Picks" algorithms to trim cognitive overload while preserving a feeling of personal autonomy.' }
      ],
      questions: [
        { id: 'r15_1', type: 'tfng', prompt: '1. In Iyengar’s jam experiment, shoppers shown 24 flavors were ten times more likely to buy jam.', options: ['YES', 'NO', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'NO — The reverse happened: 30% bought from 6 jams vs only 3% from 24 jams.' },
        { id: 'r15_2', type: 'fill', prompt: '2. Excessive choices can cause decision ____ and regret (ONE WORD):', answer: ['paralysis'], evidencePara: 'A', explain: 'Para A: "induces decision paralysis and post-purchase regret."' },
        { id: 'r15_3', type: 'mcq', prompt: '3. Why do digital platforms feature curated "Top 5 Picks"?', options: ['To hide higher prices', 'To reduce cognitive overload while maintaining autonomy', 'Because servers cannot store more products'], correct: 1, evidencePara: 'C', explain: 'Para C states it trims cognitive overload while preserving autonomy.' }
      ]
    },
    {
      id: 'r_p16_glacier', track: 'academic', badge: 'Academic • Passage 16', title: 'Ice Stupas: Artificial Glaciers in the Himalayas', minutes: 14,
      paragraphs: [
        { id: 'A', text: 'In India’s high-altitude desert of Ladakh, spring planting depends entirely on glacial meltwater. As Himalayan glaciers retreat upward due to climate change, villagers face severe April droughts just when apricot orchards and barley fields need irrigation most.' },
        { id: 'B', text: 'Mechanical engineer Sonam Wangchuk pioneered an ingenious gravity-fed remedy: "Ice Stupas." During freezing winter nights, unused stream water is piped downhill and sprayed upward through a fountain nozzle, freezing mid-air into towering 30-meter conical ice mounds.' },
        { id: 'C', text: 'Because cones expose far less surface area to sunlight than flat ponds, Ice Stupas melt slowly right through May and June—delivering millions of liters of spring water using zero electricity or pumps.' }
      ],
      questions: [
        { id: 'r16_1', type: 'tfng', prompt: '1. Ice Stupas require diesel generators to pump winter water uphill.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'C', explain: 'FALSE — Para B & C emphasize they are gravity-fed and use zero electricity or pumps.' },
        { id: 'r16_2', type: 'fill', prompt: '2. Conical mounds melt slowly because they expose less surface ____ to sunlight (ONE WORD):', answer: ['area'], evidencePara: 'C', explain: 'Para C: "expose far less surface area to sunlight."' },
        { id: 'r16_3', type: 'mcq', prompt: '3. When do Ladakh farmers face the most urgent water shortage?', options: ['Mid-winter January', 'Spring planting in April', 'Late November harvest'], correct: 1, evidencePara: 'A', explain: 'Para A mentions severe April droughts during spring planting.' }
      ]
    },
    {
      id: 'r_p17_gt_rent', track: 'general', badge: 'General Training • Passage 17', title: 'Tenant Deposit Protection & Moving-Out Guide', minutes: 11,
      paragraphs: [
        { id: 'A', text: 'Under the Residential Tenancy Act, landlords must place your security deposit into an approved Government Deposit Scheme within 30 calendar days of receipt and provide written certification. Deposits are capped at five weeks’ rent for annual rents below £50,000.' },
        { id: 'B', text: 'Before vacating, arrange a joint inventory inspection and photograph meter readings and cleaned appliances. Normal "fair wear and tear"—such as minor carpet flattening or faded curtains—cannot legally be deducted from your deposit.' },
        { id: 'C', text: 'Once keys are returned, landlords have 10 working days to refund the agreed amount. If a deduction is disputed, tenants may submit free evidence to the Independent Adjudication Service within three months.' }
      ],
      questions: [
        { id: 'r17_1', type: 'tfng', prompt: '1. Landlords may legally deduct money for minor curtain fading caused by sunlight.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'FALSE — Normal wear and tear (like faded curtains) cannot be deducted.' },
        { id: 'r17_2', type: 'fill', prompt: '2. Within how many calendar days must a landlord protect a deposit? (NUMBER):', answer: ['30'], evidencePara: 'A', explain: 'Para A: "within 30 calendar days of receipt."' },
        { id: 'r17_3', type: 'mcq', prompt: '3. How much does it cost tenants to use the Independent Adjudication Service?', options: ['£50 filing fee', 'Free of charge', 'One week’s rent'], correct: 1, evidencePara: 'C', explain: 'Para C states tenants may submit "free evidence."' }
      ]
    },
    {
      id: 'r_p18_gt_flight', track: 'general', badge: 'General Training • Passage 18', title: 'Air Passenger Delay & Baggage Compensation Rights', minutes: 11,
      paragraphs: [
        { id: 'A', text: 'Passengers departing from UK or EU airports whose flight arrives at its final destination more than three hours late are entitled to statutory compensation between £220 and £520 depending on flight distance—unless the delay stems from "extraordinary circumstances" such as severe blizzards or air-traffic-control strikes.' },
        { id: 'B', text: 'Crucially, routine technical faults or crew scheduling shortages are NOT classified as extraordinary circumstances; airlines remain fully liable for payouts. Furthermore, whenever a delay exceeds two hours on short-haul flights, carriers must issue complimentary meal vouchers and access to phone calls.' },
        { id: 'C', text: 'If checked baggage is delayed, purchase essential toiletries and keep itemized receipts—claims must be filed in writing within 21 days of receiving your bag.' }
      ],
      questions: [
        { id: 'r18_1', type: 'tfng', prompt: '1. Airlines do not have to pay compensation if a flight is delayed by a routine engine fault.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'FALSE — Routine technical faults are NOT extraordinary circumstances; airlines remain liable.' },
        { id: 'r18_2', type: 'fill', prompt: '2. Written claims for delayed baggage essentials must be filed within ____ days (NUMBER):', answer: ['21'], evidencePara: 'C', explain: 'Para C: "within 21 days of receiving your bag."' },
        { id: 'r18_3', type: 'mcq', prompt: '3. When must an airline provide free meal vouchers on a short-haul flight?', options: ['After a 30-minute delay', 'When delay exceeds 2 hours', 'Only if the flight is cancelled overnight'], correct: 1, evidencePara: 'B', explain: 'Para B: "whenever a delay exceeds two hours on short-haul flights."' }
      ]
    },
    {
      id: 'r_p19_gt_garden', track: 'general', badge: 'General Training • Passage 19', title: 'Oakwood Community Allotment Rules & Seasonal Calendar', minutes: 11,
      paragraphs: [
        { id: 'A', text: 'Oakwood Allotments provides 65 organic vegetable plots leased annually to local residents for £45 (or £22 for pensioners and full-time students). New plot holders begin on a six-month trial to confirm at least 75 percent of the soil is actively cultivated and kept weed-free.' },
        { id: 'B', text: 'To protect hedgehogs and bees, synthetic weedkillers and slug pellets are strictly forbidden. Water troughs refill automatically from rainwater cisterns; hosepipes are prohibited during July and August to conserve reserves.' },
        { id: 'C', text: 'Surplus zucchini, tomatoes, and herbs may be placed on the wooden Sharing Bench beside the North Gate every Sunday morning for neighbors to enjoy.' }
      ],
      questions: [
        { id: 'r19_1', type: 'tfng', prompt: '1. Plot holders may use hosepipes freely during August if they pay an extra fee.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'B', explain: 'FALSE — Hosepipes are prohibited during July and August.' },
        { id: 'r19_2', type: 'fill', prompt: '2. Annual allotment rent for full-time students (£ NUMBER):', answer: ['22', '£22'], evidencePara: 'A', explain: 'Para A: "£22 for pensioners and full-time students."' },
        { id: 'r19_3', type: 'mcq', prompt: '3. Where can gardeners leave extra vegetables for neighbors on Sundays?', options: ['The South Greenhouse', 'The wooden Sharing Bench by North Gate', 'The Town Council Office'], correct: 1, evidencePara: 'C', explain: 'Para C: "wooden Sharing Bench beside the North Gate."' }
      ]
    },
    {
      id: 'r_p20_gt_cyber', track: 'general', badge: 'General Training • Passage 20', title: 'Workplace Cybersecurity & Phishing Defense Handbook', minutes: 12,
      paragraphs: [
        { id: 'A', text: 'Over 80 percent of corporate data breaches begin with a deceptive email or text message—known as phishing—impersonating a trusted executive, courier, or bank to harvest login passwords or trigger urgent wire transfers.' },
        { id: 'B', text: 'Employees must activate hardware or app-based Multi-Factor Authentication (MFA) on every work account and never reuse corporate passwords on personal shopping sites. If an email demands "immediate confidential payment," verify the request via an independent phone call rather than replying to the email.' },
        { id: 'C', text: 'Accidentally clicked a suspicious link? Disconnect your laptop from Wi-Fi immediately and notify the IT Security Desk within 15 minutes—staff who report swiftly face zero disciplinary penalty.' }
      ],
      questions: [
        { id: 'r20_1', type: 'tfng', prompt: '1. Staff who quickly report accidentally clicking a phishing link are punished by HR.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correct: 1, evidencePara: 'C', explain: 'FALSE — Para C states staff who report swiftly face zero disciplinary penalty.' },
        { id: 'r20_2', type: 'fill', prompt: '2. Report suspected phishing clicks to IT Security within ____ minutes (NUMBER):', answer: ['15'], evidencePara: 'C', explain: 'Para C: "within 15 minutes."' },
        { id: 'r20_3', type: 'mcq', prompt: '3. How should staff verify an urgent email asking for a confidential wire transfer?', options: ['Reply directly to the sender', 'Verify via an independent phone call', 'Forward it to a personal Gmail'], correct: 1, evidencePara: 'B', explain: 'Para B instructs verifying via an independent phone call.' }
      ]
    }
  ];

  window.IELTSData.READING_PASSAGES.push(...extraPassages);
})();

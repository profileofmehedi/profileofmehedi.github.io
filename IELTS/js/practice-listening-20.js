/* =========================================================
   IELTS Mastery Quest — 20 Complete Listening Practice Sets
   (Adds 15 fresh authentic IELTS Parts 1–4 sets -> Total 20!)
   ========================================================= */
window.IELTSData = window.IELTSData || {};

(function () {
  if (!Array.isArray(window.IELTSData.LISTENING_PARTS)) window.IELTSData.LISTENING_PARTS = [];

  const extraListening = [
    /* --- PART 1 SETS (Everyday Dialogues: Form Completion) --- */
    {
      id: 'l_p1_gym', partLabel: 'Part 1 • Fitness Club', title: 'Apex Wellness Center Membership',
      subtitle: 'Form Completion — Watch price discounts & locker codes!',
      bn: 'পার্ট ১: জিম মেম্বারশিপ ফর্ম পূরণ। ফি এবং ডিসকাউন্ট ট্র্যাপ খেয়াল করুন।',
      type: 'form',
      audioLines: [
        { speaker: 'Staff', voiceHint: 'female', text: 'Hello, Apex Wellness Center! Are you signing up for our off-peak or all-access membership?' },
        { speaker: 'Member', voiceHint: 'male', text: 'All-access please, since I swim after work. My surname is Bennett—B-E-N-N-E-T-T.' },
        { speaker: 'Staff', voiceHint: 'female', text: 'Normally all-access is 60 pounds per month, oh wait—you work at City Hospital, right? Healthcare staff pay 48 pounds monthly.' },
        { speaker: 'Member', voiceHint: 'male', text: 'Awesome, 48 pounds sounds great! Can I also book a free induction with a trainer on Thursday?' },
        { speaker: 'Staff', voiceHint: 'female', text: 'Thursday is full, so let us book Friday at 6:15 PM. Your digital locker PIN is 7409.' }
      ],
      questions: [
        { id: 'lg1', prompt: '1. Member Surname (ONE WORD):', answer: ['bennett'], explain: 'Spelled B-E-N-N-E-T-T.' },
        { id: 'lg2', prompt: '2. Monthly Fee After Discount (£ NUMBER):', answer: ['48', '£48'], explain: 'Regular is £60, healthcare discount makes it £48.' },
        { id: 'lg3', prompt: '3. Confirmed Induction Day (ONE WORD):', answer: ['friday'], explain: 'Thursday was full, so booked for Friday.' },
        { id: 'lg4', prompt: '4. Digital Locker PIN (4 DIGITS):', answer: ['7409'], explain: 'Locker PIN given at the end: 7409.' }
      ]
    },
    {
      id: 'l_p1_car', partLabel: 'Part 1 • Car Rental', title: 'Highland Car Hire Reservation',
      subtitle: 'Form Completion — Vehicle upgrade & insurance trap!',
      bn: 'পার্ট ১: গাড়ি ভাড়ার বুকিং। ইন্স্যুরেন্স ও লোকেশন খেয়াল করুন।',
      type: 'form',
      audioLines: [
        { speaker: 'Agent', voiceHint: 'male', text: 'Good morning, Highland Car Hire. Where would you like to pick up your vehicle?' },
        { speaker: 'Client', voiceHint: 'female', text: 'At Edinburgh Airport Terminal 2, on October 8th.' },
        { speaker: 'Agent', voiceHint: 'male', text: 'We have a compact petrol car for 32 pounds a day, or a hybrid estate for 44 pounds.' },
        { speaker: 'Client', voiceHint: 'female', text: 'We have three huge suitcases, so let us take the hybrid estate. Do you include GPS?' },
        { speaker: 'Agent', voiceHint: 'male', text: 'Yes, GPS is complimentary, and child seats cost 7 pounds daily. Your confirmation reference is H-C-8-1-5.' }
      ],
      questions: [
        { id: 'lc1', prompt: '1. Pickup Date (e.g. October 8):', answer: ['october 8', 'october 8th', '8 october', '8th october'], explain: 'Pickup scheduled for October 8th.' },
        { id: 'lc2', prompt: '2. Daily Rental Rate Selected (£ NUMBER):', answer: ['44', '£44'], explain: 'Chose the hybrid estate at £44 per day.' },
        { id: 'lc3', prompt: '3. Free Extra Included (ONE WORD):', answer: ['gps'], explain: 'GPS is complimentary (free).' },
        { id: 'lc4', prompt: '4. Booking Reference Code:', answer: ['hc815', 'hc-815'], explain: 'Reference is HC815.' }
      ]
    },
    {
      id: 'l_p1_lost', partLabel: 'Part 1 • Lost Property', title: 'Central Rail Lost Luggage Report',
      subtitle: 'Form Completion — Item description & train platform.',
      bn: 'পার্ট ১: ট্রেনে হারানো ব্যাগের রিপোর্ট। রঙ, প্ল্যাটফর্ম ও ভেতরের জিনিস খেয়াল করুন।',
      type: 'form',
      audioLines: [
        { speaker: 'Officer', voiceHint: 'female', text: 'Central Rail Lost Property. What item did you leave on the train?' },
        { speaker: 'Passenger', voiceHint: 'male', text: 'It is a navy blue canvas backpack. I was on the 8:40 train arriving at Platform 9.' },
        { speaker: 'Officer', voiceHint: 'female', text: 'Could you tell me one distinctive item inside so we can verify ownership?' },
        { speaker: 'Passenger', voiceHint: 'male', text: 'Sure, there is a silver tablet inside a green leather sleeve, plus my glasses case.' },
        { speaker: 'Officer', voiceHint: 'female', text: 'Got it! If we locate it, we can courier it to your hotel for a 12-pound fee, or you can collect it free from Desk 4.' }
      ],
      questions: [
        { id: 'll1', prompt: '1. Backpack Material (ONE WORD):', answer: ['canvas'], explain: 'Described as a navy blue canvas backpack.' },
        { id: 'll2', prompt: '2. Arrival Platform Number:', answer: ['9'], explain: 'Arrived at Platform 9.' },
        { id: 'll3', prompt: '3. Distinctive Electronic Device Inside (ONE WORD):', answer: ['tablet'], explain: 'A silver tablet in a green sleeve.' },
        { id: 'll4', prompt: '4. Free Collection Desk Number:', answer: ['4'], explain: 'Collect free from Desk 4.' }
      ]
    },
    {
      id: 'l_p1_course', partLabel: 'Part 1 • Evening Class', title: 'Community Pottery & Photography Course',
      subtitle: 'Form Completion — Fees, materials & class timing.',
      bn: 'পার্ট ১: কমিউনিটি কোর্সে ভর্তি। তারিখ, সময় ও ফি সঠিকভাবে লিখুন।',
      type: 'form',
      audioLines: [
        { speaker: 'Coordinator', voiceHint: 'male', text: 'Welcome to Riverside Arts Centre. Which autumn workshop interests you?' },
        { speaker: 'Caller', voiceHint: 'female', text: 'I was torn between pottery and digital photography, but I already own a camera, so photography please!' },
        { speaker: 'Coordinator', voiceHint: 'male', text: 'Great! The beginner photography course runs for 8 weeks starting November 4th, every Tuesday evening from 7 to 9 PM.' },
        { speaker: 'Caller', voiceHint: 'female', text: 'How much is the tuition, and do I need a tripod?' },
        { speaker: 'Coordinator', voiceHint: 'male', text: 'It is 110 pounds total, including studio lighting access. Bring a tripod for Week 3 onwards, and park in the rear courtyard free.' }
      ],
      questions: [
        { id: 'lco1', prompt: '1. Course Selected (ONE WORD):', answer: ['photography', 'digital photography'], explain: 'She chose digital photography over pottery.' },
        { id: 'lco2', prompt: '2. Course Duration (NUMBER of weeks):', answer: ['8'], explain: 'Runs for 8 weeks.' },
        { id: 'lco3', prompt: '3. Total Course Fee (£ NUMBER):', answer: ['110', '£110'], explain: 'Total tuition is £110.' },
        { id: 'lco4', prompt: '4. Equipment Needed From Week 3 (ONE WORD):', answer: ['tripod'], explain: 'Bring a tripod from Week 3.' }
      ]
    },

    /* --- PART 2 SETS (Public Monologues, Tours, Facilities: Map & MCQ) --- */
    {
      id: 'l_p2_museum', partLabel: 'Part 2 • Museum Floor Plan', title: 'National Maritime Museum Orientation',
      subtitle: 'Interactive Floor Plan — Listen to the curator & match pins A–F to the museum rooms!',
      bn: 'পার্ট ২: মিউজিয়াম গাইডের নির্দেশনা শুনে ফ্লোর প্ল্যানের A–F পিনে সঠিক কক্ষগুলো চিহ্নিত করুন।',
      type: 'map',
      startLabel: 'Museum Main Foyer (Start)',
      startPos: { x: 50, y: 88 },
      mapSvg: `
        <svg class="stage-svg" viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="National Maritime Museum Floor Plan">
          <defs>
            <linearGradient id="musBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0b172a"/>
              <stop offset="100%" stop-color="#132642"/>
            </linearGradient>
            <pattern id="musGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(56,189,248,0.08)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="960" height="540" fill="url(#musBg)"/>
          <rect width="960" height="540" fill="url(#musGrid)"/>
          <!-- Outer Museum Walls -->
          <rect x="65" y="42" width="830" height="456" rx="18" fill="#0f213a" stroke="#38bdf8" stroke-width="3" stroke-opacity="0.6"/>
          <!-- Central Grand Corridor & Rotunda -->
          <rect x="425" y="90" width="110" height="360" fill="#173052" stroke="rgba(148,163,184,0.28)" stroke-width="1.5"/>
          <circle cx="480" cy="270" r="68" fill="#1b3a63" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="480" y="266" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="700">GRAND</text>
          <text x="480" y="283" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="700">ROTUNDA</text>
          <!-- Top-Left Wing: Polar Hall (Icebreaker silhouette) -->
          <rect x="92" y="66" width="290" height="165" rx="12" fill="#162d4d" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="155,175 215,125 275,145 315,175" fill="rgba(56,189,248,0.2)" stroke="#7dd3fc" stroke-width="1.5"/>
          <text x="237" y="102" text-anchor="middle" fill="#93c5fd" font-size="12" font-weight="700">NORTH-WEST WING</text>
          <!-- Top-Right Wing: Rare Cartography Room (Map table) -->
          <rect x="578" y="66" width="290" height="165" rx="12" fill="#1c2742" stroke="#f59e0b" stroke-width="2"/>
          <rect x="655" y="122" width="136" height="72" rx="6" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="723" y="102" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="700">NORTH-EAST ARCHIVE</text>
          <!-- Middle-Left: Submarine Gallery (Hull shape) -->
          <rect x="92" y="255" width="275" height="125" rx="12" fill="#122b45" stroke="#22d3ee" stroke-width="2"/>
          <ellipse cx="230" cy="322" rx="76" ry="22" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="1.5"/>
          <rect x="218" y="290" width="24" height="14" rx="3" fill="rgba(34,211,238,0.3)"/>
          <text x="230" y="280" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700">WEST LOWER GALLERY</text>
          <!-- Middle-Right: Harbor View Cafe (Tables) -->
          <rect x="593" y="255" width="275" height="125" rx="12" fill="#172f46" stroke="#34d399" stroke-width="2"/>
          <circle cx="670" cy="325" r="14" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="1.5"/>
          <circle cx="730" cy="325" r="14" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="1.5"/>
          <circle cx="790" cy="325" r="14" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="1.5"/>
          <text x="730" y="280" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">EAST TERRACE</text>
          <!-- Bottom-Left: Information Kiosk -->
          <rect x="120" y="402" width="230" height="72" rx="10" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/>
          <text x="235" y="426" text-anchor="middle" fill="#c4b5fd" font-size="12" font-weight="700">SOUTH-WEST DESK</text>
          <!-- Bottom-Right: Maritime Gift Shop -->
          <rect x="610" y="402" width="230" height="72" rx="10" fill="#23253c" stroke="#f472b6" stroke-width="2"/>
          <text x="725" y="426" text-anchor="middle" fill="#f9a8d4" font-size="12" font-weight="700">SOUTH-EAST SHOP</text>
          <!-- Main Entrance Doors -->
          <rect x="410" y="490" width="140" height="14" rx="4" fill="#f59e0b"/>
        </svg>
      `,
      audioLines: [
        { speaker: 'Curator', voiceHint: 'female', text: 'Welcome to the National Maritime Museum! We are standing in the Museum Main Foyer at the south entrance, facing north toward the Grand Rotunda.' },
        { speaker: 'Curator', voiceHint: 'female', text: 'Right beside the entrance on your left—in the south-west corner—is the Information Kiosk, where families can collect free treasure-hunt booklets.' },
        { speaker: 'Curator', voiceHint: 'female', text: 'Moving up along the west side to the middle gallery, you will see the hull display of the Submarine Gallery, which reopens after restoration at 2 PM.' },
        { speaker: 'Curator', voiceHint: 'female', text: 'Continue to the north-west wing to experience our brand-new Polar Exploration Hall, complete with an interactive icebreaker simulator.' },
        { speaker: 'Curator', voiceHint: 'female', text: 'Cross the northern passage to the north-east archive, which houses the Rare Cartography Room—please remember no flash or camera photography is allowed there.' },
        { speaker: 'Curator', voiceHint: 'female', text: 'Heading south down the east terrace overlooking the docks, stop for refreshments at the Harbor View Cafe.' },
        { speaker: 'Curator', voiceHint: 'female', text: 'Finally, in the south-east corner before you exit, browse nautical books and souvenirs at the Maritime Gift Shop.' }
      ],
      mapPins: [
        { code: 'A', x: 25, y: 27, correctLandmark: 'Polar Exploration Hall', hint: 'North-West wing with icebreaker simulator' },
        { code: 'B', x: 75, y: 27, correctLandmark: 'Rare Cartography Room', hint: 'North-East archive (no photography)' },
        { code: 'C', x: 24, y: 59, correctLandmark: 'Submarine Gallery', hint: 'West lower gallery with submarine hull' },
        { code: 'D', x: 76, y: 59, correctLandmark: 'Harbor View Cafe', hint: 'East terrace cafe with round tables' },
        { code: 'E', x: 24, y: 81, correctLandmark: 'Information Kiosk', hint: 'South-West desk beside main foyer' },
        { code: 'F', x: 75, y: 81, correctLandmark: 'Maritime Gift Shop', hint: 'South-East shop near the exit' }
      ],
      landmarks: [
        'Polar Exploration Hall',
        'Rare Cartography Room',
        'Submarine Gallery',
        'Harbor View Cafe',
        'Information Kiosk',
        'Maritime Gift Shop'
      ]
    },
    {
      id: 'l_p2_fest', partLabel: 'Part 2 • Festival Site Map', title: 'Greenway Autumn Eco-Festival Briefing',
      subtitle: 'Interactive Site Map — Follow the organizer’s briefing & place pins A–F on the meadow!',
      bn: 'পার্ট ২: ফেস্টিভ্যাল অর্গানাইজারের কথা শুনে গ্রিনওয়ে সাইট ম্যাপের A–F পিনগুলো মিলিয়ে নিন।',
      type: 'map',
      startLabel: 'Shuttle Drop-Off Gate (Start)',
      startPos: { x: 50, y: 88 },
      mapSvg: `
        <svg class="stage-svg" viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Greenway Autumn Eco-Festival Site Map">
          <defs>
            <linearGradient id="festBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0a1f1c"/>
              <stop offset="100%" stop-color="#102a23"/>
            </linearGradient>
          </defs>
          <rect width="960" height="540" fill="url(#festBg)"/>
          <!-- Meadow Paths -->
          <path d="M 480 480 L 480 120 M 180 280 L 780 280" stroke="#334155" stroke-width="28" stroke-linecap="round"/>
          <path d="M 480 480 L 480 120 M 180 280 L 780 280" stroke="#64748b" stroke-width="2" stroke-dasharray="10 8"/>
          <!-- Central Lawn Circle -->
          <circle cx="480" cy="280" r="56" fill="#143d32" stroke="#10b981" stroke-width="2.5"/>
          <text x="480" y="284" text-anchor="middle" fill="#a7f3d0" font-size="12" font-weight="700">CENTRAL LAWN</text>
          <!-- North-Center/West: Solar Concert Stage -->
          <rect x="115" y="62" width="250" height="135" rx="16" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
          <path d="M 175 155 Q 240 105 305 155 Z" fill="rgba(245,158,11,0.28)" stroke="#fbbf24" stroke-width="1.5"/>
          <text x="240" y="92" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700">NORTH-WEST STAGE</text>
          <!-- North-East: Woodland Craft Trail -->
          <rect x="595" y="62" width="250" height="135" rx="16" fill="#132e26" stroke="#34d399" stroke-width="2.5"/>
          <circle cx="660" cy="145" r="20" fill="rgba(52,211,153,0.22)"/>
          <circle cx="720" cy="130" r="24" fill="rgba(52,211,153,0.22)"/>
          <circle cx="780" cy="148" r="18" fill="rgba(52,211,153,0.22)"/>
          <text x="720" y="92" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">NORTH-EAST WOODS</text>
          <!-- Mid-West: Compostable Food Court -->
          <rect x="95" y="230" width="235" height="105" rx="14" fill="#1e2538" stroke="#fb7185" stroke-width="2"/>
          <text x="212" y="262" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="700">WEST FOOD STALLS</text>
          <!-- Mid-East: Recycling & Zero-Waste Hub -->
          <rect x="630" y="230" width="235" height="105" rx="14" fill="#132b3a" stroke="#38bdf8" stroke-width="2"/>
          <text x="747" y="262" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700">EAST ECO HUB</text>
          <!-- South-West: Accessible Parking Zone -->
          <rect x="115" y="380" width="250" height="100" rx="14" fill="#1e293b" stroke="#818cf8" stroke-width="2"/>
          <text x="240" y="408" text-anchor="middle" fill="#c7d2fe" font-size="12" font-weight="700">SOUTH-WEST LOT</text>
          <!-- South-East: Cup Deposit & Info Tent -->
          <rect x="595" y="380" width="250" height="100" rx="14" fill="#1f2937" stroke="#2dd4bf" stroke-width="2"/>
          <text x="720" y="408" text-anchor="middle" fill="#99f6e4" font-size="12" font-weight="700">SOUTH-EAST TENT</text>
          <!-- Shuttle Drop-Off -->
          <rect x="405" y="484" width="150" height="16" rx="5" fill="#f59e0b"/>
        </svg>
      `,
      audioLines: [
        { speaker: 'Organizer', voiceHint: 'male', text: 'Welcome volunteers to Greenway Meadow! Everyone arrives at the Shuttle Drop-Off Gate at the bottom center of the site map.' },
        { speaker: 'Organizer', voiceHint: 'male', text: 'Immediately to your left in the south-west lot is the Accessible Parking Zone, reserved exclusively for disabled badge holders.' },
        { speaker: 'Organizer', voiceHint: 'male', text: 'On the opposite side, in the south-east tent right near the gate, is the Cup Deposit & Info Tent where visitors pay a refundable 2-pound deposit for reusable cups.' },
        { speaker: 'Organizer', voiceHint: 'male', text: 'Walking up the western path, you will smell the Compostable Food Court—all stalls here serve strictly in zero-plastic bowls.' },
        { speaker: 'Organizer', voiceHint: 'male', text: 'Further north in the north-west corner sits our Solar Concert Stage, where Saturday’s headline show now starts at 4:30 PM.' },
        { speaker: 'Organizer', voiceHint: 'male', text: 'Across on the east side beside the central lawn is the Recycling & Zero-Waste Hub for sorting compost and glass.' },
        { speaker: 'Organizer', voiceHint: 'male', text: 'Finally, in the shady north-east woods, families can enjoy nature workshops along the Woodland Craft Trail.' }
      ],
      mapPins: [
        { code: 'A', x: 25, y: 24, correctLandmark: 'Solar Concert Stage', hint: 'North-West acoustic shell stage' },
        { code: 'B', x: 75, y: 24, correctLandmark: 'Woodland Craft Trail', hint: 'North-East shaded trees area' },
        { code: 'C', x: 22, y: 52, correctLandmark: 'Compostable Food Court', hint: 'West food stalls' },
        { code: 'D', x: 78, y: 52, correctLandmark: 'Recycling & Zero-Waste Hub', hint: 'East eco sorting hub' },
        { code: 'E', x: 25, y: 80, correctLandmark: 'Accessible Parking Zone', hint: 'South-West reserved parking lot' },
        { code: 'F', x: 75, y: 80, correctLandmark: 'Cup Deposit & Info Tent', hint: 'South-East tent near shuttle gate' }
      ],
      landmarks: [
        'Solar Concert Stage',
        'Woodland Craft Trail',
        'Compostable Food Court',
        'Recycling & Zero-Waste Hub',
        'Accessible Parking Zone',
        'Cup Deposit & Info Tent'
      ]
    },
    {
      id: 'l_p2_bike', partLabel: 'Part 2 • City Scheme', title: 'MetroCycle Smart Bike-Sharing Launch',
      subtitle: 'Multiple Choice — Pricing tiers, docking stations & safety.',
      bn: 'পার্ট ২: স্মার্ট বাইক-শেয়ারিং সিস্টেমের অডিও ব্রিফিং।',
      type: 'mcq',
      audioLines: [
        { speaker: 'Spokesperson', voiceHint: 'female', text: 'Starting Monday, MetroCycle expands to 120 solar-powered docking stations across the city. The first 30 minutes of any single ride are completely free for annual pass holders.' },
        { speaker: 'Spokesperson', voiceHint: 'female', text: 'Unlike older bikes, our new blue-frame e-bikes provide pedal assistance up to 25 kilometers per hour, making steep hill commutes effortless.' },
        { speaker: 'Spokesperson', voiceHint: 'female', text: 'If your destination dock is full, simply tap your card at the kiosk to receive an automatic 15-minute extension so you can ride to the nearest open bay without extra charges.' }
      ],
      questions: [
        { id: 'lb1', prompt: '1. How long is a free ride for annual pass holders?', options: ['15 minutes', '30 minutes', '60 minutes'], correct: 1, explain: 'First 30 minutes of any single ride are free.' },
        { id: 'lb2', prompt: '2. What distinguishes the new blue-frame bikes?', options: ['They fold into backpacks', 'Electric pedal assistance up to 25 km/h', 'Built-in rain umbrellas'], correct: 1, explain: 'Provide pedal assistance up to 25 km/h.' },
        { id: 'lb3', prompt: '3. What should riders do if a docking station is full?', options: ['Leave the bike locked to a lamppost', 'Tap card at kiosk for a free 15-min extension', 'Call customer service to cancel pass'], correct: 1, explain: 'Tap card at kiosk for an automatic 15-minute extension.' }
      ]
    },
    {
      id: 'l_p2_library', partLabel: 'Part 2 • Induction Talk', title: 'University Media Lab & Podcast Studio',
      subtitle: 'Form Completion — Equipment loans & booking limits.',
      bn: 'পার্ট ২: ইউনিভার্সিটি মিডিয়া ল্যাব ও পডকাস্ট স্টুডিওর নিয়মাবলি।',
      type: 'form',
      audioLines: [
        { speaker: 'Manager', voiceHint: 'male', text: 'Welcome to the Media Innovation Lab on the fourth floor. Students can borrow DSLR cameras and wireless microphones for up to 48 hours at no cost.' },
        { speaker: 'Manager', voiceHint: 'male', text: 'Our soundproof Podcast Booths must be booked online at least 24 hours ahead. Late equipment returns incur a fine of 5 pounds per day.' },
        { speaker: 'Manager', voiceHint: 'male', text: 'Need editing help? Drop-in workshops on audio mastering run every Wednesday afternoon in Room 412.' }
      ],
      questions: [
        { id: 'lml1', prompt: '1. Maximum Free Equipment Loan Period (NUMBER of hours):', answer: ['48'], explain: 'Borrow cameras & mics for up to 48 hours.' },
        { id: 'lml2', prompt: '2. Daily Late Return Fine (£ NUMBER):', answer: ['5', '£5'], explain: 'Fine is £5 per day.' },
        { id: 'lml3', prompt: '3. Editing Workshop Room Number:', answer: ['412'], explain: 'Held every Wednesday in Room 412.' }
      ]
    },

    /* --- PART 3 SETS (Academic Discussions: MCQ) --- */
    {
      id: 'l_p3_sleep', partLabel: 'Part 3 • Psychology Seminar', title: 'Adolescent Sleep & School Start Times',
      subtitle: 'Multiple Choice — Track student opinions & research flaws.',
      bn: 'পার্ট ৩: দুজন শিক্ষার্থী ও টিউটরের সাইকোলজি রিসার্চ আলোচনা।',
      type: 'mcq',
      audioLines: [
        { speaker: 'Maya', voiceHint: 'female', text: 'Dr. Evans, I reviewed the Seattle study showing teenagers gained 34 extra minutes of sleep when high school started at 8:45 AM instead of 7:50 AM.' },
        { speaker: 'Noah', voiceHint: 'male', text: 'True, their biology grades rose by 4.5 percent too. Though I was skeptical about the small sample size—only two schools participated.' },
        { speaker: 'Tutor', voiceHint: 'male', text: 'Valid critique, Noah. For your own pilot survey, make sure you control for weekend screen time, otherwise critics will blame phones rather than early bells.' },
        { speaker: 'Maya', voiceHint: 'female', text: 'Good point! Let us ask participants to wear sleep-tracking wristbands rather than relying purely on memory diaries, since self-reports are notoriously inaccurate.' }
      ],
      questions: [
        { id: 'ls1', prompt: '1. What limitation did Noah notice in the Seattle school study?', options: ['It ignored biology grades', 'Only two schools participated', 'Students refused to wear trackers'], correct: 1, explain: 'Noah criticized the small sample size (only two schools).' },
        { id: 'ls2', prompt: '2. What variable did the tutor warn them to control for?', options: ['Caffeine intake', 'Weekend screen time', 'Bus commute distance'], correct: 1, explain: 'Control for weekend screen time.' },
        { id: 'ls3', prompt: '3. Why does Maya prefer wristbands over sleep diaries?', options: ['Wristbands are cheaper', 'Self-reported memory diaries are inaccurate', 'Teachers requested wristbands'], correct: 1, explain: 'Self-reports are notoriously inaccurate.' }
      ]
    },
    {
      id: 'l_p3_plastic', partLabel: 'Part 3 • Chemistry Lab', title: 'Seaweed-Based Bioplastic Packaging',
      subtitle: 'Multiple Choice — Lab results, failures & next steps.',
      bn: 'পার্ট ৩: সিউইড বায়োপ্লাস্টিক প্রজেক্ট নিয়ে একাডেমিক আলোচনা।',
      type: 'mcq',
      audioLines: [
        { speaker: 'Sara', voiceHint: 'female', text: 'Our first batch of kelp bioplastic dissolved in soil within six weeks, which beat commercial starch bags!' },
        { speaker: 'Ben', voiceHint: 'male', text: 'Yeah, the biodegradability is brilliant, but the tensile strength failed when we packed damp vegetables—the film tore right along the seam.' },
        { speaker: 'Sara', voiceHint: 'female', text: 'I read a Danish journal article suggesting that adding two percent natural beeswax dramatically improves moisture resistance without slowing decomposition.' },
        { speaker: 'Ben', voiceHint: 'male', text: 'Let us test the beeswax blend tomorrow before we draft our conference poster.' }
      ],
      questions: [
        { id: 'lp1', prompt: '1. What problem occurred during testing with damp vegetables?', options: ['The film changed color', 'The bioplastic tore along the seam', 'It took two years to decompose'], correct: 1, explain: 'Tensile strength failed and tore along the seam.' },
        { id: 'lp2', prompt: '2. What additive does Sara propose to improve moisture resistance?', options: ['Synthetic resin', 'Two percent natural beeswax', 'Corn starch'], correct: 1, explain: 'Adding 2% natural beeswax from a Danish study.' },
        { id: 'lp3', prompt: '3. What will they finish AFTER testing the new blend?', options: ['Apply for a patent', 'Draft their conference poster', 'Launch an online store'], correct: 1, explain: 'Test tomorrow before drafting the conference poster.' }
      ]
    },
    {
      id: 'l_p3_music', partLabel: 'Part 3 • Cognitive Science', title: 'Background Music & Deep Study Focus',
      subtitle: 'Multiple Choice — Compare lyrical vs instrumental music findings.',
      bn: 'পার্ট ৩: পড়াশোনায় মিউজিকের প্রভাব নিয়ে রিসার্চ আলোচনা।',
      type: 'mcq',
      audioLines: [
        { speaker: 'Aisha', voiceHint: 'female', text: 'I used to think lo-fi beats helped everyone read faster, but our experiment showed complete silence still beat music on complex reading comprehension.' },
        { speaker: 'Tom', voiceHint: 'male', text: 'Wait—silence only won for complex reading! During repetitive math drills, instrumental baroque music actually boosted mood and speed.' },
        { speaker: 'Aisha', voiceHint: 'female', text: 'Right, whereas pop songs with lyrics tanked performance across EVERY task because vocal lyrics compete directly with our brain’s verbal working memory.' }
      ],
      questions: [
        { id: 'lmu1', prompt: '1. Which condition yielded the best results for complex reading?', options: ['Complete silence', 'Lo-fi hip-hop', 'Pop music with lyrics'], correct: 0, explain: 'Complete silence beat music on complex reading.' },
        { id: 'lmu2', prompt: '2. When did instrumental baroque music help participants?', options: ['Essay writing', 'Repetitive math drills', 'Listening exams'], correct: 1, explain: 'Boosted mood and speed during repetitive math drills.' },
        { id: 'lmu3', prompt: '3. Why did lyrical songs harm performance across all tasks?', options: ['They were played too loudly', 'Lyrics compete with verbal working memory', 'Students disliked the genre'], correct: 1, explain: 'Vocal lyrics compete directly with verbal working memory.' }
      ]
    },
    {
      id: 'l_p3_arch', partLabel: 'Part 3 • Architecture', title: 'Timber Skyscrapers & Fire Safety Myths',
      subtitle: 'Multiple Choice — Engineering perceptions & carbon storage.',
      bn: 'পার্ট ৩: ক্রস-ল্যামিনেটেড টিম্বার বিল্ডিং নিয়ে স্টুডেন্ট ডিসকাশন।',
      type: 'mcq',
      audioLines: [
        { speaker: 'Elena', voiceHint: 'female', text: 'When we presented cross-laminated timber towers, half the audience assumed wooden skyscrapers were fire hazards!' },
        { speaker: 'Sam', voiceHint: 'male', text: 'I know! Yet lab tests show thick engineered timber chars on the outside, creating an insulating carbon layer that actually protects the inner structural core longer than unprotected steel.' },
        { speaker: 'Elena', voiceHint: 'female', text: 'And steel production emits huge CO2, while sustainably harvested timber locks carbon inside the building for decades. Our only real hurdle in the presentation is addressing local building-code limits on height.' }
      ],
      questions: [
        { id: 'la1', prompt: '1. Why does thick engineered timber resist structural collapse in fires?', options: ['It is soaked in saltwater', 'An outer char layer insulates the inner core', 'It never catches fire at any temperature'], correct: 1, explain: 'Outer charring creates an insulating carbon layer.' },
        { id: 'la2', prompt: '2. What is the main practical hurdle Elena highlights?', options: ['Shortage of architects', 'Local building-code height restrictions', 'Lack of forest timber globally'], correct: 1, explain: 'Local building-code limits on height.' }
      ]
    },

    /* --- PART 4 SETS (Academic Lectures: ONE WORD Note Completion) --- */
    {
      id: 'l_p4_bees', partLabel: 'Part 4 • Ecology Lecture', title: 'Honeybee Waggle Dance & Urban Corridors',
      subtitle: 'Lecture Note Completion (ONE WORD ONLY) — Follow academic signposting.',
      bn: 'পার্ট ৪: মৌমাছির যোগাযোগ ব্যবস্থা নিয়ে লেকচার নোট পূরণ।',
      type: 'form',
      audioLines: [
        { speaker: 'Lecturer', voiceHint: 'female', text: 'Good morning. Today we explore how honeybees communicate food locations through the remarkable figure-eight movement called the waggle dance.' },
        { speaker: 'Lecturer', voiceHint: 'female', text: 'The angle of the bee’s dance relative to vertical indicates the exact direction of flowers in relation to the sun, while the duration of the waggle signals distance.' },
        { speaker: 'Lecturer', voiceHint: 'female', text: 'Surprisingly, urban rooftop gardens often support healthier bee colonies than rural farmland, largely because cities use far fewer chemical pesticides.' },
        { speaker: 'Lecturer', voiceHint: 'female', text: 'To help pollinators thrive, ecologists in Oslo created the world’s first bee highway—a connected chain of flower-filled balconies and green roofs.' }
      ],
      questions: [
        { id: 'lb4_1', prompt: '1. Dance angle indicates flower direction relative to the ____ (ONE WORD):', answer: ['sun'], explain: 'Direction relative to the sun.' },
        { id: 'lb4_2', prompt: '2. Waggle duration communicates ____ to the food source (ONE WORD):', answer: ['distance'], explain: 'Duration signals distance.' },
        { id: 'lb4_3', prompt: '3. Cities are often safer for bees because they use fewer ____ (ONE WORD):', answer: ['pesticides', 'pesticide'], explain: 'Far fewer chemical pesticides.' },
        { id: 'lb4_4', prompt: '4. The world’s first "bee highway" was created in ____ (CITY NAME):', answer: ['oslo'], explain: 'Created by ecologists in Oslo.' }
      ]
    },
    {
      id: 'l_p4_silk', partLabel: 'Part 4 • History Lecture', title: 'The Silk Road & Cultural Exchange',
      subtitle: 'Lecture Note Completion (ONE WORD ONLY).',
      bn: 'পার্ট ৪: সিল্ক রোড ইতিহাস লেকচার নোট পূরণ।',
      type: 'form',
      audioLines: [
        { speaker: 'Professor', voiceHint: 'male', text: 'Contrary to its romantic name, the ancient Silk Road was not a single paved highway, but a shifting network of caravan routes linking China with the Mediterranean.' },
        { speaker: 'Professor', voiceHint: 'male', text: 'Merchants rarely traveled the entire length; instead, goods passed through relay oasis towns such as Samarkand, guarded by fortified roadside inns known as caravanserais.' },
        { speaker: 'Professor', voiceHint: 'male', text: 'Even more influential than luxury textiles or spices was the westward spread of papermaking technology, which later fueled the European Renaissance.' },
        { speaker: 'Professor', voiceHint: 'male', text: 'Overland trade eventually declined in the fifteenth century as improved ocean navigation made maritime spice routes faster and cheaper.' }
      ],
      questions: [
        { id: 'ls4_1', prompt: '1. The Silk Road linked China with the ____ (ONE WORD):', answer: ['mediterranean'], explain: 'Linked China with the Mediterranean.' },
        { id: 'ls4_2', prompt: '2. Fortified roadside inns for merchants were called ____ (ONE WORD):', answer: ['caravanserais', 'caravanserai'], explain: 'Known as caravanserais.' },
        { id: 'ls4_3', prompt: '3. The spread of ____ technology helped spark the Renaissance (ONE WORD):', answer: ['papermaking', 'paper'], explain: 'Westward spread of papermaking technology.' },
        { id: 'ls4_4', prompt: '4. Overland routes declined as faster ____ routes expanded (ONE WORD):', answer: ['maritime', 'ocean'], explain: 'Maritime spice routes became faster and cheaper.' }
      ]
    },
    {
      id: 'l_p4_fungi', partLabel: 'Part 4 • Biology Lecture', title: 'Mycorrhizal Networks: The Wood Wide Web',
      subtitle: 'Lecture Note Completion (ONE WORD ONLY).',
      bn: 'পার্ট ৪: বনের গাছগুলোর নিচের ফাঙ্গাল নেটওয়ার্ক নিয়ে একাডেমিক লেকচার।',
      type: 'form',
      audioLines: [
        { speaker: 'Lecturer', voiceHint: 'female', text: 'Beneath every forest floor lies an invisible fungal internet known as a mycorrhizal network. Microscopic fungal threads attach to tree roots in a mutually beneficial trade.' },
        { speaker: 'Lecturer', voiceHint: 'female', text: 'Trees supply the fungi with up to thirty percent of the carbon sugars they produce via photosynthesis; in return, the fungi deliver scarce soil phosphorus and nitrogen.' },
        { speaker: 'Lecturer', voiceHint: 'female', text: 'Remarkably, older "mother trees" channel extra nutrients through these fungal filaments to shaded seedlings struggling to reach sunlight.' },
        { speaker: 'Lecturer', voiceHint: 'female', text: 'When insects attack one pine tree, chemical warning signals travel underground so neighboring trees can rapidly synthesize defensive enzymes.' }
      ],
      questions: [
        { id: 'lf4_1', prompt: '1. Trees share up to 30% of their ____ sugars with fungi (ONE WORD):', answer: ['carbon'], explain: 'Carbon sugars produced via photosynthesis.' },
        { id: 'lf4_2', prompt: '2. Older "mother trees" send nutrients to shaded ____ (ONE WORD):', answer: ['seedlings', 'seedling'], explain: 'Channel extra nutrients to shaded seedlings.' },
        { id: 'lf4_3', prompt: '3. Underground warning signals prompt neighbors to produce defensive ____ (ONE WORD):', answer: ['enzymes', 'enzyme'], explain: 'Rapidly synthesize defensive enzymes.' }
      ]
    },
    {
      id: 'l_p4_desal', partLabel: 'Part 4 • Engineering Lecture', title: 'Solar Desalination & Brine Mining',
      subtitle: 'Lecture Note Completion (ONE WORD ONLY).',
      bn: 'পার্ট ৪: সমুদ্রের পানি লবণমুক্ত করার আধুনিক প্রযুক্তি।',
      type: 'form',
      audioLines: [
        { speaker: 'Professor', voiceHint: 'male', text: 'As freshwater aquifers shrink across arid coastlines, desalination plants now supply drinking water to over 300 million people globally.' },
        { speaker: 'Professor', voiceHint: 'male', text: 'Most modern plants use reverse osmosis—forcing seawater at immense pressure through ultra-fine polymer membranes that block salt ions.' },
        { speaker: 'Professor', voiceHint: 'male', text: 'Historically, desalination faced two criticisms: high fossil-fuel consumption and toxic concentrated salt waste called brine pumped back onto the seabed.' },
        { speaker: 'Professor', voiceHint: 'male', text: 'New circular engineering turns waste into profit by extracting valuable magnesium and lithium directly from brine before safe discharge.' }
      ],
      questions: [
        { id: 'ld4_1', prompt: '1. Reverse osmosis pushes seawater through ultra-fine ____ (ONE WORD):', answer: ['membranes', 'membrane'], explain: 'Polymer membranes that block salt ions.' },
        { id: 'ld4_2', prompt: '2. Concentrated salt byproduct discharged into oceans is called ____ (ONE WORD):', answer: ['brine'], explain: 'Concentrated salt waste called brine.' },
        { id: 'ld4_3', prompt: '3. Engineers now extract magnesium and ____ from waste brine (ONE WORD):', answer: ['lithium'], explain: 'Extracting valuable magnesium and lithium.' }
      ]
    }
  ];

  window.IELTSData.LISTENING_PARTS.push(...extraListening);
})();

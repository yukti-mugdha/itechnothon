export type EventCategory = "cultural" | "technical" | "non-technical";

export interface SeedEvent {
  slug: string;
  title: string;
  subtitle: string | null;
  category: EventCategory;
  event_type: string;
  timing: string;
  description: string;
  rules: string[];
  min_team_size: number;
  max_team_size: number;
  requires_cc_code: boolean;
  display_order: number;
}

export interface GeneralRuleSection {
  id: string;
  title: string;
  code: string;
  content: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  qualification: string;
  experience: string;
  wittyTag: string;
  codeName: string;
}

export interface CoreTeamEntry {
  id: string;
  teamName: string;
  members: string;
  wittyTag: string;
  district: string;
}

export const BRAND = {
  collegeName: "SOPHIA COLLEGE FOR WOMEN",
  collegeSubtitle: "(Empowered Autonomous)",
  festName: "I-TECHNOTHON207",
  presentedBy: "Department of BSc-IT",
  themeName: "The Vice City",
  contactEmail: "eventsitechnothon2025@gmail.com",
  registrationNote:
    "Registration is allowed on the spot too. Registration will close at 12PM.",
  festDateNote: "To be announced by the organisers.",
  venueNote: "To be announced by the organisers.",
} as const;

export const ABOUT_SECTION = {
  heading: "What is I-TECHNOTHON?",
  paragraphs: [
    "I-Technothon is the annual intercollegiate tech fest of the Department of BSc-IT, Sophia College for Women (Autonomous), a vibrant celebration of technology, creativity and innovation. The fest brings together young tech enthusiasts to compete, collaborate and showcase their skills through exciting technical events, interactive activities and cultural engagements. It provides a dynamic platform for students to explore new ideas, sharpen their abilities and challenge their potential.",
    "With an atmosphere driven by enthusiasm, teamwork and excellence, I-Technothon encourages participants to think beyond boundaries and connect with like-minded innovators, making it a truly memorable and enriching experience.",
  ],
} as const;

export const THEME_SECTION = {
  heading: "THE VICE CITY",
  paragraphs: [
    "Welcome to Vice CITY, an open-world tech event where high-stakes street energy meets next-generation engineering.",
    "Forget rigid schedules and passive auditorium talks. Inspired by the sprawling, neon-lit chaos of Grand Theft Auto, this event turns the venue into an interactive digital metropolis. Attendees don't just watch from the sidelines — they roam the map, unlock hidden challenges, test experimental hardware, and build under pressure.",
    "From AI simulation labs and real-time graphics showcases to late-night coding battles and live demo showdowns, every district offers a different mission. Whether you're here to ship code, explore virtual worlds, or connect with fellow builders, step onto the grid and make your mark...........",
  ],
} as const;

export const SEED_EVENTS: SeedEvent[] = [
  // CULTURAL EVENTS
  {
    slug: "house-of-vogue",
    title: "HOUSE OF VOGUE",
    subtitle: null,
    category: "cultural",
    event_type: "Fashion show",
    timing: "To be announced by the organisers.",
    description:
      "What if fashion could bring the world of GTA to life? House of Walk is a fashion show inspired by the bold and diverse universe of Grand Theft Auto, where creativity and confidence take centre stage. Participants will bring their own interpretation of the GTA world through unique outfits, styling, music, and coordinated ramp walks. From elegant and glamorous to traditional, futuristic, and edgy, every fashion style has a place on this runway. The event celebrates individuality, teamwork, and self-expression while giving students a platform to showcase their talent.\nOwn the runway, define your style, and rule the city!",
    rules: [
      "Each team must have 1–6 participants, with outfits and performances aligned with the theme “gta city.”",
      "Participants must maintain appropriate attire and decorum. Music tracks must be submitted before the deadline.",
      "Props must be safe; hazardous materials and dangerous stunts are strictly prohibited. Teams must adhere to the allotted performance time.",
      "Judging will be based on creativity, styling, theme interpretation, confidence, and coordination. Any misconduct may lead to disqualification.",
      "The judges’ decision will be final, and the organising committee reserves the right to make final decisions regarding event conduct.",
    ],
    min_team_size: 1,
    max_team_size: 6,
    requires_cc_code: false,
    display_order: 1,
  },
  {
    slug: "the-beatdown",
    title: "THE BEATDOWN",
    subtitle: null,
    category: "cultural",
    event_type: "Dance",
    timing: "Each performance: 2–3 minutes.",
    description:
      "Where the beats hit hard, the city never sleeps, and the only language is movement! Beatdown brings the world of GTA to life, where iconic moves meet fresh trends and every beat sets the streets on fire. From Bollywood bangers and retro classics to hip-hop, freestyle, and unexpected fusion, it’s time to bring your own style to the dance floor. No rules, no limits — just raw talent, unstoppable energy, and unforgettable moments. Because in the world of GTA, we don’t just follow the rhythm, we own the streets! 🔥",
    rules: [
      "Both solo and group performances are allowed, with a maximum of 8 members per group.",
      "Each performance must be 2–3 minutes. Exceeding the time limit may result in penalties or mark deductions.",
      "Final songs/music tracks must be submitted before the specified deadline. All songs and lyrics must be decent, appropriate, and suitable for a college audience; explicit or offensive content is prohibited.",
      "Costumes must be decent and appropriate for a college cultural event. All props and additional items must be declared and approved by the organising team in advance.",
      "Participants are encouraged to showcase creativity, originality, and unique dance styles. The organising team reserves the right to reject inappropriate attire or unapproved props.",
    ],
    min_team_size: 1,
    max_team_size: 8,
    requires_cc_code: false,
    display_order: 2,
  },
  {
    slug: "cut-to-create",
    title: "CUT TO CREATE",
    subtitle: null,
    category: "cultural",
    event_type: "Short film",
    timing: "Film duration: Maximum 5 minutes (created during the event).",
    description:
      "An arena for storytellers to bring the world of GTA to life, transforming ordinary scenarios into extraordinary cinema through thrilling narratives, unexpected twists, and untold stories. Every film takes viewers on a journey through a world of crime, ambition, and endless possibilities.",
    rules: [
      "Each team must consist of exactly 2 participants, and the film must reflect the theme “The gta city\".",
      "The story and concept must be original. The film must not exceed 5 minutes.",
      "Music, background scores, dialogues, and voiceovers are permitted.",
      "The entire film must be created and submitted during the event.",
      "Judging will be based on creativity, storytelling, acting, and overall presentation. The judges’ decision will be final.",
    ],
    min_team_size: 2,
    max_team_size: 2,
    requires_cc_code: false,
    display_order: 3,
  },
  {
    slug: "wildcard-arena",
    title: "WILDCARD ARENA",
    subtitle: null,
    category: "cultural",
    event_type: "Talent show",
    timing: "Performance duration: 2–3 minutes.",
    description:
      "Where creativity takes the spotlight, the energy is unstoppable, and every talent makes its mark! Wildcard ARENA brings the world of GTA to life, where bold expressions meet unexpected surprises and individuality takes centre stage. From soulful melodies and comedy to mimicry, poetry, and unique performances, it’s time to break the routine and show what you’ve got. No labels, no limits — just raw talent, fearless confidence, and unforgettable moments. Because in the world of GTA, everyone has a story and it’s your time to shine! 🔥",
    rules: [
      "Solo and group performances are allowed (maximum 4 members). Dance is not permitted.",
      "Any talent is welcome, including singing, music, mimicry, comedy, poetry, magic, and art.",
      "Performance duration must be 2–3 minutes. Time violations may attract mark deductions.",
      "Content, costumes, and props must be appropriate for a college audience. Props and special equipment require prior approval.",
      "Music and video tracks must be submitted before the deadline. Judges’ decisions are final and binding.",
    ],
    min_team_size: 1,
    max_team_size: 4,
    requires_cc_code: false,
    display_order: 4,
  },
  {
    slug: "dot-and-destiny",
    title: "DOT AND DESTINY",
    subtitle: null,
    category: "cultural",
    event_type: "Mandala",
    timing: "To be announced by the organisers.",
    description:
      "Every masterpiece begins with a single dot, but the journey is yours to create! DOTS & DESTINY brings the creative world of GTA to life, where imagination meets precision and tiny details create extraordinary designs. Connect the dots, explore unique patterns, and transform a blank canvas into your own masterpiece.\nNo limits, no rules — just creativity, imagination, and endless possibilities!",
    rules: [
      "This is an individual event. Participants must create their own artwork and bring their required art materials.",
      "Artwork must use dots, patterns, and dot-based techniques, reflecting the theme “The Gta City.”",
      "Artwork must be original and completed during the event within the allotted time. Pre-made or copied designs are prohibited.",
      "Participants may experiment with different styles but must not seek assistance or interfere with others' work.",
      "Judging will be based on creativity, originality, precision, detailing, presentation, and theme relevance. Rule violations may lead to disqualification. Judges’ decisions are final and binding.",
    ],
    min_team_size: 1,
    max_team_size: 1,
    requires_cc_code: false,
    display_order: 5,
  },
  {
    slug: "class-of-conviction",
    title: "CLASS OF CONVICTION",
    subtitle: "THE CITY COURTROOM – YOUR VOICE. YOUR VERDICT.",
    category: "cultural",
    event_type: "Debate",
    timing: "30 seconds preparation | 5-minute debate round.",
    description:
      "Step into the streets of GTA, where every voice has a story and every opinion can spark a showdown. CLASS OF CONVICTION brings the city's biggest debates to the stage. Challenge opinions, defend your stance, and prove that words can be your strongest weapon.\nSpeak your truth. Win the city's respect!",
    rules: [
      "Solo Showdown: Individual participation only. Each participant must compete independently.",
      "Language & Topics: English only. Debate topics will be announced on the spot, so be ready for any challenge.",
      "Time & Preparation: Participants will get 30 seconds to prepare, followed by a 5-minute debate round.",
      "City Code of Conduct: Vulgar or offensive language, personal attacks, interruptions, and disrespectful behaviour are strictly prohibited. Mobile phones and electronic devices are not allowed during the event.",
      "Judgement & Fair Play: Participants will be judged on arguments, logic, rebuttals, fluency, confidence, clarity, and time management. Organisers' instructions must be followed. Judges' decisions are final, and rule violations may lead to disqualification.",
    ],
    min_team_size: 1,
    max_team_size: 1,
    requires_cc_code: false,
    display_order: 6,
  },

  // TECHNICAL EVENTS
  {
    slug: "city-lockdown",
    title: "CITY LOCKDOWN",
    subtitle: null,
    category: "technical",
    event_type: "Technical Escape Room",
    timing: "Time limit: To be announced by the organisers.",
    description:
      "Enter a digital escape room where every clue unlocks another level! Decode hidden messages, solve challenging puzzles, and crack the final code. Work together, think strategically, and escape before time runs out!",
    rules: [
      "Team Formation: Each team must consist of exactly two participants.",
      "Solve the Levels: Teams must complete a digital escape room with multiple levels. Solve each level’s puzzles and clues to progress.",
      "Record and Arrange Clues: Record the code, keyword, or message revealed at each level, then arrange them in the correct order to find the final solution.",
      "Time and Fair Play: Complete the challenge within the organisers’ announced time limit. Unauthorised tools, help from other teams, and attempts to tamper with the game are prohibited.",
      "Winner and Tie-Breaker: The team that completes all levels and submits the correct final message in the shortest time wins. A tie-breaker may be held if needed. Judges’ and coordinators’ decisions are final.",
    ],
    min_team_size: 2,
    max_team_size: 2,
    requires_cc_code: false,
    display_order: 7,
  },
  {
    slug: "miniverse",
    title: "MINIVERSE",
    subtitle: null,
    category: "technical",
    event_type: "Game Development",
    timing:
      "Each game round: 1–3 minutes | Rules explanation: 60 seconds | Demonstration: 2 minutes.",
    description:
      "MINIVERSE brings GTA-inspired creativity to life! Design exciting, unique games that challenge imagination and originality. Think big, play bold, and create your own game!",
    rules: [
      "Individual Participation: This is an individual event; teams are not allowed. Each participant will be provided with a PC to create a mini-game.",
      "Original Game: Each participant may submit one original game. It must have a clear objective, defined rules, and a way to win or complete it.",
      "Game Requirements: Each round must take 1–3 minutes to play, and a new player must be able to understand the rules within 60 seconds. Digital, puzzle, strategy, skill-based, and party games are allowed.",
      "Submission and Demonstration: Submit the game’s name, objective, materials or tools used, and written rules. Each participant gets 2 minutes to explain and demonstrate the game. Judges or designated players may test it.",
      "Fair Play and Judging: Copying existing games or another participant’s entry, or interfering with another participant’s presentation, is not allowed. Unsafe or unplayable games, or games that differ significantly from their submitted rules, may be disqualified. Judges’ decisions are final.",
    ],
    min_team_size: 1,
    max_team_size: 1,
    requires_cc_code: false,
    display_order: 8,
  },
  {
    slug: "webscape",
    title: "WEBSCAPE",
    subtitle: null,
    category: "technical",
    event_type: "Website Debugging",
    timing: "1 hour.",
    description:
      "Fix the glitches and restore the website before time runs out! Participants must identify bugs, debug code, and improve a broken website. The one who creates the most functional and polished website wins!",
    rules: [
      "Individual Event: Participants must compete independently. Collaboration or plagiarism may lead to disqualification.",
      "Starter Files and Time: Everyone will receive the same website files and have one hour to complete the task.",
      "Coding Tools: Participants may use any coding language to debug and improve the provided website. Internet access and AI tools are not permitted.",
      "Submission: Save and submit your final working website before the one-hour time limit ends.",
      "Judging: Entries will be judged on functionality, bugs fixed, design improvements, and adherence to the requirements. Using prohibited tools may lead to disqualification.",
    ],
    min_team_size: 1,
    max_team_size: 1,
    requires_cc_code: false,
    display_order: 9,
  },
  {
    slug: "pixelverse",
    title: "PIXELVERSE",
    subtitle: null,
    category: "technical",
    event_type: "Motion Graphics & Pixel Art",
    timing: "1 hour.",
    description:
      "Where creativity meets technology in the world of GTA! Create eye-catching animations and vibrant pixel art using colours, movement, and visual effects. Bring your ideas to life, one frame at a time!",
    rules: [
      "Individual Participation: PIXELVERSE is an individual event; team entries are not allowed.",
      "Theme and Format: Create a motion graphic, animation, or pixel art based on the official iTechnoThon theme, “Vice City.”",
      "Time Limit: Create and submit your work within the one-hour event.",
      "Original Work: All artwork must be created during the event. AI-generated content, plagiarism, and copying another participant’s work are prohibited.",
      "Judging: Entries will be judged on creativity, originality, theme relevance, visual appeal, and execution. Judges’ decisions are final; rule violations may lead to disqualification.",
    ],
    min_team_size: 1,
    max_team_size: 1,
    requires_cc_code: false,
    display_order: 10,
  },
  {
    slug: "innovate-x",
    title: "INNOVATE X",
    subtitle: null,
    category: "technical",
    event_type: "Project Display",
    timing: "Presentation time: At least 10 minutes per participant or team.",
    description:
      "Where creativity meets innovation in the streets of Los Santos! INNOVATE X gives participants a platform to showcase unique projects, present bold ideas, and turn imagination into reality. Celebrate originality, innovation, and out-of-the-box thinking in true GTA style!",
    rules: [
      "Eligibility: The event is open to students from all colleges. Participants must present a final-year project.",
      "Registration: Provide your name, college, year of study, and CC-code during registration, and mention them during your presentation.",
      "Presentation: Explain your original project for at least 10 minutes, including its concept, objectives, and functionality.",
      "Display Setup: Bring all materials and equipment needed to display and demonstrate your project. Keep your display area neat and organised.",
      "Event Conduct: Follow all instructions from the event coordinators and maintain discipline throughout the event.",
    ],
    min_team_size: 1,
    max_team_size: 4,
    requires_cc_code: true,
    display_order: 11,
  },
  {
    slug: "cipher-city",
    title: "CIPHER CITY",
    subtitle: null,
    category: "technical",
    event_type: "Binary Puzzle Challenge",
    timing: "2:00 PM – 3:00 PM | Puzzle time limit: To be announced by the organisers.",
    description:
      "Crack binary codes and rearrange scrambled words to reveal hidden messages. CIPHER CITY challenges teams to solve the puzzle against the clock. The fastest team to decode the correct sentence wins!",
    rules: [
      "Team Formation: Each team must have 2–4 participants. All teams will receive the same binary-to-letter chart.",
      "Decode and Arrange: Use the chart to convert the binary codes into letters, then arrange them to form the correct sentence.",
      "Time and Submission: Submit your final sentence before the puzzle time runs out. The team that submits the correct sentence in the shortest time wins.",
      "Fair Play: Mobile phones, calculators, internet access, help from other teams, and sharing answers are not allowed.",
      "Tie-Breaker and Judging: A bonus puzzle will decide any tie. The organisers’ decisions on answer correctness and scoring are final.",
    ],
    min_team_size: 2,
    max_team_size: 4,
    requires_cc_code: false,
    display_order: 12,
  },

  // NON-TECHNICAL EVENTS
  {
    slug: "whos-the-snitch",
    title: "WHO'S THE SNITCH?",
    subtitle: null,
    category: "non-technical",
    event_type: "Imposter Game",
    timing: "5 rounds.",
    description:
      "A GTA-inspired city is thrown into chaos after a major sabotage. One player is secretly responsible, hiding among the others. Gather clues, uncover the culprit, and trust no one. Can you solve the mystery before time runs out?",
    rules: [
      "Game Format: The game requires at least 10 participants and is played over five rounds.",
      "Role Assignment: Each participant receives a secret chip. Citizens receive identical chips, while imposters receive chips with a different name. Keep your role hidden.",
      "Discussion: Participants may exchange clues, ask questions, and observe one another to identify the imposters.",
      "Voting and Elimination: After each discussion, everyone votes for a suspected imposter. If an imposter is selected, they are eliminated; if a citizen is selected, that citizen is eliminated. The remaining players continue to the next round.",
      "Winning: The participants remaining at the end are declared winners according to their roles and the game’s final objective.",
    ],
    min_team_size: 1,
    max_team_size: 1,
    requires_cc_code: false,
    display_order: 13,
  },
  {
    slug: "the-outlaw-escape",
    title: "THE OUTLAW ESCAPE",
    subtitle: null,
    category: "non-technical",
    event_type: "Escape Room — Sector 404",
    timing: "To be announced by the organisers.",
    description:
      "Three players must escape a GTA-inspired city together. One is blindfolded, one cannot speak, and one cannot hear. Solve clues, overcome obstacles, and complete missions. The fastest team wins!",
    rules: ["Official rules are yet to be provided by the organisers."],
    min_team_size: 3,
    max_team_size: 3,
    requires_cc_code: false,
    display_order: 14,
  },
  {
    slug: "lenscape",
    title: "LENSCAPE",
    subtitle: null,
    category: "non-technical",
    event_type: "Photography",
    timing: "9:00 AM – 2:00 PM | Minimum event coverage: 2.5 hours.",
    description:
      "Capture the streets of Los Santos through your own lens! LENSCAPE challenges participants to explore the city's chaos, hidden corners, and unique moments. Turn ordinary scenes into extraordinary shots and let your creativity tell the story!",
    rules: [
      "Reporting and Equipment: Report to the designated venue on time. A DSLR camera is mandatory; late arrivals may be disqualified.",
      "Event Coverage: Photograph fest activities, including candid moments, performances, interactions, and highlights. Participants must actively cover the event for at least 2.5 hours.",
      "Photo Submission: Submit a minimum of 50 photos through a Google Drive link, in a folder labelled with your name. You may submit more photos, up to 100, to increase your chances of winning.",
      "Editing and Originality: Basic editing, such as brightness, contrast, cropping, and colour correction, is allowed. AI tools and edits that alter a photo’s authenticity are prohibited. All photos must be your original work, taken during the event.",
      "Deadline and Judging: Submit photos by the organisers’ deadline. Plagiarism, previously taken photos, or rule violations may lead to disqualification. The organisers’ decisions on evaluation and results are final.",
    ],
    min_team_size: 1,
    max_team_size: 1,
    requires_cc_code: false,
    display_order: 15,
  },
];

export const GENERAL_RULES: GeneralRuleSection[] = [
  {
    id: "entry-id",
    code: "SEC-01",
    title: "ENTRY & ID PROOF",
    content:
      "College ID is mandatory. No ID, no entry. Alternatively, Fee Receipt + Government ID is accepted. ID cards must be attested or signed by the respective Principal. Entry for all (participants, guests, sponsors and judges) is through the Main Gate only.",
  },
  {
    id: "prohibited-permanent",
    code: "SEC-02",
    title: "PROHIBITED ITEMS — PERMANENT CONFISCATION",
    content:
      "Cigarettes, cigars, vapes, tobacco, narcotics, alcohol, syringes, medicines without prescription, matchboxes, lighters, broken makeup, mirrors and glasses.",
  },
  {
    id: "prohibited-returnable",
    code: "SEC-03",
    title: "PROHIBITED ITEMS — RETURNABLE AT EXIT (SAME DAY)",
    content:
      "Perfumes, deodorants, flammable objects, Swiss knives, expensive lighters, cigarette packets and geometry boxes.",
  },
  {
    id: "dress-code",
    code: "SEC-04",
    title: "DRESS CODE & DISCIPLINE",
    content:
      "Participants wearing costumes above knee length must carry a change of clothes before roaming campus. Non-participants wearing shorts or dresses above knee length are not permitted. Offensive/vulgar language or behaviour may result in disqualification.",
  },
  {
    id: "eligibility-queries",
    code: "SEC-05",
    title: "ELIGIBILITY & QUERIES",
    content:
      "Open only to current Junior and Degree College students. Registration is allowed on the spot too. Registration will close at 12PM. Queries: eventsitechnothon2025@gmail.com",
  },
  {
    id: "reporting-timing",
    code: "SEC-06",
    title: "REPORTING & TIMING",
    content:
      "Report 15 minutes before your event. Events start strictly on time, irrespective of participants' presence. No last-minute requirements will be entertained.",
  },
  {
    id: "props-equipment",
    code: "SEC-07",
    title: "PROPS & EQUIPMENT",
    content:
      "Submit prop/equipment lists at least 24 hours before the fest. Participants are responsible for their belongings, loss or damage. Do not leave props behind.",
  },
  {
    id: "technical-requirements",
    code: "SEC-08",
    title: "TECHNICAL REQUIREMENTS",
    content:
      "Submit stage and technical requirements during registration. Sound and USB checks: 15 minutes before the event. Carry at least 2 tested USB backups. USB must contain only one MP3 song. The technical team is not responsible for sound glitches or unrecognised USBs. All team members must be present for team events.",
  },
  {
    id: "fair-play-authority",
    code: "SEC-09",
    title: "FAIR PLAY & AUTHORITY",
    content:
      "Cheating and plagiarism result in disqualification. Follow all organising team instructions. Decisions of the Core Committee and Organising Team are final and binding.",
  },
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: "rinjal-jain",
    codeName: "COMMAND-01",
    name: "Mrs. Rinjal Jain",
    qualification: "BSc. (IT) Co-ordinator, M.Sc. (IT)",
    experience:
      "10 years teaching experience in BSc (IT) and undergraduate level across colleges.",
    wittyTag:
      "“Chief Commander of the IT Syndicate — 10 years of turning logic bugs into legendary grads.”",
  },
  {
    id: "gauri-shankar-singh",
    codeName: "COMMAND-02",
    name: "Mr. Gauri Shankar Singh",
    qualification: "MCA, MPhil",
    experience:
      "17 years teaching experience in IT at Junior College Level and BSc (IT).",
    wittyTag:
      "“The Veteran Godfather of IT — 17 years of decoding every glitch before it even spawns.”",
  },
  {
    id: "saqueba-mistry",
    codeName: "COMMAND-03",
    name: "Ms. Saqueba Mistry",
    qualification: "Diploma (IT), B.E (Computer), M.Sc. (IT)",
    experience: "11 years teaching experience in BSc (IT).",
    wittyTag:
      "“Master Architect of the Code Vault — 11 years of keeping the system running clean.”",
  },
  {
    id: "sidranaaz-qazi",
    codeName: "COMMAND-04",
    name: "Ms. Sidranaaz Qazi",
    qualification: "M.Sc. (IT)",
    experience:
      "11 years undergraduate teaching experience; Dr. (Mrs.) Barbara Naidu Memorial Scholarship (2017–18).",
    wittyTag:
      "“Scholarship Tactician & Research Ace — 11 years of sharp precision and zero guesswork.”",
  },
  {
    id: "ambreen-shaikh",
    codeName: "COMMAND-05",
    name: "Ms. Ambreen Shaikh",
    qualification: "B.E (Computers), M.E (Computers)",
    experience:
      "1.5 years industry experience + 11 years teaching experience; published papers in IJEDR.",
    wittyTag:
      "“Industry-to-Campus Heavyweight — published research firepower with 11 years on the frontlines.”",
  },
];

export const CORE_TEAM: CoreTeamEntry[] = [
  {
    id: "team-events",
    district: "OPS-01",
    teamName: "TEAM EVENTS",
    members: "Agrima Bajpai & Sancia Mascarenhas",
    wittyTag:
      "“Heist Planners-in-Chief — keeping every stage, round, and plot twist on schedule without losing their cool.”",
  },
  {
    id: "team-marketing",
    district: "OPS-02",
    teamName: "TEAM MARKETING",
    members: "Aruba Shaikh & Shreya Rawat",
    wittyTag:
      "“Street Hype Kings — making sure half the city knows about Vice City before the engine even revs.”",
  },
  {
    id: "team-graphics",
    district: "OPS-03",
    teamName: "TEAM GRAPHICS",
    members: "Afifa Mimli",
    wittyTag:
      "“Visual Alchemist — turning raw pixels and neon dreams into pure street credibility.”",
  },
  {
    id: "team-decor",
    district: "OPS-04",
    teamName: "TEAM DECOR",
    members: "Jasiel Colaco",
    wittyTag:
      "“City Set Designer — transforming ordinary rooms into full-blown Vice City turf.”",
  },
  {
    id: "team-pr",
    district: "OPS-05",
    teamName: "TEAM PR",
    members: "Tasmiya Iraki & Farheen Karim",
    wittyTag:
      "“Smooth Negotiators & Comms Bosses — handling every message, crowd, and call like pros.”",
  },
  {
    id: "team-finance",
    district: "OPS-06",
    teamName: "TEAM FINANCE",
    members: "Zahara Shaikh & Anusha shaikh",
    wittyTag:
      "“The Vault Keepers — counting every coin, tracking every pass, and keeping the heist funded.”",
  },
  {
    id: "class-cr-acr",
    district: "OPS-07",
    teamName: "CLASS CR and ACR",
    members: "Yukti and sarah shaikh",
    wittyTag: "“managing class as well as staff.”",
  },
];

// Drawer copy for each project. `links` are clickable; `status` renders as a non-clickable badge.
// `media` adds a placeholder slot for a real screenshot / GIF (Phase 5).
export const details = {
  audit: {
    role: 'Solo author',
    // Under anonymous review: deliberately no URL here.
    status: 'Interactive Article (Under Anonymous Review — link available post-review)',
    wondered:
      'LLM social simulations often replace the language model with a cheaper surrogate trained on structured features and judge it by average prediction error. How big a counterfactual effect can a good average score hide?',
    did: "I froze 60 student states across five topics and three credibility tiers, swapped only hedged vs. non-hedged wording ('Clamp & Vary'), checked the pattern across six LLMs (360 pairs), and decomposed KL regret into removable fitting error plus an irreducible Jensen-Shannon divergence floor.",
    surprised:
      'Standard aggregate metrics hid two failures in a row. A text-blind surrogate (R0, 27 numeric features) lost the entire +8.66 pp wording shift while its KL regret nudged by only 0.0013 nats (0.0368 -> 0.0381). Giving text features back recovered most of the average shift, yet still missed where the LLM actually reacted—high-credibility messages shifted by +15.0 pp versus +3.2 pp for low-credibility ones.',
  },
  thesis: {
    role: "Lead student researcher (advised by Prof. Joshua Goldwyn, with Penn's Geffen Lab)",
    links: [
      {
        label: 'Read Interactive Article',
        href: 'https://danceofthepkz.github.io/behavioral-modeling-thesis/auditory_categorization_learning/',
      },
    ],
    figures: [
      {
        src: 'photos/thesis-poster.jpg',
        alt: 'Kangze and Prof. Joshua Goldwyn standing on either side of the thesis poster, Learning to Categorize Sounds',
        caption: 'Presenting my thesis poster at Swarthmore, with Prof. Joshua Goldwyn',
      },
    ],
    wondered:
      'As mice learn to categorize sounds, their side preference drifts slowly across sessions. Does that drift reflect reward learning, or a reward-independent habit of repeating recent choices?',
    did: 'I built a progression from static GLMs, PsyTrack, and GLM-HMMs to a modular suite of 18 RL models in Python/Numba on SLURM, fit each of 19 mice individually using session-interleaved cross-validation, and ran model recovery across 2,052 simulated datasets.',
    surprised:
      'Choice-repetition habit improved fits for almost every mouse, and recovery tests showed habit was 91% identifiable whereas reward terms were only 9% identifiable. Across all 19 mice, the model that predicted the next choice best was never the one that best reproduced learning when simulated forward.',
  },
  scampilot: {
    role: 'Second author — Evaluation lead (with Owen Hoffman, Sajid Kamal, Zehua You; advised by Prof. Sukrit Venkatagiri)',
    links: [{ label: 'CHI 2026 Paper', href: 'https://doi.org/10.1145/3772318.3791313' }],
    // files live in public/photos/; interface and charts are taken from the CHI 2026 talk slides
    media: {
      src: 'photos/scampilot-ui.png',
      alt: 'ScamPilot interface: the chat between Mark and Jane on the left, a quiz question and the advice box on the right',
      caption: 'The ScamPilot System',
    },
    figures: [
      {
        src: 'photos/scampilot-recognition.png',
        alt: 'Adjusted mean scores for scam recognition (Control 9.3, Advice 11.2, Quiz+Advice 10.1, Quiz 6.8) and legitimate recognition (Control 1.4, Advice -2.3, Quiz+Advice 0.3, Quiz 1.0)',
        caption: 'Quiz+Advice improves scam recognition without increasing false positives',
      },
      {
        src: 'photos/scampilot-efficacy.png',
        alt: 'Adjusted mean scores for change in self-efficacy (Control 3.1, Advice 3.4, Quiz+Advice 3.7, Quiz 4.3) and response efficacy (Control 16.0, Advice 16.5, Quiz+Advice 17.5, Quiz 17.8)',
        caption: 'Quiz+Advice balances self & response efficacy with higher scam recognition',
      },
      {
        src: 'photos/scampilot-iterations.jpg',
        alt: 'Figma canvas with rows of ScamPilot interface mockups, one frame per step of the chat and quiz flow',
        caption: 'Iterations of the ScamPilot system design',
      },
      {
        src: 'photos/scampilot-design-frames.jpg',
        alt: 'Figma frames with annotated ScamPilot interface versions and two system diagrams',
        caption: 'Iterations of the ScamPilot system design',
      },
    ],
    photos: [
      { src: 'photos/scampilot-talk.jpg', alt: 'Presenting ScamPilot results on stage', caption: 'Presenting ScamPilot' },
      { src: 'photos/cui-workshop.jpg', alt: 'Group photo at the CUI workshop', caption: 'CUI workshop' },
    ],
    wondered:
      'If people practice spotting scams by advising a simulated target (Jane) while an AI scammer (Mark) tries to deceive her, do those skills transfer to real conversations without making people paranoid about legitimate messages?',
    did: "I co-designed the 150-participant four-condition randomized experiment, built near-transfer (12 real chat screenshots) and far-transfer (8 situational judgment) assessments mapped to scam stages, and led hierarchical qualitative coding of 444 participant advice messages (Krippendorff's α = 0.87).",
    surprised:
      'Advising outperformed quiz-only practice on scam discernment (Holm p < .05), and pairing quizzes with advice raised response efficacy by 9% over control—without increasing false alarms on legitimate messages (p = .125).',
  },
  promptsafe: {
    role: 'Project proposer & lead (with Yiming Wu, Prof. Sauvik Das at CMU, and Prof. Sukrit Venkatagiri)',
    status: 'Manuscript in preparation',
    // screenshots of the app's built-in sample walkthroughs (no real session data); files live in public/photos/
    media: {
      src: 'photos/promptsafe-map.png',
      alt: 'PromptSafe data-flow map after deciding: flows from Women users through ID verification, Posts about dates, Red-flag summary and Direct messages to recipients, tagged Keep, + rule or Removed',
      caption: 'Data-Flow Map after deciding: each choice is saved on the flow it changed',
    },
    wondered:
      'Before end-user developers hand an app idea to an AI coding assistant, how can we help them spot privacy and misuse risks without taking design ownership away from them?',
    did: "I built a voice-first multi-agent system (Next.js, TypeScript, OpenAI Speech over WebRTC) that turns spoken app ideas into a live Data-Flow Map, where Privacy, Misuse, and User-Advocate agents place red '?' anchors on risky flows.",
    surprised:
      "In early prototypes, agents quietly resolved trade-offs among themselves. Redesigning the flow so each '?' requires an explicit Keep, Mitigate, or Remove choice—which directly rewrites the data-flow map and generates a Risk Card—kept both the decisions and the reasoning with the developer.",
  },
  eviction: {
    role: 'Summer Intern (advised by Dr. Carl Gershenson, Princeton Eviction Lab)',
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/danceofthepkz/evictioncalc' },
      { label: 'Eviction Lab team page', href: 'https://evictionlab.org/about/#team' },
    ],
    // screenshots of the live calculator; files live in public/photos/
    figures: [
      {
        src: 'photos/eviction-assumptions.png',
        alt: 'Shelter cost section of the calculator: each input sits next to the studies behind it and a reference range, filled in here with the reference values (10%, $51.05, $64.4, 77 days)',
        caption: 'Shelter cost inputs, each with its sources and a reference range',
      },
      {
        src: 'photos/eviction-demographics.png',
        alt: 'Demographics panel of the calculator with Pennsylvania selected: 5,815,191 households, 60,410 renter households facing eviction, and charts of evicted household composition',
        caption: 'Cost of Eviction Calculator 2024 · demographics for a selected state',
      },
      {
        src: 'photos/evictionlab-team.jpg',
        alt: 'Summer Interns row of the Eviction Lab team page: Duane Horne, Andy Luu, Kangze (Steven) Peng and Lauren Traum',
        caption: 'On the Eviction Lab team page',
      },
    ],
    wondered:
      'Existing calculators estimate billions in public costs from eviction-related homelessness, but bundle dozens of contested assumptions into a single black-box total. How do we make those numbers inspectable for local policymakers and the public?',
    did: 'I audited existing methodologies (including municipal cost-benefit reports across shelter, ER/inpatient healthcare, foster care, and juvenile justice), documented where studies diverge sharply (e.g., 10% vs. 25% shelter entry rates; 77-day vs. 440-day stays), and built a React calculator where every underlying assumption is cited and editable.',
    surprised:
      "Nearly a third of inputs in existing tools relied on a single study's national average even when local reports disagreed wildly.",
  },
}

// Collapsible "Other work" list. Text in backticks renders as inline code.
export const otherWork = {
  title: 'Other Engineering & Open-Source Work',
  hint: 'Memories.ai · Apertium Kickapoo MT · LLM emotional support study',
  items: [
    {
      title: 'Memories.ai — AI Engineering Intern',
      // file lives in public/photos/
      image: {
        src: 'photos/memories-system.png',
        alt: 'Class diagram: PatternRecognitionAgent uses RealtimePersonMatcher and PersonHistoryAnalyzer, which use FaceProcessor, MemoryRepository and GeminiBodyMatcher; BodyExtractor and BodyFaceAssociator stand alongside',
        caption: 'Part of the proof-of-concept system I designed and built',
      },
      text: 'Built a multi-camera home-security pipeline from OpenCV person detection/tracking and custom RLE event merging to PostgreSQL + LLM-searchable event memory, plus long-context evaluation on M3-Bench. Noticed 87% test accuracy hid user-facing failures like merging a delivery driver under a family member, and proposed match-confidence confirmation checks.',
    },
    {
      title: 'Apertium Kickapoo–English Machine Translation — Open-Source Contributor',
      link: { label: 'apertium-kic on GitHub', href: 'https://github.com/apertium/apertium-kic' },
      // example rows copied from the apertium-kic README
      table: {
        head: ['Source form', 'Normalized form', 'Gloss'],
        rows: [
          ['nékataeenemǎa', 'nekataeenemaa', 'I want him'],
          ['nēmilinaǎki', 'nemilinaaki', 'I gave it to them'],
          ['mîinaǎpi', 'miinaapi', 'It was given to him'],
          ['wiizéniěni', 'wiizeniieni', 'food'],
        ],
      },
      text: 'Built finite-state morphological transducers (`lexd`/`twol`) for Kickapoo, a low-resource Indigenous language, passing 95/95 regression tests and contributing 3 merged upstream PRs to `apertium-regtest`.',
    },
    {
      // Accepted, paper not posted yet: link goes to the workshop page for now.
      title: 'Following the Support a Person Asks For: Conversation History, Reward Adaptation, and User Correction — Second Author',
      link: { label: 'Workshop page', href: 'https://human-ai-workshop-7p350s.webnode.page/' },
      text: 'A controlled study of whether language models follow a request to either explore a painful experience or see it differently, when an earlier turn in the conversation used the other approach. I took part in discussions of the experimental design and wrote part of the experiment code. Accepted at the AAAI 2027 Workshop on Human-AI Collaboration: Partnership, Complementarity, and Shared Agency.',
    },
  ],
}

export const offTheClock = {
  title: 'Off the Clock',
  subtitle: 'A few things outside the lab',
  cards: [
    {
      id: 'moves',
      title: 'Growing Up on the Move',
      sub: 'Shanghai · Nanchang · Guangzhou · Lille',
      caption: 'Six moves before college. I got good at packing :)',
      // opened from the card's button; files live in public/photos/
      gallery: [
        { src: 'photos/moves-kid.jpg', alt: 'Me as a small child on a lawn, arms out, holding a water bottle', caption: 'As a kid' },
        { src: 'photos/moves-shanghai.jpg', alt: 'Four of us on an indoor basketball court after a game', caption: 'Shanghai' },
        { src: 'photos/moves-nanchang.jpg', alt: 'Three of us posing on a street at night under lanterns and neon lights', caption: 'Nanchang' },
      ],
    },
    {
      id: 'chorus',
      // file lives in public/photos/
      // marker: arrow tip in % of the cropped frame (front row, second from the right)
      photo: {
        src: 'photos/chorus.jpg',
        alt: 'Swarthmore College Chorus singing in concert; a tag marks me in the front row, second from the right',
        position: '75% center',
        marker: { x: 78, y: 32.5, label: 'me' },
      },
      title: 'Swarthmore College Chorus',
      caption:
        'I couldn\'t read sheet music when I joined. I learned, and now I\'m a tenor section leader!',
    },
    {
      id: 'scs',
      photo: { src: 'photos/scs-mooncakes.jpg', alt: 'Friends holding a tray of handmade Mid-Autumn mooncakes', position: 'center', marker: { x: 88.5, y: 28, label: 'me' } },
      title: 'Swarthmore Chinese Society & Little Dragons',
      caption:
        'Hosting events for Chinese New Year, making mooncakes, and bringing everyone together :)',
    },
  ],
}

export const footer = {
  left: 'Kangze Steven Peng',
  links: [
    { label: 'Email', href: 'mailto:kpeng1@swarthmore.edu' },
    { label: 'GitHub', href: 'https://github.com/danceofthepkz', external: true },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=DLZumXEAAAAJ', external: true },
    { label: 'CV', href: 'Kangze_Steven_Peng_CV.pdf', external: true }, // file lives in public/
  ],
}

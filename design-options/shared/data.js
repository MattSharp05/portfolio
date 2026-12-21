// One content file for all three design options.
// Sources: resume (Dec 2026 draft), the Going Merry write-up and the GitHub repos (Dec 2026). Anything still marked "placeholder" needs input.
window.PF = {
  name: 'Matt Sharp',
  first: 'Matt',
  last: 'Sharp',
  role: 'Product Engineer',
  line: 'I build AI-powered products end to end, from market research to launch.',
  email: 'hello@yourdomain.com',
  links: [
    { t: 'GitHub', h: 'https://github.com/MattSharp05' },
    { t: 'LinkedIn', h: 'https://linkedin.com/in/matthew-sharp-cs' },
    { t: 'Resume', h: '#' }
  ],
  stats: [
    { n: '50', l: 'Apps on the feedback platform I built' },
    { n: '200', l: 'Hours a year saved by RamRod at Spectrum' },
    { n: '6', l: 'Engineers I led at ShapeMint' },
    { n: '1st', l: 'Prize at the Launchpad mid-program competition' }
  ],
  school: {
    title: 'School',
    degree: 'B.S. Computer Science',
    uni: 'University of South Florida',
    years: 'Graduated December 2024',
    studied: 'Placeholder: two or three lines on what you studied at USF, the classes that stuck, and how it pointed you toward product and AI work.',
    internships: [
      { t: 'Spectrum', d: 'Software Engineering Intern · Charlotte, NC · May 2023 – Feb 2024',
        more: 'Full-stack work on the Data Collection and Correlation (ETL) team in Internal Telemetry. Built RamRod, a Go and React app that automated data work and saved 200 hours a year.' }
    ],
    leadership: [
      { t: 'CodePath', d: 'Technical Program Manager · Oct 2021 – May 2022',
        more: 'Ran an iOS development course: mentored 20 students and kept 80% of them through to the end.' }
    ],
    clubs: ['CodePath, TPM', 'Club placeholder', 'Club placeholder'],
    photos: ['Graduation photo', 'Degree photo', 'Campus or club photo']
  },
  work: [
    {
      id: 'goingmerry', name: 'Going Merry', when: 'May 2026 – Present', role: 'Product Engineer · Remote',
      blurb: 'Going Merry builds and ships a portfolio of consumer apps. I joined to test releases and give product feedback, and grew into owning products end to end, from market research to launch.',
      duties: ['QA and testing', 'Scoping', 'Market research', 'Full-stack', 'AI integrations', 'Analytics'],
      stack: ['Next.js', 'React', 'TypeScript', 'Claude API', 'Supabase', 'Postgres', 'Stripe', 'Resend', 'Vercel', 'MCP'],
      arc: [
        { t: 'QA and testing', d: 'Tested every release: UI, UX, flows, bugs.' },
        { t: 'Feedback hub', d: 'First full-stack build, an internal tool.' },
        { t: 'Drift', d: 'First customer product, scoped to shipped.' },
        { t: 'Ask Merry', d: 'Built the AI and the whole back end.' },
        { t: 'Analytics platform', d: 'Tracking for every app, via MCP.' }
      ],
      projects: [
        { t: 'Customer feedback hub', kind: 'Internal tool', mock: 'feedback', tags: ['Claude Haiku', 'React', 'Supabase'],
          d: 'One queue for App Store reviews, support email and in-app reports across the company’s apps. Claude tags each item, translates it and drafts a reply.',
          part: 'Built it end to end. Replies go back out through the channel they came from, and each category moves from draft-only to auto-send as trust grows.' },
        { t: 'Drift', kind: 'Customer-facing', mock: 'site', tags: ['Next.js', 'Postgres', 'Stripe Connect'],
          d: 'A dropshipping platform: find products, launch a store or sync to Shopify and Wix, and paid orders go to the supplier automatically.',
          part: 'Scoped it, ran the market and competitive research, and built front and back end with our designer: storefronts, billing, payouts and a Postgres job queue with retries. Then maintained and tested it.' },
        { t: 'Ask Merry', kind: 'Customer-facing', mock: 'assistant', tags: ['Claude API', 'Stripe', 'Redis'],
          d: 'Upload a chat export or a screen recording and Claude writes a report on the relationship. It reads seven messaging apps.',
          part: 'Built the AI pipeline and the whole back end: structured reports with retries, a paywall where paid text never reaches the browser, Stripe, Resend and our own funnel and tap-heatmap analytics.' },
        { t: 'Analytics platform', kind: 'Internal tool', mock: 'dashboard', tags: ['MCP', 'Postgres', 'Next.js'],
          d: 'Event tracking for every app: one tracking plan, onboarding funnels per app, and a live event feed.',
          part: 'Grew out of the analytics I built for Ask Merry. I wrote an MCP server and Claude Code plugin, so a developer says “connect analytics” and the agent wires up tracking.' }
      ]
    },
    {
      id: 'pdmi', name: 'PDMI', when: 'Now', role: 'Just started', small: true,
      blurb: 'Just started. A short note on the role and what you are taking on first goes here.',
      duties: ['New'],
      projects: []
    },
    {
      id: 'gogentic', name: 'Gogentic.ai', when: 'Jul 2025 – May 2026', role: 'Software Engineer · Remote',
      blurb: 'Full-stack React and TypeScript apps with AI integrations, built for clients and improved with them through their feedback.',
      duties: ['Client work', 'Full-stack', 'AI integrations'],
      projects: [
        { t: 'Crash Course', kind: 'Client · accounting course', mock: 'game', tags: ['Three.js', 'OpenAI', 'Supabase'],
          d: 'An accounting course turned into a game. The professor lays out lessons on a 2D map; students walk it in 3D and beat quiz bosses at each checkpoint.',
          part: 'Placeholder until you confirm: the map editor that compiles into a 3D world, an AI tutor that reads the course PDFs and lectures, and quizzes generated from past exams.' },
        { t: 'Websites', mock: 'site', tags: ['Client', 'Web'], d: 'Placeholder: the client sites you designed and shipped.' },
        { t: 'B2B game', mock: 'game', tags: ['Client', 'Game'], d: 'Placeholder: what the game taught or sold, and who played it.' },
        { t: 'ShapeMint', kind: 'Launchpad · now CTO', mock: 'shape', tags: ['Meshy', 'Blender', 'Stripe'], d: 'Turn a prompt or a photo into a 3D model, then order a real print from manufacturing partners.',
          part: 'Led 6 engineers through Gogentic’s Launchpad, won first prize at the mid-program competition, now CTO.' }
      ]
    },
    {
      id: 'alfred', name: 'alfred_', when: 'May 2025 – Dec 2025', role: 'Software Engineer, part-time · Remote',
      blurb: 'A personalized productivity platform, built in React and TypeScript.',
      duties: ['React', 'TypeScript'],
      projects: [
        { t: 'alfred_ platform', mock: 'dashboard', tags: ['Productivity'], d: 'Placeholder: what you built and what it did for users.' }
      ]
    },
    {
      id: 'pagan', name: 'Pagan Interactive', when: 'Jan 2025 – Jun 2025', role: 'Software Engineer · Tampa, FL',
      blurb: 'Built and maintained cross-platform mobile apps with React, TypeScript and React Native.',
      duties: ['React Native', 'Mobile'],
      projects: []
    }
  ],
  personal: [
    { t: 'AI workflow', mock: 'workflow', tags: ['Claude Code', 'Agents', 'Notion'], repo: 'claude-workflow',
      d: 'The Claude Code plugin I ship everything with: a Notion ticket becomes a tested, reviewed, merged pull request.',
      pts: ['One orchestrator runs up to three builder agents in parallel', 'Guard rails: protected main, tests before push, QA links checked on production', 'Tracks cost per ticket; every rule traces back to a real incident'] },
    { t: 'Kart racer', mock: 'race', tags: ['Three.js', 'WebRTC', 'TypeScript'], repo: 'kart-racer', live: 'https://kart-racer-alpha.vercel.app',
      d: 'A browser kart racer with online multiplayer, split-screen, and phones as controllers.',
      pts: ['Deterministic 60 Hz simulation with client prediction over WebRTC', 'Custom arcade physics and AI drivers tuned by batch simulations', 'Runs on phones, with performance budgets and visual tests on iPhone and iPad'] },
    { t: 'Trip', mock: 'map', tags: ['React Native', 'Gemini', 'Supabase'], repo: 'Trip',
      d: 'An iPhone trip planner: every booking in one wallet, a map-first itinerary, and events on your dates.',
      pts: ['AI turns booking PDFs, screenshots and TikTok links into cards and map pins', 'A scored test set measures how well it reads bookings (82.7% today, aiming for 90%)', 'Group trips with live updates and shared expenses'] },
    { t: 'Game night', mock: 'cards', tags: ['Multiplayer'], repo: '',
      d: 'Placeholder: party games for a room full of phones. Which repo is this?', pts: [] },
    { t: 'Broadcast', mock: 'feedcast', tags: ['Next.js', 'Claude Code', 'Instagram API'], repo: 'broadcast',
      d: 'My own system that schedules, posts and measures short videos across social accounts.',
      pts: ['A Postgres cron scheduler posts through the Instagram API', 'Runs Claude Code sessions as a video factory, with hard spend caps', 'Compares posts at the same age by hook and style'] },
    { t: 'AI video studio', mock: 'editor', tags: ['Remotion', 'TTS', 'Whisper'], repo: 'video-editor',
      d: 'Claude writes, voices, animates and renders short videos from a brief, then hands them to Broadcast.',
      pts: ['Local open-source voices, checked word for word against the script with Whisper', 'Animation in code with Remotion and Three.js, timed to the voice', 'One pipeline from idea to a scheduled post'] },
    { t: 'ShapeMint', mock: 'shape', tags: ['AI', '3D printing', 'Blender'], repo: 'shapeMint',
      d: 'Prompt or photo in, printed object out. Started at Gogentic’s Launchpad, where I am now CTO.',
      pts: ['AI image, AI mesh, Blender repair, print order: one pipeline', 'Five 3D-printing vendors behind one quote and checkout', 'Serverless Blender repairs and hollows meshes to cut print cost'] }
  ],
  // Career bars for the timeline. Start of USF is a guess.
  span: { from: 2021, to: 2027 },
  bars: [
    { t: 'USF, Computer Science', a: 2021, b: 2024.95, k: 'school' },
    { t: 'CodePath', a: 2021.75, b: 2022.4, k: 'school' },
    { t: 'Spectrum', a: 2023.35, b: 2024.1, k: 'school' },
    { t: 'Pagan Interactive', a: 2025, b: 2025.45 },
    { t: 'alfred_', a: 2025.35, b: 2025.95 },
    { t: 'Gogentic.ai', a: 2025.5, b: 2026.4 },
    { t: 'ShapeMint', a: 2025.42, b: 2027 },
    { t: 'Going Merry', a: 2026.35, b: 2027 },
    { t: 'PDMI', a: 2026.9, b: 2027, k: 'now' }
  ]
};

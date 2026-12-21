// One content file for all three design options.
// Sources: resume (Dec 2026 draft), the Going Merry write-up and the GitHub repos (Dec 2026). Anything still marked "placeholder" needs input.
window.PF = {
  name: 'Matthew Sharp',
  first: 'Matthew',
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
    { n: '6', l: 'Developers I led at Gogentic’s Launchpad' },
    { n: '1st', l: 'Place at the Launchpad midpoint, then picked for funding' }
  ],
  school: {
    title: 'School',
    degree: 'B.S. Computer Science',
    uni: 'University of South Florida',
    years: 'Graduated December 2024',
    studied: 'A classic CS degree: data structures, algorithms, computer logic and design, architecture and program design. Outside class I taught, ran workshops and built the tech behind the campus hackathon.',
    internships: [
      { t: 'Spectrum', d: 'Software Engineering Intern · Charlotte, NC · May 2023 – Feb 2024',
        more: 'Full-stack work on the Data Collection and Correlation (ETL) team in Internal Telemetry. Built RamRod, a Go and React app that automated data work and saved 200 hours a year.' }
    ],
    leadership: [
      { t: 'CodePath', d: 'iOS instructor, then Tech Fellow · 2021 – 2022',
        more: 'Trained to teach, then co-taught iOS development in Swift to a class of 20 and kept 80% through to the end. Then a Tech Fellow (TA) for the technical interview course: about 200 students, interview prep in Python.' },
      { t: 'Google Developer Student Club', d: 'Technical lead',
        more: 'Ran workshops with Google developers. Built and taught the club’s GitHub workshop.' },
      { t: 'HackaBull', d: 'Head of Technology · USF’s hackathon',
        more: 'Built the hackathon website for registration and submissions. Also a judge and a mentor, helping teams with technical problems.' }
    ],
    certs: [
      { t: 'Context Engineering Certification', d: 'Gogentic.ai Launchpad · 2025', img: 'photos/launchpad-certificate.jpg' }
    ],
    clubs: [],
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
        { t: 'Customer feedback hub', dg: 'fb', kind: 'Internal tool', mock: 'feedback', tags: ['Claude Haiku', 'React', 'Supabase'],
          d: 'One queue for App Store reviews, support email and in-app reports across the company’s apps. Claude tags each item, translates it and drafts a reply.',
          part: 'Built it end to end. Replies go back out through the channel they came from, and each category moves from draft-only to auto-send as trust grows.' },
        { t: 'Drift', dg: 'drift', kind: 'Customer-facing', mock: 'site', tags: ['Next.js', 'Postgres', 'Stripe Connect'],
          d: 'A dropshipping platform: find products, launch a store or sync to Shopify and Wix, and paid orders go to the supplier automatically.',
          part: 'Scoped it, ran the market and competitive research, and built front and back end with our designer: storefronts, billing, payouts and a Postgres job queue with retries. Then maintained and tested it.' },
        { t: 'Ask Merry', dg: 'merry', kind: 'Customer-facing', mock: 'assistant', tags: ['Claude API', 'Stripe', 'Redis'],
          d: 'Upload a chat export or a screen recording and Claude writes a report on the relationship. It reads seven messaging apps.',
          part: 'Built the AI pipeline and the whole back end: structured reports with retries, a paywall where paid text never reaches the browser, Stripe, Resend and our own funnel and tap-heatmap analytics.' },
        { t: 'Analytics platform', dg: 'mcp', kind: 'Internal tool', mock: 'dashboard', tags: ['MCP', 'Postgres', 'Next.js'],
          d: 'Event tracking for every app: one tracking plan, onboarding funnels per app, and a live event feed.',
          part: 'Grew out of the analytics I built for Ask Merry. I wrote an MCP server and Claude Code plugin, so a developer says “connect analytics” and the agent wires up tracking.' }
      ]
    },
    {
      id: 'pdmi', name: 'PDMI', when: 'Nov 2026 – Present', role: 'Software Engineer, part-time', small: true,
      blurb: 'Much of PDMI’s software is written in COBOL. I build features in it, and my main job is using AI to move that code to modern frameworks. It is a big migration, and I have just started.',
      duties: ['COBOL', 'AI-assisted migration', 'Modernization'],
      projects: []
    },
    {
      id: 'gogentic', name: 'Gogentic.ai', when: 'Jul 2025 – May 2026', role: 'Team lead, then Software Engineer · Remote',
      blurb: 'It started with Gogentic’s Launchpad, a 12-week startup competition. I was made team lead, we built ShapeMint, and it was picked for funding. The CEO then hired me into the company to build AI products for clients.',
      duties: ['Team lead', 'Pitching', 'Client work', 'Full-stack', 'AI integrations'],
      arc: [
        { t: 'Launchpad', d: 'Made team lead of 6. Built and pitched weekly.' },
        { t: 'Won the midpoint', d: 'First place at the midpoint check-in.' },
        { t: 'Picked for funding', d: 'ShapeMint continued, with me as CTO.' },
        { t: 'Hired by the CEO', d: 'Picked from the cohort for client work.' },
        { t: 'Client projects', d: 'Z School, a literacy program, an accounting course.' }
      ],
      projects: [
        { t: 'ShapeMint', dg: 'shape', kind: 'Launchpad · CTO', mock: 'shape', photo: 'photos/shapemint-print-dog.jpg', pos: '50% 48%', alt: 'A full-colour 3D print of a dog, made from a photo with ShapeMint', tags: ['Meshy', 'Blender', 'Stripe'],
          d: 'Turn a prompt or a photo into a 3D model, then order a real print from manufacturing partners.',
          part: 'Led a team of 5–6 developers through 12 weeks of building and weekly pitches to the board. We won the midpoint and were picked for funding. As CTO I kept building with a new team.' },
        { t: 'Z School', kind: 'Client · 3–4 projects', mock: 'site', tags: ['Three.js', 'GPT-4o', 'Canvas LMS'], live: 'https://www.zschool.ai',
          d: 'The zschool.ai website for an AI executive-education school, plus the tools that run its courses.',
          part: 'Built the site, with 3D scenes and a walking 3D guide you can chat with (GPT-4o). Built an admin dashboard that syncs Canvas enrollments, rosters and progress, and a tool that turns course reviews into ranked fixes.' },
        { t: 'Reading games', kind: 'Client · philanthropy program', mock: 'game', tags: ['React', 'ElevenLabs', 'Supabase'],
          d: 'Over 15 browser games and narrated story adventures that help kids aged 4 to 10 learn to read, for a children’s literacy program.',
          part: 'Built games, AI voice narration with caching and a fallback to the browser’s voice, accounts with progress and parental time limits, and an embed mode that sends each answer to an adaptive learning service.' },
        { t: 'Crash Course', dg: 'crash', kind: 'Client · accounting course', mock: 'game', tags: ['Three.js', 'OpenAI', 'Supabase'],
          d: 'An accounting course turned into a game. The professor lays out lessons on a 2D map; students walk it in 3D and beat quiz bosses at each checkpoint.',
          part: 'Built the map editor that compiles into a 3D world, an AI tutor that reads the course PDFs and lectures, and quizzes generated from past exams.' }
      ]
    },
    {
      id: 'alfred', name: 'alfred_', when: 'May 2025 – Dec 2025', role: 'Founding intern · Full-stack, part-time',
      blurb: 'An early-stage startup building one dashboard for your whole day: over 20 productivity widgets. I joined as a founding intern, worked as a software and product engineer, and helped decide what to build.',
      duties: ['Brainstorming', 'Feature ideation', 'Full-stack', 'React', 'TypeScript'],
      projects: [
        { t: 'Productivity widgets', kind: 'Product', mock: 'dashboard', tags: ['React', 'TypeScript'],
          d: 'Calendar, email, RSS feeds, habit trackers and more. Each widget is a small app of its own inside one dashboard.',
          part: 'Joined the brainstorming and feature ideation, then built my assigned widgets end to end, front and back.' }
      ]
    },
    {
      id: 'pagan', name: 'Pagan Interactive', when: 'Jan 2025 – Jun 2025', role: 'Product Associate · Tampa, FL',
      blurb: 'My first job after college, at an app studio in Tampa. Pure product work: we scoped six or seven apps from idea to tickets. The studio ran out of money before launch, but what I learned there about scoping products is what I use every day.',
      duties: ['Ideation', 'Competitive analysis', 'Research', 'PRDs', 'Jira'],
      projects: []
    }
  ],
  personal: [
    { t: 'AI workflow', dg: 'wf', mock: 'workflow', tags: ['Claude Code', 'Agents', 'Notion'], repo: 'claude-workflow',
      d: 'The Claude Code plugin I ship everything with: a Notion ticket becomes a tested, reviewed, merged pull request.',
      pts: ['One orchestrator runs up to three builder agents in parallel', 'Guard rails: protected main, tests before push, QA links checked on production', 'Tracks cost per ticket; every rule traces back to a real incident'] },
    { t: 'Kart racer', dg: 'kart', mock: 'race', tags: ['Three.js', 'WebRTC', 'TypeScript'], repo: 'kart-racer', live: 'https://kart-racer-alpha.vercel.app',
      d: 'A browser kart racer with online multiplayer, split-screen, and phones as controllers.',
      pts: ['Deterministic 60 Hz simulation with client prediction over WebRTC', 'Custom arcade physics and AI drivers tuned by batch simulations', 'Runs on phones, with performance budgets and visual tests on iPhone and iPad'] },
    { t: 'Trip', dg: 'trip', mock: 'map', tags: ['React Native', 'Gemini', 'Supabase'], repo: 'Trip',
      d: 'An iPhone trip planner: every booking in one wallet, a map-first itinerary, and events on your dates.',
      pts: ['AI turns booking PDFs, screenshots and TikTok links into cards and map pins', 'A scored test set measures how well it reads bookings (82.7% today, aiming for 90%)', 'Group trips with live updates and shared expenses'] },
    { t: 'Game night', dg: 'gn', mock: 'cards', tags: ['Realtime', 'Web Audio', 'TypeScript'], repo: 'reverse-speech-app',
      d: 'Party games for a room: one TV hosts, and up to 10 phones join by QR code. No app, no accounts.',
      pts: ['Seven games, including Reverse: copy a word played backwards, then hear your copy flipped', 'No game server: realtime messages with encrypted private answers', 'Tests that play full games across several phones'] },
    { t: 'Broadcast', dg: 'video', mock: 'feedcast', tags: ['Next.js', 'Claude Code', 'Instagram API'], repo: 'broadcast',
      d: 'My own system that schedules, posts and measures short videos across social accounts. ShapeMint taught me that a great product still needs marketing, so I built this.',
      pts: ['A Postgres cron scheduler posts through the Instagram API', 'Runs Claude Code sessions as a video factory, with hard spend caps', 'Compares posts at the same age by hook and style'] },
    { t: 'AI video studio', dg: 'video', mock: 'editor', tags: ['Remotion', 'TTS', 'Whisper'], repo: 'video-editor',
      d: 'Claude writes, voices, animates and renders short videos from a brief, then hands them to Broadcast.',
      pts: ['Local open-source voices, checked word for word against the script with Whisper', 'Animation in code with Remotion and Three.js, timed to the voice', 'One pipeline from idea to a scheduled post'] },
    { t: 'ShapeMint', dg: 'shape', mock: 'shape', photo: 'photos/shapemint-print-knights.jpg', pos: '50% 55%', alt: 'Two 3D-printed knight figures generated with ShapeMint', tags: ['AI', '3D printing', 'Blender'], repo: 'shapeMint',
      d: 'Prompt or photo in, printed object out. Born at Gogentic’s Launchpad, where I led the team and became CTO.',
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
    { t: 'ShapeMint', a: 2025.42, b: 2026.45 },
    { t: 'Going Merry', a: 2026.35, b: 2027 },
    { t: 'PDMI', a: 2026.86, b: 2027, k: 'now' }
  ]
};

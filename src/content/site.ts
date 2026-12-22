// All of the site's words live here. Edit this file to change the copy.
// Sources: Matthew's resume, his notes on each job, and the project repos (Dec 2026).

export type Value = { t: string; d: string };
export type Row = { t: string; d: string; more: string };
export type Cert = { t: string; d: string; img: string };
export type ArcStep = { t: string; d: string };
export type Project = {
  t: string; d: string; tags: string[];
  sk?: string; dg?: string; kind?: string; mock?: string; part?: string; live?: string; repo?: string;
  photo?: string; pos?: string; alt?: string; lead?: boolean; pts?: string[];
};
export type Company = {
  id: string; name: string; when: string; role: string; blurb: string; lesson?: string; note?: string;
  duties: string[]; stack?: string[]; arc?: ArcStep[]; projects: Project[];
};
export type Bar = { t: string; a: number; b: number; k?: 'school' | 'now' };
export type Site = {
  name: string; first: string; last: string; role: string; line: string; value: Value[];
  email: string; resume: string; links: { t: string; h: string }[];
  school: { title: string; degree: string; uni: string; years: string; studied: string; internships: Row[]; leadership: Row[]; certs: Cert[]; clubs: string[] };
  work: Company[]; personal: Project[]; span: { from: number; to: number }; bars: Bar[];
};
export type Detail = { story: string; built: string[] };
export type Shot = { src: string; cap: string; cover?: boolean };

export const PF: Site = {
  name: 'Matthew Sharp',
  first: 'Matthew',
  last: 'Sharp',
  role: 'Software Engineer',
  line: 'I build products and solve complex problems with AI, from the first client call to launch.',
  // The theme of the site: how and why Matthew adds value. Shown under the intro.
  value: [
    { t: 'I know what works', d: 'I test every release at Going Merry and have seen up close which apps and ads win and which don’t. That judgment goes into everything I scope.' },
    { t: 'I start with the problem', d: 'At Gogentic I was on calls with clients, working out what they actually needed, then building it. At Pagan and alfred_ I took ideas from scratch to scoped products.' },
    { t: 'I build for web and mobile', d: 'React and Next.js on the web, React Native and Expo on iPhone and Android. At Pagan I built and maintained cross-platform mobile apps, and on my own I am building Trip, an iPhone app, in React Native.' },
    { t: 'I ship quality, fast', d: 'My Software Studio is a Claude Code workflow built on a real software lifecycle: tickets, parallel builders, tests, review and QA. Every project I ship makes it better.' },
    { t: 'I think past the launch', d: 'A good product still needs users. My Video Studio and Broadcast make, post and measure the marketing, built on what I learned from the ads that worked.' }
  ],
  email: 'matthewsharpdev@gmail.com',
  resume: '/resume.pdf',
  links: [
    { t: 'GitHub', h: 'https://github.com/MattSharp05' },
    { t: 'LinkedIn', h: 'https://www.linkedin.com/in/matthew-sharp-cs' }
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
      { t: 'Context Engineering Certification', d: 'Gogentic.ai Launchpad · 2025', img: '/photos/launchpad-certificate.jpg' }
    ],
    clubs: []
  },
  work: [
    {
      id: 'goingmerry', name: 'Going Merry', when: 'May 2026 – Present', role: 'Product Engineer · Remote',
      blurb: 'Going Merry builds and ships a portfolio of consumer apps. I joined to test releases and give product feedback, and grew into owning products end to end, from market research to launch.',
      lesson: 'Testing every release across a portfolio of apps showed me what makes an app work, and what makes people pay. I bring that to every product I scope.',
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
          d: 'One queue for App Store reviews, support email and in-app reports across 20+ active apps. Claude tags each item, translates it and drafts a reply.',
          part: 'Built it end to end. Replies go back out through the channel they came from, and each category moves from draft-only to auto-send as trust grows.' },
        { t: 'Drift', dg: 'drift', kind: 'Customer-facing', mock: 'site', tags: ['Next.js', 'AI', 'Postgres', 'Stripe Connect'],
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
      id: 'pdmi', name: 'PDMI', when: 'Nov 2026 – Present', role: 'Software Developer, part-time',
      note: 'I have just started at PDMI. Projects will go here as they ship.',
      blurb: 'Much of PDMI’s software is written in COBOL. I build features in it, and my main job is using AI to move that code to modern frameworks. It is a big migration, and I have just started.',
      lesson: 'Using my AI workflow on a large legacy codebase, where testing every change matters most.',
      duties: ['COBOL', 'AI-assisted migration', 'Modernization'],
      projects: []
    },
    {
      id: 'gogentic', name: 'Gogentic.ai', when: 'Jul 2025 – May 2026', role: 'Team lead, then Software Engineer · Remote',
      blurb: 'It started with Gogentic’s Launchpad, a 12-week startup competition. I was made team lead, we built ShapeMint, and it was picked for funding. The CEO then hired me into the company to build AI products for clients.',
      lesson: 'Client calls taught me to find the real need before writing any code. Each client build sharpened my process for shipping fast without breaking things.',
      duties: ['Team lead', 'Pitching', 'Client calls', 'Full-stack', 'AI integrations'],
      arc: [
        { t: 'Launchpad', d: 'Made team lead of 6. Built and pitched weekly.' },
        { t: 'Won the midpoint', d: 'First place at the midpoint check-in.' },
        { t: 'Picked for funding', d: 'ShapeMint continued, with me as CTO.' },
        { t: 'Hired by the CEO', d: 'Picked from the cohort for client work.' },
        { t: 'Client projects', d: 'Z School, a literacy program, an accounting course.' }
      ],
      projects: [
        { t: 'ShapeMint', sk: 'shapemint', dg: 'shape', kind: 'Launchpad · CTO', mock: 'shape', photo: '/photos/shapemint-print-dog.jpg', pos: '50% 48%', alt: 'A full-colour 3D print of a dog, made from a photo with ShapeMint', tags: ['Meshy', 'Blender', 'Stripe'],
          d: 'Turn a prompt or a photo into a 3D model, then order a real print from manufacturing partners.',
          part: 'Led a team of 5–6 developers through 12 weeks of building and weekly pitches to the board. We won the midpoint and were picked for funding. As CTO I kept building with a new team.' },
        { t: 'Z School', kind: 'Client · 3–4 projects', mock: 'site', tags: ['Three.js', 'GPT-4o', 'Canvas LMS'], live: 'https://www.zschool.ai',
          d: 'The zschool.ai website for an AI executive-education school, plus the tools that run its courses.',
          part: 'Built the site, with 3D scenes and a walking 3D guide you can chat with (GPT-4o). Built an admin dashboard that syncs Canvas enrollments, rosters and progress, and a tool that turns course reviews into ranked fixes.' },
        { t: 'Reading games', kind: 'Client · philanthropy program', mock: 'game', tags: ['React', 'ElevenLabs', 'Supabase'],
          d: 'Learning games that help children learn to read, built for a children’s literacy program.',
          part: 'Built several of the games, with AI voice narration, accounts and progress tracking.' },
        { t: 'Crash Course', dg: 'crash', kind: 'Client · accounting course', mock: 'game', tags: ['Three.js', 'OpenAI', 'Supabase'],
          d: 'An accounting course turned into a game. The professor lays out lessons on a 2D map; students walk it in 3D and beat quiz bosses at each checkpoint.',
          part: 'Built the map editor that compiles into a 3D world, an AI tutor that reads the course PDFs and lectures, and quizzes generated from past exams.' }
      ]
    },
    {
      id: 'alfred', name: 'alfred_', when: 'May 2025 – Dec 2025', role: 'Founding intern · Full-stack, part-time',
      blurb: 'An early-stage startup building one dashboard for your whole day: over 20 productivity widgets. I joined as a founding intern, worked as a software and product engineer, and helped decide what to build.',
      lesson: 'Coming up with features from scratch with a founding team, then owning them end to end.',
      duties: ['Brainstorming', 'Feature ideation', 'Full-stack', 'React', 'TypeScript'],
      projects: [
        { t: 'Productivity widgets', kind: 'Product', mock: 'dashboard', tags: ['React', 'TypeScript'],
          d: 'Calendar, email, RSS feeds, habit trackers and more. Each widget is a small app of its own inside one dashboard.',
          part: 'Joined the brainstorming and feature ideation, then built my assigned widgets end to end, front and back.' }
      ]
    },
    {
      id: 'pagan', name: 'Pagan Interactive', when: 'Jan 2025 – Jun 2025', role: 'Software Engineer · Tampa, FL',
      blurb: 'My first job after college, at an app studio in Tampa. I built and maintained cross-platform mobile apps with React, TypeScript and React Native, and helped take them from idea to scoped tickets.',
      lesson: 'Shipping mobile apps for iPhone and Android from one React Native codebase, and scoping them before writing any code.',
      duties: ['React Native', 'Cross-platform mobile', 'React', 'TypeScript', 'Scoping'],
      projects: []
    }
  ],
  personal: [
    { t: 'Software Studio', dg: 'wf', mock: 'workflow', tags: ['Claude Code', 'Agents', 'SDLC'], repo: 'claude-workflow', lead: true,
      d: 'I’ve built products at work and on my own, and every one showed me what works and what doesn’t. Software Studio is where that goes: my Claude Code workflow, with skills, instructions and QA built around a real software development lifecycle. It gets better with every project I ship.',
      pts: ['A Notion ticket becomes a tested, reviewed, merged pull request', 'An orchestrator runs up to three builder agents in parallel, with tests before every push and QA checked on production', 'Every rule comes from a real incident, and every ticket’s cost is tracked'] },
    { t: 'Kart racer', dg: 'kart', mock: 'race', tags: ['Three.js', 'WebRTC', 'TypeScript'], repo: 'kart-racer', live: 'https://kart-racer-alpha.vercel.app',
      d: 'A browser kart racer with online multiplayer, split-screen, and phones as controllers.',
      pts: ['Deterministic 60 Hz simulation with client prediction over WebRTC', 'Custom arcade physics and AI drivers tuned by batch simulations', 'Runs on phones, with performance budgets and visual tests on iPhone and iPad'] },
    { t: 'Trip', dg: 'trip', mock: 'map', tags: ['React Native', 'Expo', 'Gemini', 'Supabase'], repo: 'Trip',
      d: 'An iPhone trip planner built in React Native: every booking in one wallet, a map-first itinerary, and events on your dates.',
      pts: ['AI turns booking PDFs, screenshots and TikTok links into cards and map pins', 'A scored test set measures how well it reads bookings (82.7% today, aiming for 90%)', 'Group trips with live updates and shared expenses'] },
    { t: 'Game night', dg: 'gn', mock: 'cards', tags: ['Realtime', 'Web Audio', 'TypeScript'], repo: 'reverse-speech-app',
      d: 'Party games for a room: one TV hosts, and up to 10 phones join by QR code. No app, no accounts.',
      pts: ['Seven games, including Reverse: copy a word played backwards, then hear your copy flipped', 'No game server: realtime messages with encrypted private answers', 'Tests that play full games across several phones'] },
    { t: 'Broadcast', dg: 'video', mock: 'feedcast', tags: ['Next.js', 'Claude Code', 'Instagram API'], repo: 'broadcast',
      d: 'My own system that schedules, posts and measures short videos across social accounts. ShapeMint taught me that a great product still needs marketing, so I built this.',
      pts: ['A Postgres cron scheduler posts through the Instagram API', 'Runs Claude Code sessions as a video factory, with hard spend caps', 'Compares posts at the same age by hook and style'] },
    { t: 'Video Studio', dg: 'video', mock: 'editor', tags: ['Remotion', 'TTS', 'Whisper'], repo: 'video-editor',
      d: 'Having reviewed which ads and apps perform and which don’t, I built a studio where Claude writes, voices, animates and renders short videos from a brief, then hands them to Broadcast.',
      pts: ['Local open-source voices, checked word for word against the script with Whisper', 'Animation in code with Remotion and Three.js, timed to the voice', 'One pipeline from idea to a scheduled post'] },
    { t: 'ShapeMint', sk: 'shapemint', dg: 'shape', mock: 'shape', photo: '/photos/shapemint-print-knights.jpg', pos: '50% 55%', alt: 'Two 3D-printed knight figures generated with ShapeMint', tags: ['AI', '3D printing', 'Blender'], repo: 'shapeMint',
      d: 'Prompt or photo in, printed object out. Born at Gogentic’s Launchpad, where I led the team and became CTO.',
      pts: ['AI image, AI mesh, Blender repair, print order: one pipeline', 'Five 3D-printing vendors behind one quote and checkout', 'Serverless Blender repairs and hollows meshes to cut print cost'] }
  ],
  // Career bars for the timeline.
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

// Longer write-ups for the project detail view, keyed by project title.
export const details: Record<string, Detail> = {
  'Customer feedback hub': {
    story: 'Feedback for every app arrived in three places, in many languages, and nobody saw all of it. I built one place for all of it.',
    built: ['One queue for App Store reviews, support email and in-app reports', 'Claude tags each item, translates it and drafts a reply, checked against a schema', 'Each category moves from draft-only to human approval to auto-send as trust grows', 'Replies go back out through the channel they came from']
  },
  'Drift': {
    story: 'My first customer-facing product at Going Merry. I ran the market and competitive research, scoped it, and built it with our designer.',
    built: ['Live supplier catalog and a trending marketplace', 'Four storefront themes, plus Shopify and Wix sync', 'Stripe subscriptions and Connect payouts; paid orders go to the supplier automatically', 'A Postgres job queue with retries runs around 40 job types, with 200+ test files']
  },
  'Ask Merry': {
    story: 'A consumer app built around one moment people share: “what does this chat say about us?” I built the AI and the whole back end.',
    built: ['Reads exports from seven messaging apps, or a screen recording', 'Claude streams a structured report that is checked and retried if malformed', 'Paid sections render on the server only after payment; the raw chat is never stored', 'Funnel analytics and tap heatmaps, which grew into the analytics platform']
  },
  'Analytics platform': {
    story: 'The analytics I built for Ask Merry worked, so every app needed it. I turned it into a platform, and made adding it a one-sentence job for an AI agent.',
    built: ['One tracking plan across every app: opens, onboarding, paywall, trial, purchase', 'An MCP server and Claude Code plugin: “connect analytics” wires up tracking', 'Partitioned Postgres with daily rollups into funnels and a live event feed']
  },
  'ShapeMint': {
    story: 'Built in Gogentic’s 12-week Launchpad. I was made team lead of 5–6 developers; we pitched to the board every week and changed the product on their feedback. We won the midpoint and were picked for funding, and I carried on as CTO. When growth stalled on marketing, it taught me that a great product still needs a way to reach people, which is why I built Video Studio and Broadcast.',
    built: ['Prompt or photo to an AI image, then an AI mesh', 'Serverless Blender repairs and hollows the mesh to cut print cost', 'Quotes from five 3D-printing vendors, then Stripe checkout']
  },
  'Z School': {
    story: 'A Gogentic client. I was on the calls with Z School to work out what they needed, then built three things for them.',
    built: ['zschool.ai: about 15 3D scenes and a walking 3D guide you can chat with (GPT-4o, with spend throttling)', 'An admin dashboard that syncs Canvas enrollments, rosters and progress', 'A course feedback tool that turns reviews into fixes ranked by impact and effort']
  },
  'Reading games': {
    story: 'Client work for a children’s literacy program. Details and visuals are kept private at the client’s request.',
    built: ['Multiple learning games that help children learn to read', 'AI voice narration', 'Accounts and progress tracking']
  },
  'Crash Course': {
    story: 'An accounting course rebuilt as a game, which the professor can edit without writing code.',
    built: ['A 2D map editor that compiles into a walkable 3D world', 'Quiz bosses, XP, levels and badges at each checkpoint', 'An AI tutor that reads the course PDFs and lectures', 'Quizzes generated from the material or parsed from past exams']
  },
  'Productivity widgets': {
    story: 'At alfred_ we brainstormed what a “dashboard for your whole day” should hold, then each of us owned widgets end to end.',
    built: ['Joined brainstorming and feature ideation with the founders', 'Built my assigned widgets front and back end']
  },
  'Software Studio': {
    story: 'Every project I built, at work and on my own, showed me where AI coding goes wrong: skipped tests, lost context, silent regressions. I turned each lesson into a rule, a skill or a check, and the result is the workflow I now ship everything with. It runs the same software lifecycle a good team would, and it is rebuilt a little after every project.',
    built: ['Plan: a Notion ticket is scoped and broken into tasks', 'Build: an orchestrator runs up to three Claude Code builders in parallel', 'Test and review: tests before every push, a protected main branch, code review', 'QA: links checked on production before a ticket closes', 'Learn: every incident becomes a rule; cost per ticket is tracked']
  },
  'Kart racer': {
    story: 'Most of the rules in my Software Studio came from building this. A real-time multiplayer game is about as unforgiving as software gets.',
    built: ['A fixed 60 Hz simulation that gives the same result every time', 'Host-authoritative netcode with prediction, tested on bad networks', 'Split-screen, AI drivers, and phones as controllers', 'Performance budgets and visual tests on iPhone and iPad']
  },
  'Trip': {
    story: 'Trip bookings end up scattered across email, screenshots and TikToks. Trip puts all of it in one place, on a map.',
    built: ['AI reads booking PDFs, screenshots and TikTok links into cards and map pins', 'A scored test set in CI measures how well it reads bookings (82.7%, aiming for 90%)', 'Map-first itinerary, events on your dates, group trips with shared expenses']
  },
  'Game night': {
    story: 'Designed and directed with AI agents: one TV, everyone’s phones, no app to install.',
    built: ['Seven party games, including Reverse', 'No game server: realtime messages with encrypted private answers', 'Tests that play full games across several phones']
  },
  'Broadcast': {
    story: 'ShapeMint stalled on marketing, not product. So I built my own system to post short videos and learn from the numbers.',
    built: ['Schedules and posts through the Instagram API', 'Runs Claude Code sessions as a video factory, with hard spend caps', 'Compares posts at the same age by hook and style, and feeds that into the next idea']
  },
  'Video Studio': {
    story: 'The other half of Broadcast. From reviewing ads that worked and didn’t, I knew what a good short video needs; this makes them from a brief.',
    built: ['Claude writes the script and plans the shots', 'Local open-source voices, checked word for word against the script with Whisper', 'Animation in code with Remotion and Three.js, timed to the voice', 'Hands the finished video to Broadcast to post and measure']
  }
};

// Real screenshots per project (demo data only). Captured Dec 2026 from the repos and live sites.
export const shots: Record<string, Shot[]> = {
 "Customer feedback hub": [
  {
   "src": "/shots/feedback/01-unified-queue.jpg",
   "cap": "One queue for reviews, email and in-app reports, each tagged by Claude"
  },
  {
   "src": "/shots/feedback/02-ai-drafted-reply.jpg",
   "cap": "A refund email with Claude’s category, action item and drafted reply"
  },
  {
   "src": "/shots/feedback/03-translated-review.jpg",
   "cap": "A German review, translated, with a reply in German"
  },
  {
   "src": "/shots/feedback/04-automation-trust-modes.jpg",
   "cap": "Trust per category: draft only, human approval or auto-send"
  }
 ],
 "Drift": [
  {
   "src": "/shots/drift/01-landing.jpg",
   "cap": "The landing page"
  },
  {
   "src": "/shots/drift/06-dashboard.jpg",
   "cap": "The merchant dashboard: sales, profit and what needs attention"
  },
  {
   "src": "/shots/drift/05-storefront-templates.jpg",
   "cap": "A storefront template on desktop and phone"
  },
  {
   "src": "/shots/drift/07-orders.jpg",
   "cap": "Orders flow to the supplier automatically"
  },
  {
   "src": "/shots/drift/02-find-products.jpg",
   "cap": "Finding products to sell"
  },
  {
   "src": "/shots/drift/03-store-builder.jpg",
   "cap": "A generated product page"
  },
  {
   "src": "/shots/drift/04-orders-flow.jpg",
   "cap": "Profit on every order"
  }
 ],
 "Ask Merry": [
  {
   "src": "/shots/merry/01-landing.jpg",
   "cap": "The landing page"
  },
  {
   "src": "/shots/merry/05-report.jpg",
   "cap": "The report: a headline verdict and Merry’s letter"
  },
  {
   "src": "/shots/merry/04-who-talks-more.jpg",
   "cap": "Stats from the chat"
  },
  {
   "src": "/shots/merry/02-upload-step.jpg",
   "cap": "Uploading a chat export or screen recording"
  },
  {
   "src": "/shots/merry/03-reading-animation.jpg",
   "cap": "Merry reading through the chat"
  },
  {
   "src": "/shots/merry/06-who-cares-more.jpg",
   "cap": "A report chapter"
  }
 ],
 "Analytics platform": [
  {
   "src": "/shots/analytics/02-onboarding-funnel.jpg",
   "cap": "An onboarding funnel, with the worst drop-off in red"
  },
  {
   "src": "/shots/analytics/04-live-event-feed.jpg",
   "cap": "The live event feed"
  },
  {
   "src": "/shots/analytics/03-drift-funnel.jpg",
   "cap": "The same funnel view for another app"
  },
  {
   "src": "/shots/analytics/01-apps-overview.jpg",
   "cap": "Every app at a glance"
  }
 ],
 "shapemint": [
  {
   "src": "/shots/shapemint/04-3d-viewer-print-quotes.jpg",
   "cap": "The 3D model with print quotes by material (demo model)"
  },
  {
   "src": "/shots/shapemint/03-ai-design-preview.jpg",
   "cap": "The AI design, ready to turn into a mesh"
  },
  {
   "src": "/shots/shapemint/02-create-from-photo.jpg",
   "cap": "Start from a prompt or a photo"
  },
  {
   "src": "/shots/shapemint/05-vendor-comparison.jpg",
   "cap": "Print vendors compared by price and time"
  },
  {
   "src": "/shots/shapemint/06-checkout.jpg",
   "cap": "Checkout with Stripe"
  },
  {
   "src": "/shots/shapemint/01-landing.jpg",
   "cap": "The landing page"
  }
 ],
 "Z School": [
  {
   "src": "/shots/zschool/01-hero.jpg",
   "cap": "zschool.ai, with the 3D guide in the corner"
  },
  {
   "src": "/shots/zschool/02-ai-guide-chat.jpg",
   "cap": "Chatting with the 3D guide"
  },
  {
   "src": "/shots/canvas/01-dashboard.jpg",
   "cap": "The Canvas enrollment dashboard (demo data)"
  },
  {
   "src": "/shots/zschool/03-technology-3d.jpg",
   "cap": "A 3D scene on the technology page"
  },
  {
   "src": "/shots/canvas/02-enrollments-roster.jpg",
   "cap": "Rosters synced from Canvas"
  },
  {
   "src": "/shots/canvas/03-progress-tracking.jpg",
   "cap": "Progress, with at-risk learners flagged"
  },
  {
   "src": "/shots/canvas/05-identity-dedupe.jpg",
   "cap": "Duplicate student records grouped for merging"
  },
  {
   "src": "/shots/coursefb/02-smart-filters.jpg",
   "cap": "The course feedback tool: reviews filtered into fixes"
  },
  {
   "src": "/shots/zschool/04-executive-programs.jpg",
   "cap": "The programs page"
  }
 ],
 "Crash Course": [
  {
   "src": "/shots/crash/03-3d-world.jpg",
   "cap": "Walking the course as a 3D world"
  },
  {
   "src": "/shots/crash/02-map-editor-2d.jpg",
   "cap": "The professor’s 2D map editor"
  },
  {
   "src": "/shots/crash/05-quiz-boss-battle.jpg",
   "cap": "A quiz boss at a checkpoint"
  },
  {
   "src": "/shots/crash/06-ai-tutor-chat.jpg",
   "cap": "The AI tutor, inside the world"
  },
  {
   "src": "/shots/crash/04-map-overview-progress.jpg",
   "cap": "Progress through the course"
  },
  {
   "src": "/shots/crash/01-landing.jpg",
   "cap": "The landing page"
  }
 ],
 "Software Studio": [
  {
   "src": "/shots/workflow/01-plugin-structure.jpg",
   "cap": "The plugin: skills for every stage of the lifecycle"
  },
  {
   "src": "/shots/workflow/02-definition-of-done.jpg",
   "cap": "Definition of Ready and Definition of Done"
  },
  {
   "src": "/shots/workflow/03-lessons-learned.jpg",
   "cap": "Lessons learned, each traced to the project it came from"
  },
  {
   "src": "/shots/workflow/04-protect-main-hook.jpg",
   "cap": "A guard rail that blocks pushes to main and skipped checks"
  }
 ],
 "Kart racer": [
  {
   "src": "/shots/kart/02-race-corner.jpg",
   "cap": "Mid-race, in first"
  },
  {
   "src": "/shots/kart/04-split-screen-4p.jpg",
   "cap": "Four-player split-screen"
  },
  {
   "src": "/shots/kart/01-title.jpg",
   "cap": "The title screen"
  },
  {
   "src": "/shots/kart/03-canopy-rush.jpg",
   "cap": "Canopy Rush"
  },
  {
   "src": "/shots/kart/05-track-select.jpg",
   "cap": "Six original tracks"
  },
  {
   "src": "/shots/kart/06-add-controllers.jpg",
   "cap": "Pair phones as controllers by QR code"
  },
  {
   "src": "/shots/kart/07-phone-controller.jpg",
   "cap": "The phone controller"
  }
 ],
 "Trip": [
  {
   "src": "/shots/trip/02-plan-day-map.jpg",
   "cap": "A day’s plan on the map, with travel times"
  },
  {
   "src": "/shots/trip/03-wallet.jpg",
   "cap": "Every booking in one wallet"
  },
  {
   "src": "/shots/trip/01-trips-overview.jpg",
   "cap": "All your trips"
  },
  {
   "src": "/shots/trip/05-group-arrival-globe.jpg",
   "cap": "Group trips: who lands when"
  },
  {
   "src": "/shots/trip/04-flight-booking-card.jpg",
   "cap": "A flight card"
  },
  {
   "src": "/shots/trip/06-tiktok-to-places.jpg",
   "cap": "A TikTok link turned into places"
  }
 ],
 "Game night": [
  {
   "src": "/shots/gamenight/02-tv-lobby-qr.jpg",
   "cap": "The TV lobby: scan to join, pick a game"
  },
  {
   "src": "/shots/gamenight/03-tv-reverse-results.jpg",
   "cap": "Reverse: everyone’s guesses"
  },
  {
   "src": "/shots/gamenight/05-tv-quip-result.jpg",
   "cap": "A vote result on the TV"
  },
  {
   "src": "/shots/gamenight/07-phone-reverse-decode.jpg",
   "cap": "Decoding a backwards word on a phone"
  },
  {
   "src": "/shots/gamenight/08-phone-quip-answer.jpg",
   "cap": "Answering a prompt on a phone"
  },
  {
   "src": "/shots/gamenight/01-tv-home.jpg",
   "cap": "The home screen"
  }
 ],
 "Broadcast": [
  {
   "src": "/shots/broadcast/01-workflow-schedule.jpg",
   "cap": "Every account’s queue and history on one canvas (sandbox data)"
  },
  {
   "src": "/shots/broadcast/03-insights-by-hook.jpg",
   "cap": "Results grouped by hook, with written hypotheses"
  },
  {
   "src": "/shots/broadcast/02-tracking.jpg",
   "cap": "Daily views"
  },
  {
   "src": "/shots/broadcast/06-routine-running.jpg",
   "cap": "A posting routine with a spend cap"
  },
  {
   "src": "/shots/broadcast/05-factory-style-step.jpg",
   "cap": "The video factory’s style step"
  },
  {
   "src": "/shots/broadcast/04-posts-table.jpg",
   "cap": "Every post, filterable by hook, style and voice"
  }
 ],
 "Video Studio": [
  {
   "src": "/shots/video/01-code-history-hook.jpg",
   "cap": "A frame from a code-history explainer"
  },
  {
   "src": "/shots/video/04-code-history-claude.jpg",
   "cap": "Same video, later scene"
  },
  {
   "src": "/shots/video/05-trip-promo-luminous.jpg",
   "cap": "A Trip promo frame"
  },
  {
   "src": "/shots/video/02-code-history-switches.jpg",
   "cap": "Animated in code with Remotion and Three.js"
  },
  {
   "src": "/shots/video/03-code-history-terminal.jpg",
   "cap": "Timed to the voiceover"
  },
  {
   "src": "/shots/video/06-remotion-studio.jpg",
   "cap": "The composition in Remotion Studio"
  }
 ]
};

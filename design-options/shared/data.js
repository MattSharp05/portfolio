// One content file for all three design options.
// Sources: resume (Dec 2026 draft) and the Going Merry write-up. Anything still marked "placeholder" needs input.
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
      stack: ['React', 'TypeScript', 'Supabase', 'Stripe', 'Resend', 'Vercel', 'MCP'],
      arc: [
        { t: 'QA and testing', d: 'Tested every release: UI, UX, flows, bugs.' },
        { t: 'Feedback hub', d: 'First full-stack build, an internal tool.' },
        { t: 'Drift', d: 'First customer product, scoped to shipped.' },
        { t: 'Ask Merry', d: 'Built the AI and the whole back end.' },
        { t: 'Analytics platform', d: 'Tracking for every app, via MCP.' }
      ],
      projects: [
        { t: 'Customer feedback hub', kind: 'Internal tool', mock: 'feedback', tags: ['Internal', 'AI', 'Full-stack'],
          d: 'One dashboard for feedback from about 50 apps: in-app chat, support email and App Store reviews. AI tags, sorts and translates it, then drafts replies and action items.',
          part: 'Built it end to end. Automations now answer common issues like payments and cancellations.' },
        { t: 'Drift', kind: 'Customer-facing', mock: 'site', tags: ['Customer-facing', 'AI', 'Scoped to shipped'],
          d: 'AI-powered dropshipping: product discovery, storefront generation and order automation.',
          part: 'Scoped it, ran the market and competitive research, shaped features and architecture, built front and back end with our designer, then maintained and tested it.' },
        { t: 'Ask Merry', kind: 'Customer-facing', mock: 'assistant', tags: ['Customer-facing', 'AI', 'Back end'],
          d: 'AI chat analysis that gives insight into your conversations and relationships.',
          part: 'Built from the designer’s work: the AI integrations and the full back end, with Stripe, Resend, Supabase and Vercel.' },
        { t: 'Analytics platform', kind: 'Internal tool', mock: 'dashboard', tags: ['Internal', 'MCP', 'Analytics'],
          d: 'One analytics home for every app and project: onboarding funnels, click heatmaps and more.',
          part: 'Grew out of the Ask Merry analytics page. I built an MCP server so other developers connect their apps and get tracking automatically.' }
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
        { t: 'Accounting project', mock: 'ledger', tags: ['Client', 'Placeholder'], d: 'Placeholder: what it was and who it was for.' },
        { t: 'Websites', mock: 'site', tags: ['Client', 'Web'], d: 'Placeholder: the client sites you designed and shipped.' },
        { t: 'B2B game', mock: 'game', tags: ['Client', 'Game'], d: 'Placeholder: what the game taught or sold, and who played it.' },
        { t: 'ShapeMint', mock: 'shape', tags: ['Launchpad', 'CTO', 'AI'], d: 'Generate 3D-printable objects with AI, then print them.',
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
    { t: 'AI workflow', d: 'The agent workflow I build everything with: plan, build, test, ship.', mock: 'workflow', tags: ['Agents', 'Claude Code'], repo: 'claude-workflow' },
    { t: 'Kart racer', d: 'A kart racing game, from physics to track design.', mock: 'race', tags: ['Game', '3D'], repo: 'kart-racer' },
    { t: 'Trip', d: 'A travel app for planning and sharing trips.', mock: 'map', tags: ['Travel'], repo: 'Trip' },
    { t: 'Game night', d: 'Party games for a room full of phones.', mock: 'cards', tags: ['Multiplayer'], repo: '' },
    { t: 'Broadcast', d: 'Publishing to many channels from one place.', mock: 'feedcast', tags: ['Media', 'AI'], repo: 'broadcast' },
    { t: 'Video editor', d: 'An AI-assisted video editor.', mock: 'editor', tags: ['Video', 'AI'], repo: 'video-editor' },
    { t: 'ShapeMint', d: 'AI-generated, 3D-printable objects. Started at Gogentic’s Launchpad, where I am now CTO.', mock: 'shape', tags: ['AI', '3D printing'], repo: 'shapeMint' }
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

// One content file for all three design options, so they are compared on design alone.
// Every line of copy here is placeholder until we go through the resume together.
window.PF = {
  name: 'Matt Sharp',
  first: 'Matt',
  last: 'Sharp',
  role: 'Product-minded AI engineer',
  line: 'I scope, test and build AI products, at work and on my own time.',
  email: 'hello@yourdomain.com',
  links: [
    { t: 'GitHub', h: 'https://github.com/mattsharp05' },
    { t: 'LinkedIn', h: '#' },
    { t: 'Resume', h: '#' }
  ],
  stats: [
    { n: 4, l: 'Teams I have worked in' },
    { n: 4, l: 'Launches at Going Merry' },
    { n: 6, l: 'Personal apps built' },
    { n: 1, l: 'Degree, framed on the wall' }
  ],
  school: {
    title: 'School',
    degree: 'Degree and major',
    uni: 'University name',
    years: 'Year – Year',
    studied: 'Two or three lines on what you studied, the classes that stuck, and how it pointed you toward product and AI work.',
    internships: [
      { t: 'Internship one', d: 'Company · Summer' },
      { t: 'Internship two', d: 'Company · Summer' }
    ],
    clubs: ['Club or society', 'Club or society', 'Club or society'],
    photos: ['Graduation photo', 'Degree photo', 'Campus or club photo']
  },
  work: [
    {
      id: 'goingmerry', name: 'Going Merry', when: 'Start – End', role: 'Your title',
      blurb: 'The main chapter: what Going Merry does, the team you sat in, and the product work you owned from scoping to testing.',
      duties: ['Product testing', 'Scoping', 'Specs', 'QA', 'Launches'],
      projects: [
        { t: 'Drift', d: 'What Drift is and the part you played in shipping it.', mock: 'chat', tags: ['AI', 'Product'] },
        { t: 'Ask Mary', d: 'The assistant, who used it, and what you scoped and tested.', mock: 'assistant', tags: ['AI', 'Testing'] },
        { t: 'Analytics dashboard', d: 'The numbers it surfaced and the decisions it changed.', mock: 'dashboard', tags: ['Data', 'Scoping'] },
        { t: 'Customer feedback hub', d: 'Where feedback landed and how it reached the roadmap.', mock: 'feedback', tags: ['Ops', 'Product'] }
      ]
    },
    {
      id: 'pdmi', name: 'PDMI', when: 'Now', role: 'Your title', small: true,
      blurb: 'Just started. A short note on the role and what you are taking on first.',
      duties: ['New'],
      projects: []
    },
    {
      id: 'gogentic', name: 'Gogentic', when: 'Start – End', role: 'Your title',
      blurb: 'Agency-style work across clients: an accounting tool, client websites, a B2B game and Shapement.',
      duties: ['Build', 'Client work', 'Web'],
      projects: [
        { t: 'Accounting project', d: 'The workflow it replaced and how it was built.', mock: 'ledger', tags: ['Fintech'] },
        { t: 'Websites', d: 'Client sites designed and shipped.', mock: 'site', tags: ['Web'] },
        { t: 'B2B game', d: 'A game built for a business audience.', mock: 'game', tags: ['Game'] },
        { t: 'Shapement', d: 'Started here, carried on as a personal project.', mock: 'shape', tags: ['App', 'Also personal'] }
      ]
    },
    {
      id: 'alfred', name: 'Alfred', when: 'Start – End', role: 'Your title',
      blurb: 'Where it started professionally. What Alfred is and what you worked on.',
      duties: ['Your duties'],
      projects: [
        { t: 'Alfred project', d: 'One line on the main thing you built or ran.', mock: 'dashboard', tags: ['Tag'] }
      ]
    }
  ],
  personal: [
    { t: 'AI workflow', d: 'The agent workflow I build everything with: planning, coding, testing, shipping.', mock: 'workflow', tags: ['Agents', 'Claude Code'] },
    { t: 'Kart racer', d: 'A kart racing game, from physics to track design.', mock: 'race', tags: ['Game', '3D'] },
    { t: 'Trip', d: 'A travel app for planning and sharing trips.', mock: 'map', tags: ['Mobile', 'Travel'] },
    { t: 'Game night', d: 'Party games for a room full of phones.', mock: 'cards', tags: ['Multiplayer'] },
    { t: 'Broadcast', d: 'Publishing to many channels from one place.', mock: 'feedcast', tags: ['Media', 'AI'] },
    { t: 'Video editor', d: 'An AI-assisted video editor.', mock: 'editor', tags: ['Video', 'AI'] },
    { t: 'Shapement', d: 'The same Shapement as in Gogentic, continued on my own.', mock: 'shape', tags: ['App'] }
  ],
  // Rough career bars for the timeline view; years are placeholders.
  span: { from: 2019, to: 2027 },
  bars: [
    { t: 'School', a: 2019, b: 2023 },
    { t: 'Alfred', a: 2022, b: 2023.5 },
    { t: 'Gogentic', a: 2023.4, b: 2024.8 },
    { t: 'Going Merry', a: 2024.6, b: 2026.8 },
    { t: 'PDMI', a: 2026.7, b: 2027 }
  ]
};

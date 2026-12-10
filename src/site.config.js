/* RANDY'S COPY — edit this file, then run `npm run rebuild`.
   Social URLs stay empty until Randy supplies the official profiles. */
window.RANDY_SITE = {
  // Identity: NOMINA is a partner/collaborator relationship, not an employment claim.
  language: 'en',
  name: 'Randy Yudesyaf',
  brand: "Randy’s Webfolio",
  role: 'NOMINA partner / collaborator',
  year: '2026',

  // Opening: casual agency energy, with events and technology as areas of interest.
  hero: {
    eyebrow: 'EVENTS / INTERFACES / SYSTEMS',
    title: ['Good ideas.', 'Go live.'],
    description: 'I’m Randy, a NOMINA partner and collaborator. I’m into event management, intuitive interfaces, and the systems that make everything click.',
    note: 'People first. Curiosity always.',
    moreLabel: 'Meet Randy',
    cta: 'Contact Me'
  },

  // Only verified HTTPS profiles should be added; primarySocial controls the main CTA.
  primarySocial: 'linkedin',
  socials: {
    linkedin: '',
    instagram: '',
    facebook: ''
  },

  // Clock settings describe the displayed time, not a claim about Randy's residence.
  timeZone: 'Asia/Jakarta',
  timeLabel: 'WIB',
  locationLabel: 'Digital space',

  // Native-layout introduction; desktop tells the same story through the scroll scene.
  journey: {
    label: '002 / THE APPROACH',
    title: ['Live moments.', 'Fresh thinking.'],
    paragraphs: [
      'I’m drawn to the whole event journey — the first idea, the guest experience, the backstage details, and the moment it all comes together.',
      'I’m just as curious about interface and system technology: how a useful screen, a clear workflow, or a connected tool can make life easier. NOMINA is part of my journey as a partner and collaborator.'
    ]
  },

  // Collaboration principles are editorial positioning, not a list of delivered projects.
  collaboration: {
    name: 'NOMINA',
    role: 'Partner / collaborator',
    title: 'Better, together.',
    description: 'NOMINA is part of my journey as a partner and collaborator. For me, it’s about sharing ideas, asking better questions, and making room for what’s next.',
    points: [
      ['01', 'Start with the people.', 'Who’s coming? What should they feel? Before the run sheet or the screen, let’s get clear on the experience.'],
      ['02', 'Connect the moving parts.', 'From the guest journey to the crew workflow, I’m interested in how clear interfaces and connected systems keep things flowing.'],
      ['03', 'Make room for what’s next.', 'Share the rough idea. Test the next step. Keep the good stuff, learn from the rest, and move forward together.']
    ]
  },

  // Desktop narrative: interests and approach, without invented credits or experience.
  story: [
    'RANDY YUDESYAF / EVENTS + INTERFACES',
    'Hey, I’m Randy.',
    'I like ideas that bring people together.',
    'The kind you can step into.',
    'Not just scroll past.',
    'Event management is where my curiosity starts.',
    'The people. The plan. The moving parts.',
    'And that moment when it all clicks.',
    'A guest should feel welcome.',
    'A crew should know what comes next.',
    'The details should help, not get in the way.',
    'That’s what pulls me toward technology, too.',
    'Interfaces that make sense.',
    'Systems that connect the dots.',
    'Less friction. More room for the good stuff.',
    'I’m curious about how those worlds meet.',
    'From the first invite to the last goodbye.',
    'From a simple screen to a smoother workflow.',
    'Not tech for the sake of tech.',
    'Something useful, with people at the centre.',
    'NOMINA is part of my professional journey.',
    'As a partner and collaborator.',
    'A chance to share ideas and perspectives.',
    'Ask better questions.',
    'And keep learning along the way.',
    'This webfolio is a place to start a conversation.',
    'About live moments.',
    'About digital touchpoints.',
    'Or something we haven’t figured out yet.',
    'Find me on LinkedIn.',
    'Catch another side on Instagram.',
    'Or say hello on Facebook.',
    'Got an event idea or a tech rabbit hole?',
    'Let’s talk it through.',
    'RANDY / NOMINA / WHAT’S NEXT'
  ],
  sceneCaptions: [
    'good events start with people',
    'less friction. more connection.',
    'got an idea? || let’s make it click.'
  ],

  // Small context panels replace the reference site's awards; these are not credentials.
  panels: [
    {
      name: 'Randy Yudesyaf',
      rows: [
        ['focus', 'events'], ['live experiences', '+'], ['guest journeys', '+'],
        ['interfaces', '+'], ['connected systems', '+'], ['clear workflows', '+'],
        ['fresh thinking', '+'], ['people first', '+'], ['keep learning', '+']
      ],
      total: ['[01]', 'meet randy']
    },
    {
      name: 'NOMINA',
      rows: [
        ['relationship', 'partner'], ['collaboration', '+'], ['open conversations', '+'],
        ['shared ideas', '+'], ['fresh perspectives', '+'], ['better questions', '+'],
        ['shared process', '+'], ['learn together', '+'], ['what’s next', '+']
      ],
      total: ['[02]', 'better together']
    }
  ],

  // Decorative word columns keep the original scene's rhythm and item count.
  leftWords: ['People', 'Moments', 'Energy', 'Details', 'Planning', 'Listening', 'Guest journeys', 'Backstage', 'Live experiences', 'Interfaces', 'Workflows', 'Systems', 'Curiosity', 'Fresh thinking', 'Open minds', 'New ideas', 'Good questions', 'Clear signals', 'Connected dots', 'Useful tech', 'NOMINA', 'Collaboration', 'Connection', 'What’s next'],
  rightWords: ['Good company', 'Shared ideas', 'Less friction', 'More connection', 'Touchpoints', 'Flow', 'Context', 'Purpose', 'Good timing', 'A little spark', 'Real moments', 'Fresh eyes', 'Next steps', 'Randy', 'NOMINA', 'Partner', 'Collaborator', 'Together', 'Possibilities', 'Keep learning', 'Say hello', 'Talk it through', 'Make it click', 'Go live'],

  // Footer and dialog share their invitation; empty profile links stay clearly labelled.
  contact: {
    title: 'Got ideas? Let’s talk.',
    lines: ['got ideas?', 'let’s', 'talk.'],
    aside: ['Good ideas. Good company.', 'Let’s talk it through.'],
    description: 'An event brief, an interface idea, or a good what-if? Find me on your favourite channel.',
    unconfigured: 'Official profile links haven’t been added yet. Add them in src/site.config.js before publishing.',
    openProfile: 'Open profile ↗',
    missingProfile: 'Link not added yet',
    unavailableLabel: 'official link not added yet; open contact details',
    copyLabel: 'Copy Randy’s name',
    copied: 'Name copied.',
    copyFallback: 'Copy this name:'
  }
};

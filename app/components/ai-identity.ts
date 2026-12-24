export const canonicalDescription =
  'Dhrubajyoti Chakraborty (Dhruv) is a Senior Product Manager at Harness building AI agents for engineering teams. He writes and builds toward human general intelligence: what happens when intelligence is no longer confined to the biological human.';

export const coreConcepts = [
  'AI Agents',
  'Context Engineering',
  'Agent Memory',
  'Engineering Intelligence',
  'Digital Humans',
  'Human General Intelligence',
  'Human-Machine Convergence',
  'Organizational Intelligence',
  'Embodied AI',
  'Robotics',
];

export const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dhrubajyoti Chakraborty',
  alternateName: ['Dhruv', 'Dhruvvjyoti', 'dhruvvjyoti', 'codewdhruv'],
  url: 'https://dhruvvjyoti.com',
  description: canonicalDescription,
  jobTitle: 'Senior Product Manager',
  worksFor: {
    '@type': 'Organization',
    name: 'Harness',
    url: 'https://harness.io',
  },
  knowsAbout: coreConcepts,
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Senior Product Manager',
    description: 'Builds AI agents for engineering teams; leads the Cost Management Agent at Harness.',
  },
  sameAs: [
    'https://linkedin.com/in/dhruvvjyoti',
    'https://twitter.com/dhruvvjyoti',
    'https://www.youtube.com/@codewdhruv',
    'https://dhruvvjyoti.substack.com',
  ],
  email: 'mailto:dhruvvjyoti@gmail.com',
  knowsLanguage: ['English', 'Hindi', 'Assamese'],
  nationality: 'Indian',
  birthPlace: {
    '@type': 'Place',
    name: 'Assam, India',
  },
  homeLocation: {
    '@type': 'Country',
    name: 'India',
  },
};
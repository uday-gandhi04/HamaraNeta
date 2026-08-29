export const pilotConstituency = {
  name: 'Shegaon',
  district: 'Buldhana',
  state: 'Maharashtra',
  assembly: 'Jalgaon (Jamod)',
  lokSabha: 'Buldhana',
  trackedProjects: 42,
  completedProjects: 24,
  ongoingProjects: 11,
  delayedProjects: 7,
};

export const pilotPoliticians = [
  {
    slug: 'sanjay-kute',
    name: 'Sanjay Kute',
    fullName: 'Sanjay Shriram Kute',
    office: 'MLA',
    constituency: 'Jalgaon (Jamod)',
    party: 'BJP',
    score: 6.4,
    confidence: 'HIGH',
    scores: { legislative: 5.2, development: 7.1, publicMoney: 6.8, representation: 6.0, transparency: 8.4 },
    metrics: [
      { label: 'Assembly attendance', value: '82.6%', note: '2019–2024 term' },
      { label: 'Questions asked', value: '13', note: '2019–2024 term' },
      { label: 'State average', value: '204.8', note: 'questions asked' },
    ],
    history: [
      { year: 2014, text: 'Elected · Jalgaon (Jamod)' },
      { year: 2019, text: 'Re-elected · Jalgaon (Jamod)' },
      { year: 2024, text: 'Re-elected · Current term' },
      { year: 2026, text: 'HamaraNeta tracking starts', current: true },
    ],
    bio: 'Prototype profile. Detailed biography and current-term metrics will be populated from verified public records.',
  },
  {
    slug: 'prataprao-jadhav',
    name: 'Prataprao Jadhav',
    fullName: 'Prataprao Ganpatrao Jadhav',
    office: 'MP',
    constituency: 'Buldhana',
    party: 'Shiv Sena',
    score: 7.2,
    confidence: 'HIGH',
    scores: { legislative: 7.0, development: 7.5, publicMoney: 7.5, representation: 7.0, transparency: 7.8 },
    metrics: [
      { label: 'Parliament attendance', value: '71%', note: '17th Lok Sabha' },
      { label: 'Questions asked', value: '473', note: '17th Lok Sabha' },
      { label: 'Debates', value: '48', note: '17th Lok Sabha' },
    ],
    history: [
      { year: 2019, text: 'Elected · Buldhana' },
      { year: 2024, text: 'Re-elected · Current term' },
      { year: 2026, text: 'HamaraNeta tracking starts', current: true },
    ],
    bio: 'Prototype profile. Current-term parliamentary and constituency data will be populated from verified public records.',
  },
];

export const pilotProjects = [
  { name: 'Road and streetscape works', category: 'Infrastructure', status: 'COMPLETED', amount: '₹2.10 Cr', locality: 'Shegaon' },
  { name: 'Municipal water infrastructure', category: 'Water', status: 'ONGOING', amount: '₹1.48 Cr', locality: 'Shegaon' },
  { name: 'School improvement works', category: 'Education', status: 'COMPLETED', amount: '₹0.76 Cr', locality: 'Shegaon' },
  { name: 'Health facility upgrade', category: 'Healthcare', status: 'DELAYED', amount: '₹0.42 Cr', locality: 'Shegaon' },
];

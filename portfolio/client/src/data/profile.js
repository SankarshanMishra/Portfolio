// Static profile content. Edit this file to update the About, Experience,
// Publications and Skills sections. Projects come from the API instead.

export const profile = {
  name: 'Sankarshan Mishra',
  role: 'Software Engineer & Researcher',
  tagline:
    'I build privacy-first web products and research how machine learning can make real-world systems more resilient.',
  email: 'sankarshanmishramuj@gmail.com',
  links: {
    github: 'https://github.com/SankarshanMishra',
    linkedin: 'https://www.linkedin.com/in/sankarshanmishra/',
    resume: '' // optional: add a link to your resume PDF to show a "Résumé" button
  },
  about: [
    'I work across the stack — from React and TypeScript front ends to Node.js services — and I care about clean, modular architecture that follows SOLID principles.',
    'On the research side, I study forecasting and optimization: combining large language models with classical time-series methods, and benchmarking metaheuristic algorithms rigorously.'
  ]
};

export const experience = [
  {
    title: 'Research Intern',
    org: 'IIT (BHU) Varanasi',
    period: 'May – Jul 2026',
    points: ['Research on fMRI data.']
  }
];

export const publications = [
  {
    type: 'Paper',
    title: 'Empirical Evaluation of AOA and PeAOA',
    venue: 'Accepted and presented at HITA 2026',
    link: ''
  },
  {
    type: 'Patent',
    title: 'A Method and System for AI-Driven Cross-Market Startup Success Pattern Mining and Opportunity Recommendation',
    venue: 'First inventor · App. No. 202611101585 A · Published 2 Oct 2026',
    link: ''
  }
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python'] },
  { group: 'Web', items: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'] },
  { group: 'ML & Research', items: ['Time-series forecasting', 'ARIMA', 'Holt-Winters', 'LLMs', 'Statistical testing'] },
  { group: 'Practices', items: ['SOLID design', 'Privacy-first architecture', 'Testing', 'Git'] }
];

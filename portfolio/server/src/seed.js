// Seed data for projects (run with: cd server && node src/seed.js)
const Project = require('./models/Project');

const projects = [
  { title: 'Sorora', shortDescription: 'AI-driven women\'s health app', fullDescription: 'Privacy-first design with on-device processing of sensitive data and minimized backend storage; modular service architecture following SOLID principles.', tags: ['Web'], stack: ['React', 'TypeScript'], links: { live: 'sorora.health', repo: 'github.com/SankarshanMishra' }, featured: false },
  { title: 'LLM-Augmented Supply Chain Resilience Analytics', shortDescription: 'LLM-augmented demand-forecasting framework (ARIMA, Holt-Winters) evaluated on 45 supply-chain disruption events using counterfactual analysis and statistical testing', fullDescription: '', tags: ['ML/Research'], stack: ['Python'], links: { live: '', repo: '' }, featured: false },
  { title: 'Empirical Evaluation of AOA and PeAOA', shortDescription: 'Benchmarked two optimization algorithms on solution quality, convergence, and runtime', fullDescription: '', tags: ['Systems'], stack: ['Python'], links: { live: '', repo: '' }, featured: false },
  { title: 'Crossing the Snake', shortDescription: 'Two-player Snake/Tic-Tac-Toe hybrid with real-time input handling and game-state logic', fullDescription: '', tags: ['Web'], stack: ['JavaScript'], links: { live: '', repo: '' }, featured: false }
];

async function seed() {
  const mongoose = require('mongoose');
  const { MONGO_URI, DB_NAME } = require('./config/env');
  await mongoose.connect(MONGO_URI, { dbName: DB_NAME });
  for (const proj of projects) {
    // fullDescription is required by the schema; fall back to the short description
    const doc = { ...proj, fullDescription: proj.fullDescription || proj.shortDescription };
    try {
      // Upsert by title so re-running the seed doesn't create duplicates
      await Project.findOneAndUpdate({ title: doc.title }, doc, { upsert: true, runValidators: true });
      console.log(`Seeded project: ${proj.title}`);
    } catch (error) {
      console.error(`Failed to seed ${proj.title}:`, error.message);
    }
  }
  console.log('Seeding complete.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
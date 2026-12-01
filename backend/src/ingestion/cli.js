const fs = require('fs');
const path = require('path');
const { sequelize } = require('../models');
const { upsertStatutoryPackage } = require('./upsertEngine');

const DATA_ROOT = path.resolve(__dirname, '../../data/statutes');
const FOLDERS = ['central', 'states', 'rules', 'crosswalks'];

async function runIngestion() {
  console.log('⚖️  LegalGuruji Pan-India Statutory Ingestion Pipeline starting...');
  await sequelize.authenticate();
  await sequelize.sync({ alter: false });

  const totals = {
    files: 0,
    jurisdictions: 0,
    categories: 0,
    courts: 0,
    laws: 0,
    sections: 0,
    crosswalks: 0,
    judgments: 0,
    checklists: 0,
  };

  for (const folder of FOLDERS) {
    const dir = path.join(DATA_ROOT, folder);
    if (!fs.existsSync(dir)) continue;

    const files = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .sort();

    for (const file of files) {
      const fullPath = path.join(dir, file);
      const raw = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      const stats = await upsertStatutoryPackage(raw, `${folder}/${file}`);
      totals.files++;
      Object.keys(stats).forEach((k) => {
        totals[k] += stats[k];
      });
      console.log(`  ✅ Ingested ${folder}/${file}:`, JSON.stringify(stats));
    }
  }

  console.log('🎉 Pan-India Ingestion Complete:', JSON.stringify(totals));
}

if (require.main === module) {
  runIngestion()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Ingestion failed:', err);
      process.exit(1);
    });
}

module.exports = { runIngestion };

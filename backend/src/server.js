const { DataTypes } = require('sequelize');
const app = require('./app');
const { sequelize, connectDB, isPostgres } = require('./config/db');
const { Jurisdiction, LegalCategory, Law } = require('./models'); // Load all model associations
const { runIngestion } = require('./ingestion/cli');
const env = require('./config/env');

async function ensureColumn(qi, table, column, definition) {
  try {
    const cols = await qi.describeTable(table);
    if (!cols[column]) {
      await qi.addColumn(table, column, definition);
      console.log(`✅ Added missing column ${table}.${column}`);
    }
  } catch {
    // Table may not exist yet; sequelize.sync() will create it
  }
}

async function ensurePanIndiaColumns() {
  if (isPostgres) return;
  const qi = sequelize.getQueryInterface();
  await ensureColumn(qi, 'legal_categories', 'parent_id', { type: DataTypes.INTEGER, allowNull: true });
  await ensureColumn(qi, 'founder_profiles', 'owner_linkedin_url', { type: DataTypes.STRING, allowNull: true });
  await ensureColumn(qi, 'chapters', 'chapter_type', { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'CHAPTER' });
  await ensureColumn(qi, 'laws', 'hindi_title', { type: DataTypes.STRING, allowNull: true });
  await ensureColumn(qi, 'laws', 'seventh_schedule_list', { type: DataTypes.STRING(30), allowNull: true });
  await ensureColumn(qi, 'laws', 'jurisdiction_id', { type: DataTypes.INTEGER, allowNull: true });
  await ensureColumn(qi, 'laws', 'repealed_by_law_id', { type: DataTypes.INTEGER, allowNull: true });
  await ensureColumn(qi, 'laws', 'parent_act_id', { type: DataTypes.INTEGER, allowNull: true });
  await ensureColumn(qi, 'laws', 'india_code_url', { type: DataTypes.STRING(500), allowNull: true });
  await ensureColumn(qi, 'laws', 'gazette_ref', { type: DataTypes.STRING(255), allowNull: true });
  await ensureColumn(qi, 'laws', 'is_featured', { type: DataTypes.BOOLEAN, defaultValue: false });
  await ensureColumn(qi, 'sections', 'sort_key', { type: DataTypes.STRING(50), allowNull: true });
  await ensureColumn(qi, 'sections', 'hindi_title', { type: DataTypes.STRING, allowNull: true });
  await ensureColumn(qi, 'sections', 'hindi_statutory_text', { type: DataTypes.TEXT, allowNull: true });
  await ensureColumn(qi, 'sections', 'provisos', { type: DataTypes.JSON, allowNull: false, defaultValue: [] });
  await ensureColumn(qi, 'sections', 'explanations', { type: DataTypes.JSON, allowNull: false, defaultValue: [] });
  await ensureColumn(qi, 'sections', 'illustrations', { type: DataTypes.JSON, allowNull: false, defaultValue: [] });
  await ensureColumn(qi, 'sections', 'limitation_period', { type: DataTypes.STRING(150), allowNull: true });
  await ensureColumn(qi, 'sections', 'triable_by_court', { type: DataTypes.STRING(150), allowNull: true });
  await ensureColumn(qi, 'sections', 'state_amendments', { type: DataTypes.JSON, allowNull: false, defaultValue: {} });
  await ensureColumn(qi, 'sections', 'effective_from', { type: DataTypes.DATEONLY, allowNull: true });
  await ensureColumn(qi, 'sections', 'omitted_on', { type: DataTypes.DATEONLY, allowNull: true });
}

const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: false });
    await ensurePanIndiaColumns();
    console.log('✅ All Database models synchronized successfully.');

    // Auto-ingest Pan-India jurisdictions, 36 domains, Wikipedia acts, crosswalks & judgments if missing
    const [jurCount, catCount, lawCount] = await Promise.all([
      Jurisdiction.count(),
      LegalCategory.count(),
      Law.count(),
    ]);
    if (jurCount === 0 || catCount < 36 || lawCount < 50) {
      console.log('🌱 Auto-populating Pan-India statutory corpus, jurisdictions & 36 categories...');
      await runIngestion();
    }

    const PORT = env.PORT || 5000;
    const server = app.listen(PORT, () => {
      console.log(`🚀 LegalGuruji Backend API is running on http://localhost:${PORT}`);
      console.log(`📑 Swagger Documentation available at http://localhost:${PORT}/api-docs`);
    });

    return server;
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = { startServer };

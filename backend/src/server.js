const app = require('./app');
const { sequelize, connectDB } = require('./config/db');
require('./models'); // Load all model associations
const env = require('./config/env');

const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: false });
    console.log('✅ All Database models synchronized successfully.');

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

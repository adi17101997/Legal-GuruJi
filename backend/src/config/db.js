const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');
const env = require('./env');

const isPostgres = env.DB_DIALECT === 'postgres' && Boolean(env.DATABASE_URL);

let sequelize;

if (isPostgres) {
  sequelize = new Sequelize(env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 15,
      min: 2,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true
    }
  });
} else {
  const dbDirectory = path.dirname(path.resolve(__dirname, '../../', env.DATABASE_STORAGE));
  if (!fs.existsSync(dbDirectory)) {
    fs.mkdirSync(dbDirectory, { recursive: true });
  }

  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.resolve(__dirname, '../../', env.DATABASE_STORAGE),
    logging: false,
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true
    }
  });
}

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    if (!isPostgres) {
      await sequelize.query('PRAGMA foreign_keys = ON;');
      console.log('✅ SQLite Database connected successfully (local fallback mode).');
    } else {
      console.log('✅ PostgreSQL 16 Database connected successfully.');
    }
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB, isPostgres };

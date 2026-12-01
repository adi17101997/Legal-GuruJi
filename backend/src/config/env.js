require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET || 'legalguruji_super_secret_production_key_2026_jwt_token_auth',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
  DB_DIALECT: process.env.DB_DIALECT || 'sqlite',
  DATABASE_URL: process.env.DATABASE_URL || '',
  DATABASE_STORAGE: process.env.DATABASE_STORAGE || './src/database/legalguruji.sqlite',
  REDIS_URL: process.env.REDIS_URL || '',
  UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',
  MAX_FILE_SIZE_MB: parseInt(process.env.MAX_FILE_SIZE_MB, 10) || 10
};

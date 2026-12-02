const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const routes = require('./routes');
const { errorHandler, notFoundHandler } = require('./middleware/error.middleware');
const env = require('./config/env');

const app = express();

// Security and utility middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
  referrerPolicy: false
}));

const allowedOrigins = env.CORS_ORIGIN ? env.CORS_ORIGIN.split(',').map((o) => o.trim()) : ['*'];
app.use(cors({
  origin: env.NODE_ENV === 'production' && allowedOrigins[0] !== '*' ? allowedOrigins : '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Healthcheck endpoint for Docker / Render / Load Balancers
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'legalguruji-api',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Swagger OpenAPI Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'LegalGuruji API Documentation',
  customCss: '.swagger-ui .topbar { background-color: #0B192C; }',
  swaggerOptions: {
    persistAuthorization: true
  }
}));

// API v1 Routing
app.use('/api/v1', routes);

// Serve built React frontend in production if frontend/dist exists
const frontendDist = path.resolve(__dirname, '../../frontend/dist');
if ((env.NODE_ENV === 'production' || process.env.SERVE_FRONTEND === 'true') && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/api-docs') || req.path === '/health') {
      return next();
    }
    return res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// Base route info
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to LegalGuruji API Server',
    documentation: '/api-docs',
    health: '/health',
    api_v1: '/api/v1'
  });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;

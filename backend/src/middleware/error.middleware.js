const { errorResponse } = require('../utils/response.util');
const env = require('../config/env');

const errorHandler = (err, req, res, next) => {
  console.error(`[Unhandled Error] ${req.method} ${req.originalUrl}:`, err);

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const formattedErrors = err.errors.map(e => ({
      field: e.path,
      message: e.message
    }));
    return errorResponse(res, 'Database validation error', 400, formattedErrors);
  }

  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return errorResponse(res, `File size too large. Maximum allowed size is ${env.MAX_FILE_SIZE_MB}MB`, 400);
    }
    return errorResponse(res, `File upload error: ${err.message}`, 400);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error occurred';

  return errorResponse(
    res,
    message,
    statusCode,
    env.NODE_ENV === 'development' ? { stack: err.stack } : null
  );
};

const notFoundHandler = (req, res) => {
  return errorResponse(res, `Resource not found at ${req.originalUrl}`, 404);
};

module.exports = { errorHandler, notFoundHandler };

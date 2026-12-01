/**
 * Standardized API Response Utilities
 */

const successResponse = (res, arg2 = 'Success', arg3 = null, statusCode = 200, meta = null) => {
  let message = 'Success';
  let data = null;

  // Support both (res, message, data) and (res, data, message) signatures
  if (typeof arg2 === 'string' && (arg3 !== null || typeof arg3 === 'object')) {
    message = arg2;
    data = arg3;
  } else if (typeof arg3 === 'string') {
    data = arg2;
    message = arg3;
  } else if (typeof arg2 === 'string') {
    message = arg2;
    data = null;
  } else {
    data = arg2;
    message = 'Success';
  }

  const response = {
    success: true,
    message,
    data
  };
  if (meta) response.meta = meta;
  return res.status(statusCode).json(response);
};

const errorResponse = (res, message = 'An error occurred', statusCode = 500, errors = null) => {
  const response = {
    success: false,
    message
  };
  if (errors) response.errors = errors;
  return res.status(statusCode).json(response);
};

module.exports = {
  successResponse,
  errorResponse
};

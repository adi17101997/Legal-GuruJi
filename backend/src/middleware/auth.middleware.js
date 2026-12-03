const jwt = require('jsonwebtoken');
const { User, Advocate, Client } = require('../models');
const { errorResponse } = require('../utils/response.util');
const env = require('../config/env');

const authenticate = async (req, res, next) => {
  try {
    let token = null;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    if (!token) {
      return errorResponse(res, 'Authentication required. No token provided.', 401);
    }

    const decoded = jwt.verify(token, env.JWT_SECRET);
    const user = await User.findByPk(decoded.id, {
      include: [
        { model: Advocate, as: 'advocateProfile' },
        { model: Client, as: 'clientProfile' },
      ],
    });

    if (!user) {
      return errorResponse(res, 'User account no longer exists.', 401);
    }

    if (user.status === 'SUSPENDED' || user.status === 'INACTIVE') {
      return errorResponse(res, 'Account is suspended or deactivated. Contact support.', 403);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return errorResponse(res, 'Session token expired. Please login again.', 401);
    }
    return errorResponse(res, 'Invalid authentication token.', 401);
  }
};

const optionalAuthenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, env.JWT_SECRET);
      const user = await User.findByPk(decoded.id, {
        include: [
          { model: Advocate, as: 'advocateProfile' },
          { model: Client, as: 'clientProfile' },
        ],
      });
      if (user && user.status === 'ACTIVE') {
        req.user = user;
      }
    }
  } catch {
    // ignore invalid/expired token for optional auth routes
  }
  next();
};

module.exports = {
  authenticate,
  authenticateJWT: authenticate,
  authMiddleware: authenticate,
  optionalAuthenticate,
};

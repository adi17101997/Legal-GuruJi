const { errorResponse } = require('../utils/response.util');

/**
 * Authorize specified roles
 * @param  {...string|Array} allowedRoles e.g. 'OWNER', 'ADMIN', 'ADVOCATE', 'CLIENT' or ['OWNER', 'ADMIN']
 */
const authorize = (...roles) => {
  const allowedRoles = Array.isArray(roles[0]) ? roles[0] : roles;

  return (req, res, next) => {
    if (!req.user) {
      return errorResponse(res, 'Authentication required.', 401);
    }

    const userRole = req.user.role;
    if (
      allowedRoles.includes(userRole) ||
      (allowedRoles.includes('ADMIN') && userRole === 'OWNER') ||
      (allowedRoles.includes('LAWYER') && userRole === 'ADVOCATE') ||
      (allowedRoles.includes('ADVOCATE') && userRole === 'LAWYER')
    ) {
      return next();
    }

    return errorResponse(res, `Access denied. Requires one of: ${allowedRoles.join(', ')}`, 403);
  };
};

module.exports = {
  authorize,
  authorizeRoles: authorize,
  requireRole: authorize,
};

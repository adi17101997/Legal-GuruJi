const { AuditLog } = require('../models');

const logAudit = async (req, action, entityType, entityId, description) => {
  try {
    await AuditLog.create({
      user_id: req.user ? req.user.id : null,
      action,
      entity_type: entityType,
      entity_id: String(entityId || ''),
      description,
      ip_address: req.ip || req.connection.remoteAddress || '127.0.0.1',
      user_agent: req.get('User-Agent') || 'Unknown'
    });
  } catch (error) {
    console.error('Failed to write audit log:', error.message);
  }
};

module.exports = { logAudit };

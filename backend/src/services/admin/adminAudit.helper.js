const { AuditLog } = require('../../models');

const logAdminAction = async (action, adminId, entityType, entityId, description) => {
  try {
    await AuditLog.create({
      action,
      user_id: adminId || null,
      entity_type: entityType,
      entity_id: String(entityId),
      description,
    });
  } catch (e) {
    console.error('AuditLog error:', e.message);
  }
};

module.exports = { logAdminAction };

const adminService = require('../services/admin.service');
const settingsService = require('../services/settings.service');
const { successResponse } = require('../utils/response.util');

const handle = (fn) => async (req, res, next) => {
  try {
    await fn(req, res);
  } catch (error) {
    next(error);
  }
};

class AdminController {
  getDashboard = handle(async (_req, res) =>
    successResponse(res, await adminService.getDashboardStats(), 'Admin stats loaded')
  );

  getUsers = handle(async (req, res) => {
    const r = await adminService.getUsers(req.query);
    return successResponse(res, r.users, 'Users retrieved', 200, r.meta);
  });
  createUser = handle(async (req, res) =>
    successResponse(res, await adminService.createUser(req.body, req.user.id), 'User profile created in database', 201)
  );
  updateUser = handle(async (req, res) =>
    successResponse(res, await adminService.updateUser(req.params.id, req.body, req.user.id), 'User profile updated in database')
  );
  deleteUser = handle(async (req, res) =>
    successResponse(res, await adminService.deleteUser(req.params.id, req.user.id), 'User deleted from database')
  );
  updateUserStatus = handle(async (req, res) =>
    successResponse(res, await adminService.updateUserStatus(req.params.id, req.body.status, req.user.id), 'User status updated')
  );
  updateUserRole = handle(async (req, res) =>
    successResponse(res, await adminService.updateUserRole(req.params.id, req.body.role, req.user.id), 'User role updated')
  );

  getAdvocates = handle(async (req, res) => {
    const r = await adminService.getAdvocates(req.query);
    return successResponse(res, r.advocates, 'Advocates retrieved', 200, r.meta);
  });
  updateAdvocateAvailability = handle(async (req, res) =>
    successResponse(res, await adminService.updateAdvocateAvailability(req.params.id, req.body.availabilities || []), 'Advocate timings updated successfully')
  );
  updateAdvocate = handle(async (req, res) =>
    successResponse(res, await adminService.updateAdvocate(req.params.id, req.body, req.user.id), 'Advocate profile updated in database')
  );
  deleteAdvocate = handle(async (req, res) =>
    successResponse(res, await adminService.deleteAdvocate(req.params.id, req.user.id), 'Advocate removed from database')
  );
  getVerifications = handle(async (req, res) => {
    const r = await adminService.getPendingVerifications(req.query);
    return successResponse(res, r.verifications, 'Verification requests retrieved', 200, r.meta);
  });
  reviewVerification = handle(async (req, res) =>
    successResponse(res, await adminService.verifyAdvocate(req.params.id, req.body.status, req.body.review_remarks, req.user.id), 'Advocate verification reviewed')
  );

  updateCourse = handle(async (req, res) =>
    successResponse(res, await adminService.updateCourse(req.params.id, req.body, req.user.id), 'Course updated in database')
  );
  deleteCourse = handle(async (req, res) =>
    successResponse(res, await adminService.deleteCourse(req.params.id, req.user.id), 'Course removed from database')
  );

  getAuditLogs = handle(async (req, res) => {
    const r = await adminService.getAuditLogs(req.query);
    return successResponse(res, r.logs, 'Audit logs retrieved', 200, r.meta);
  });
  getChatSearchLogs = handle(async (req, res) => {
    const r = await adminService.getChatSearchLogs(req.query);
    return successResponse(res, r.logs, 'Chat & search logs retrieved', 200, r.meta);
  });
  getSettings = handle(async (_req, res) =>
    successResponse(res, await settingsService.getAllSettings(), 'Settings retrieved')
  );
  updateSetting = handle(async (req, res) =>
    successResponse(res, await settingsService.updateSetting(req.body.key, req.body.value, req.user.id), 'Setting updated')
  );
}

module.exports = new AdminController();

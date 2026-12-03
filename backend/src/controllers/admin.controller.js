const adminService = require('../services/admin.service');
const settingsService = require('../services/settings.service');
const { successResponse } = require('../utils/response.util');

class AdminController {
  async getDashboard(req, res, next) {
    try {
      const stats = await adminService.getDashboardStats();
      return successResponse(res, stats, 'Admin stats loaded');
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // USER & STUDENT MANAGEMENT
  // ==========================================
  async getUsers(req, res, next) {
    try {
      const result = await adminService.getUsers(req.query);
      return successResponse(res, result.users, 'Users retrieved', 200, {
        total: result.total,
        page: result.page,
        limit: result.limit,
      });
    } catch (error) {
      next(error);
    }
  }

  async createUser(req, res, next) {
    try {
      const user = await adminService.createUser(req.body, req.user.id);
      return successResponse(res, user, 'User profile created in database', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req, res, next) {
    try {
      const user = await adminService.updateUser(req.params.id, req.body, req.user.id);
      return successResponse(res, user, 'User profile updated in database');
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(req, res, next) {
    try {
      const result = await adminService.deleteUser(req.params.id, req.user.id);
      return successResponse(res, result, 'User deleted from database');
    } catch (error) {
      next(error);
    }
  }

  async updateUserStatus(req, res, next) {
    try {
      const { status } = req.body;
      const user = await adminService.updateUserStatus(req.params.id, status, req.user.id);
      return successResponse(res, user, 'User status updated');
    } catch (error) {
      next(error);
    }
  }

  async updateUserRole(req, res, next) {
    try {
      const { role } = req.body;
      const user = await adminService.updateUserRole(req.params.id, role, req.user.id);
      return successResponse(res, user, 'User role updated');
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // ADVOCATES & LAWYERS MANAGEMENT
  // ==========================================
  async getAdvocates(req, res, next) {
    try {
      const advocates = await adminService.getAdvocates(req.query);
      return successResponse(res, advocates, 'Advocates retrieved');
    } catch (error) {
      next(error);
    }
  }

  async updateAdvocateAvailability(req, res, next) {
    try {
      const slots = await adminService.updateAdvocateAvailability(req.params.id, req.body.availabilities || []);
      return successResponse(res, slots, 'Advocate timings updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateAdvocate(req, res, next) {
    try {
      const advocate = await adminService.updateAdvocate(req.params.id, req.body, req.user.id);
      return successResponse(res, advocate, 'Advocate profile updated in database');
    } catch (error) {
      next(error);
    }
  }

  async deleteAdvocate(req, res, next) {
    try {
      const result = await adminService.deleteAdvocate(req.params.id, req.user.id);
      return successResponse(res, result, 'Advocate removed from database');
    } catch (error) {
      next(error);
    }
  }

  async getVerifications(req, res, next) {
    try {
      const result = await adminService.getPendingVerifications(req.query);
      return successResponse(res, result, 'Verification requests retrieved');
    } catch (error) {
      next(error);
    }
  }

  async reviewVerification(req, res, next) {
    try {
      const { status, review_remarks } = req.body;
      const verification = await adminService.verifyAdvocate(
        req.params.id,
        status,
        review_remarks,
        req.user.id
      );
      return successResponse(res, verification, 'Advocate verification reviewed');
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // COURSES & CURRICULUM MANAGEMENT
  // ==========================================
  async updateCourse(req, res, next) {
    try {
      const course = await adminService.updateCourse(req.params.id, req.body, req.user.id);
      return successResponse(res, course, 'Course updated in database');
    } catch (error) {
      next(error);
    }
  }

  async deleteCourse(req, res, next) {
    try {
      const result = await adminService.deleteCourse(req.params.id, req.user.id);
      return successResponse(res, result, 'Course removed from database');
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // AUDIT LOGS & SETTINGS
  // ==========================================
  async getAuditLogs(req, res, next) {
    try {
      const result = await adminService.getAuditLogs(req.query);
      return successResponse(res, result.logs, 'Audit logs retrieved', 200, { total: result.total });
    } catch (error) {
      next(error);
    }
  }

  async getChatSearchLogs(req, res, next) {
    try {
      const result = await adminService.getChatSearchLogs(req.query);
      return successResponse(res, result.logs, 'Chat & search logs retrieved', 200, { total: result.total });
    } catch (error) {
      next(error);
    }
  }

  async getSettings(req, res, next) {
    try {
      const settings = await settingsService.getAllSettings();
      return successResponse(res, settings, 'Settings retrieved');
    } catch (error) {
      next(error);
    }
  }

  async updateSetting(req, res, next) {
    try {
      const { key, value } = req.body;
      const setting = await settingsService.updateSetting(key, value, req.user.id);
      return successResponse(res, setting, 'Setting updated');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AdminController();

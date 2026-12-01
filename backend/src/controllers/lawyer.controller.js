const lawyerService = require('../services/lawyer.service');
const { successResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');

class LawyerController {
  async getLawyers(req, res, next) {
    try {
      const result = await lawyerService.getLawyers(req.query);
      return successResponse(res, 'Lawyers retrieved', result.lawyers, 200, { total: result.total });
    } catch (error) {
      next(error);
    }
  }

  async getLawyerById(req, res, next) {
    try {
      const lawyer = await lawyerService.getLawyerById(req.params.id);
      return successResponse(res, 'Lawyer profile retrieved', lawyer);
    } catch (error) {
      next(error);
    }
  }

  async getMyProfile(req, res, next) {
    try {
      const lawyer = await lawyerService.getLawyerByUserId(req.user.id);
      return successResponse(res, 'Lawyer profile', lawyer);
    } catch (error) {
      next(error);
    }
  }

  async setAvailability(req, res, next) {
    try {
      const lawyer = await lawyerService.getLawyerByUserId(req.user.id);
      if (!lawyer) {
        return res.status(404).json({ success: false, message: 'Lawyer profile not found' });
      }
      const slots = await lawyerService.setAvailability(lawyer.id, req.body.availabilities);
      await logAudit(req, 'SET_AVAILABILITY', 'Lawyer', lawyer.id, 'Updated consultation availability');
      return successResponse(res, 'Availability updated', slots);
    } catch (error) {
      next(error);
    }
  }

  async submitVerification(req, res, next) {
    try {
      const lawyer = await lawyerService.getLawyerByUserId(req.user.id);
      if (!lawyer) {
        return res.status(404).json({ success: false, message: 'Lawyer profile not found' });
      }
      const verification = await lawyerService.submitVerification(lawyer.id, req.body);
      await logAudit(req, 'SUBMIT_VERIFICATION', 'LawyerVerification', verification.id, 'Submitted bar council verification details');
      return successResponse(res, 'Verification application submitted', verification, 201);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LawyerController();

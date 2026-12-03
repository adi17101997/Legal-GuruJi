const authService = require('../services/auth.service');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');

class AuthController {
  async register(req, res, next) {
    try {
      const {
        full_name,
        email,
        password,
        phone,
        role,
        city,
        state,
        pincode,
        address,
        office_address,
        consultation_fee,
        bar_council_enrollment_no,
        bar_council_enrollment_number,
        state_bar_council,
        enrollment_year,
        years_of_experience,
        experience_years,
        practice_areas,
        practice_courts,
        languages_spoken,
        languages,
        bio,
        preferred_language,
        bci_rule_36_accepted,
        additionalData = {}
      } = req.body;

      const mergedAdditionalData = {
        city,
        state,
        pincode,
        address,
        office_address,
        consultation_fee,
        bar_council_enrollment_no,
        bar_council_enrollment_number: bar_council_enrollment_no || bar_council_enrollment_number,
        state_bar_council,
        enrollment_year,
        years_of_experience,
        experience_years: years_of_experience ?? experience_years,
        practice_areas,
        practice_courts,
        languages_spoken,
        languages: languages_spoken || languages,
        bio,
        preferred_language,
        bci_rule_36_accepted,
        ...additionalData
      };

      const result = await authService.register({
        full_name,
        email,
        password,
        phone,
        role,
        additionalData: mergedAdditionalData
      });

      await logAudit(req, 'USER_REGISTER', 'User', result.user.id, `User registered with email ${email}`);

      const msg =
        result.user.role === 'ADVOCATE'
          ? 'Advocate registered successfully. Bar Council verification is pending admin approval.'
          : 'User registered successfully.';

      return successResponse(res, msg, result, 201);
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);

      req.user = result.user;
      await logAudit(req, 'USER_LOGIN', 'User', result.user.id, `User logged in`);

      return successResponse(res, 'Login successful', result);
    } catch (error) {
      next(error);
    }
  }

  async getMe(req, res, next) {
    try {
      const user = await authService.getMe(req.user.id);
      return successResponse(res, 'Profile retrieved', user);
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const updatedUser = await authService.updateProfile(req.user.id, req.body);
      await logAudit(req, 'PROFILE_UPDATE', 'User', req.user.id, `Profile updated`);
      return successResponse(res, 'Profile updated successfully', updatedUser);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();

const express = require('express');
const router = express.Router();
const settingsService = require('../services/settings.service');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * @openapi
 * /settings/legal-assistance-fee:
 *   get:
 *     summary: Retrieve dynamic legal assistance fee policy and minimum recommended fee
 *     tags: [Settings]
 */
router.get('/legal-assistance-fee', async (req, res) => {
  try {
    const feeConfig = await settingsService.getLegalAssistanceFee();
    return successResponse(res, feeConfig, 'Legal assistance fee configuration retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * @openapi
 * /settings:
 *   get:
 *     summary: Retrieve All Public Platform Settings
 *     tags: [Settings]
 */
router.get('/', async (req, res) => {
  try {
    const settings = await settingsService.getAllSettings();
    return successResponse(res, settings, 'Platform settings retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * @openapi
 * /settings/{key}:
 *   put:
 *     summary: Update Platform Setting (Admin/Owner Only)
 *     tags: [Settings]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:key', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const setting = await settingsService.updateSetting(
      req.params.key,
      req.body.setting_value !== undefined ? req.body.setting_value : req.body.value,
      req.user.id
    );
    return successResponse(res, setting, 'Setting updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

module.exports = router;

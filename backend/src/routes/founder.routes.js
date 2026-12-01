const express = require('express');
const router = express.Router();
const founderService = require('../services/founder.service');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { upload } = require('../middleware/upload.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * @openapi
 * /founder:
 *   get:
 *     summary: Retrieve Founder Profile (Aditya Akash Kashyap)
 *     tags: [Founder]
 *     responses:
 *       200:
 *         description: Founder profile details
 */
router.get('/', async (req, res) => {
  try {
    const profile = await founderService.getFounderProfile();
    return successResponse(res, profile, 'Founder profile retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * @openapi
 * /founder:
 *   put:
 *     summary: Update Founder Profile (Admin/Owner Only)
 *     tags: [Founder]
 *     security:
 *       - bearerAuth: []
 */
router.put(
  '/',
  authMiddleware,
  requireRole(['OWNER', 'ADMIN']),
  upload.single('photo'),
  async (req, res) => {
    try {
      const profile = await founderService.updateFounderProfile(req.body, req.file);
      return successResponse(res, profile, 'Founder profile updated successfully');
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }
);

module.exports = router;

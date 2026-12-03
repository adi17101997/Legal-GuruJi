const express = require('express');
const router = express.Router();
const advocateService = require('../services/advocate.service');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { upload } = require('../middleware/upload.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * @openapi
 * /advocates/register:
 *   post:
 *     summary: Advocate Self-Registration
 *     tags: [Advocates]
 */
router.post('/register', upload.single('verification_document'), async (req, res) => {
  try {
    const result = await advocateService.registerAdvocate(req.body, req.file);
    return successResponse(res, result, 'Advocate self-registration submitted successfully', 201);
  } catch (error) {
    console.error('❌ Advocate Register Error:', error);
    const msg = error?.errors?.[0]?.message || error.message || 'Registration failed';
    return errorResponse(res, msg, 400);
  }
});

/**
 * @openapi
 * /advocates:
 *   get:
 *     summary: Retrieve Public Verified Advocates Directory
 *     tags: [Advocates]
 */
router.get('/', async (req, res) => {
  try {
    const data = await advocateService.getPublicAdvocates(req.query);
    return successResponse(res, data.advocates, 'Advocates retrieved successfully', 200, {
      total: data.total,
      page: data.page,
      limit: data.limit,
    });
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * @openapi
 * /advocates/profile/me:
 *   get:
 *     summary: Get Authenticated Advocate Chamber Profile
 *     tags: [Advocates]
 *     security:
 *       - bearerAuth: []
 */
router.get('/profile/me', authMiddleware, requireRole(['ADVOCATE', 'ADMIN', 'OWNER']), async (req, res) => {
  try {
    const advocate = await advocateService.getMyProfile(req.user.id);
    return successResponse(res, advocate, 'Chamber profile retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

/**
 * @openapi
 * /advocates/profile/me:
 *   put:
 *     summary: Update Authenticated Advocate Chamber Profile
 *     tags: [Advocates]
 *     security:
 *       - bearerAuth: []
 */
router.put('/profile/me', authMiddleware, requireRole(['ADVOCATE', 'ADMIN', 'OWNER']), async (req, res) => {
  try {
    const advocate = await advocateService.updateProfile(req.user.id, req.body);
    return successResponse(res, advocate, 'Chamber profile updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /advocates/verification:
 *   post:
 *     summary: Submit Bar Council Verification Document
 *     tags: [Advocates]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  '/verification',
  authMiddleware,
  requireRole(['ADVOCATE', 'ADMIN', 'OWNER']),
  upload.single('document'),
  async (req, res) => {
    try {
      if (!req.file) throw new Error('Verification document file is required.');
      const verification = await advocateService.submitVerification(
        req.user.id,
        req.file,
        req.body.document_type
      );
      return successResponse(res, verification, 'Verification credentials submitted for review', 201);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }
);

/**
 * @openapi
 * /advocates/availability:
 *   post:
 *     summary: Update Advocate Weekly Consultation Availability
 *     tags: [Advocates]
 *     security:
 *       - bearerAuth: []
 */
router.post('/availability', authMiddleware, requireRole(['ADVOCATE', 'ADMIN', 'OWNER']), async (req, res) => {
  try {
    const availabilities = await advocateService.updateAvailability(
      req.user.id,
      req.body.availabilities || []
    );
    return successResponse(res, availabilities, 'Availability schedule updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /advocates/availability/all:
 *   post:
 *     summary: Save weekly consultation timings for ALL registered lawyers/advocates (Admin/Owner)
 *     tags: [Advocates]
 *     security:
 *       - bearerAuth: []
 */
router.post('/availability/all', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const result = await advocateService.updateAllLawyersAvailability(req.body.availabilities || []);
    return successResponse(res, result, 'Weekly timings saved for all lawyers successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /advocates/availability:
 *   delete:
 *     summary: Delete all saved availability timings for the authenticated advocate
 *     tags: [Advocates]
 *     security:
 *       - bearerAuth: []
 */
router.delete('/availability', authMiddleware, requireRole(['ADVOCATE', 'ADMIN', 'OWNER']), async (req, res) => {
  try {
    const result = await advocateService.deleteAvailability(req.user.id, null);
    return successResponse(res, result, 'All availability timings deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /advocates/availability/{day}:
 *   delete:
 *     summary: Delete a specific day availability timing (0=Sun..6=Sat)
 *     tags: [Advocates]
 *     security:
 *       - bearerAuth: []
 */
router.delete('/availability/:day', authMiddleware, requireRole(['ADVOCATE', 'ADMIN', 'OWNER']), async (req, res) => {
  try {
    const result = await advocateService.deleteAvailability(req.user.id, req.params.day);
    return successResponse(res, result, 'Day availability timing deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /advocates/{id}:
 *   get:
 *     summary: Get Single Advocate Public Profile
 *     tags: [Advocates]
 */
router.get('/:id', async (req, res) => {
  try {
    const advocate = await advocateService.getAdvocateById(req.params.id);
    return successResponse(res, advocate, 'Advocate profile retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

module.exports = router;

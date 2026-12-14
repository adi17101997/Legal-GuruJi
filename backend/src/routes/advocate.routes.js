const express = require('express');
const router = express.Router();
const advocateService = require('../services/advocate.service');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { upload } = require('../middleware/upload.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');

const ADV_ROLES = ['ADVOCATE', 'ADMIN', 'OWNER'];

router.post('/register', upload.single('verification_document'), async (req, res) => {
  try {
    const result = await advocateService.registerAdvocate(req.body, req.file);
    return successResponse(res, result, 'Advocate self-registration submitted successfully', 201);
  } catch (error) {
    console.error('❌ Advocate Register Error:', error);
    return errorResponse(res, error?.errors?.[0]?.message || error.message || 'Registration failed', 400);
  }
});

router.get('/', async (req, res) => {
  try {
    const data = await advocateService.getPublicAdvocates(req.query);
    return successResponse(res, data.advocates, 'Advocates retrieved successfully', 200, data.meta);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

router.get('/profile/me', authMiddleware, requireRole(ADV_ROLES), async (req, res) => {
  try {
    return successResponse(res, await advocateService.getMyProfile(req.user.id), 'Chamber profile retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

router.put('/profile/me', authMiddleware, requireRole(ADV_ROLES), async (req, res) => {
  try {
    return successResponse(res, await advocateService.updateProfile(req.user.id, req.body), 'Chamber profile updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

router.post('/verification', authMiddleware, requireRole(ADV_ROLES), upload.single('document'), async (req, res) => {
  try {
    if (!req.file) throw new Error('Verification document file is required.');
    const verification = await advocateService.submitVerification(req.user.id, req.file, req.body.document_type);
    return successResponse(res, verification, 'Verification credentials submitted for review', 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

router.post('/availability', authMiddleware, requireRole(ADV_ROLES), async (req, res) => {
  try {
    const slots = await advocateService.updateAvailability(req.user.id, req.body.availabilities || []);
    return successResponse(res, slots, 'Availability schedule updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

router.post('/availability/all', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const result = await advocateService.updateAllLawyersAvailability(req.body.availabilities || []);
    return successResponse(res, result, 'Weekly timings saved for all lawyers successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

router.delete('/availability', authMiddleware, requireRole(ADV_ROLES), async (req, res) => {
  try {
    return successResponse(res, await advocateService.deleteAvailability(req.user.id, null), 'All availability timings deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

router.delete('/availability/:day', authMiddleware, requireRole(ADV_ROLES), async (req, res) => {
  try {
    return successResponse(res, await advocateService.deleteAvailability(req.user.id, req.params.day), 'Day availability timing deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

router.get('/:id', async (req, res) => {
  try {
    return successResponse(res, await advocateService.getAdvocateById(req.params.id), 'Advocate profile retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

module.exports = router;

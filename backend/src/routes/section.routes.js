const express = require('express');
const router = express.Router();
const sectionService = require('../services/section.service');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * @openapi
 * /sections/{id}:
 *   get:
 *     summary: Retrieve Single Section with Layman Explanation & Examples
 *     tags: [Sections]
 */
router.get('/:id', async (req, res) => {
  try {
    const section = await sectionService.getSectionById(req.params.id);
    return successResponse(res, section, 'Section details retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

/**
 * @openapi
 * /sections:
 *   post:
 *     summary: Create Section / Article (Admin Only)
 *     tags: [Sections]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const section = await sectionService.createSection(req.body);
    return successResponse(res, section, 'Section created successfully', 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /sections/{id}:
 *   put:
 *     summary: Update Section / Article (Admin Only)
 *     tags: [Sections]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:id', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const section = await sectionService.updateSection(req.params.id, req.body);
    return successResponse(res, section, 'Section updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /sections/{id}:
 *   delete:
 *     summary: Delete Section (Admin Only)
 *     tags: [Sections]
 *     security:
 *       - bearerAuth: []
 */
router.delete('/:id', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    await sectionService.deleteSection(req.params.id);
    return successResponse(res, null, 'Section deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

module.exports = router;

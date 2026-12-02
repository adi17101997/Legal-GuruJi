const express = require('express');
const router = express.Router();
const lawService = require('../services/law.service');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * @openapi
 * /laws:
 *   get:
 *     summary: Retrieve All Laws & Statutory Acts
 *     tags: [Laws]
 */
router.get('/', async (req, res) => {
  try {
    const data = await lawService.getAllLaws(req.query);
    return successResponse(res, data.laws, 'Laws retrieved successfully', 200, {
      total: data.total,
      page: data.page,
      limit: data.limit,
    });
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

router.get('/:id/toc', async (req, res) => {
  try {
    const toc = await lawService.getLawToc(req.params.id);
    return successResponse(res, toc, 'Law table of contents retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

/**
 * @openapi
 * /laws/{id}:
 *   get:
 *     summary: Retrieve Single Law with Chapters & Sections
 *     tags: [Laws]
 */
router.get('/:id', async (req, res) => {
  try {
    const law = await lawService.getLawByIdOrSlug(req.params.id);
    return successResponse(res, law, 'Law details retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

/**
 * @openapi
 * /laws:
 *   post:
 *     summary: Create New Statutory Law (Admin Only)
 *     tags: [Laws]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const law = await lawService.createLaw(req.body);
    return successResponse(res, law, 'Law created successfully', 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /laws/{id}:
 *   put:
 *     summary: Update Statutory Law (Admin Only)
 *     tags: [Laws]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:id', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const law = await lawService.updateLaw(req.params.id, req.body);
    return successResponse(res, law, 'Law updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /laws/{id}:
 *   delete:
 *     summary: Delete Law (Admin Only)
 *     tags: [Laws]
 *     security:
 *       - bearerAuth: []
 */
router.delete('/:id', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    await lawService.deleteLaw(req.params.id);
    return successResponse(res, null, 'Law deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

module.exports = router;

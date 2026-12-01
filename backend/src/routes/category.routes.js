const express = require('express');
const router = express.Router();
const legalCategoryController = require('../controllers/legalCategory.controller');
const { createCategoryValidator } = require('../validators/category.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

/**
 * @openapi
 * /categories:
 *   get:
 *     summary: Retrieve all Indian legal categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of legal categories
 */
router.get('/', legalCategoryController.getAll);

/**
 * @openapi
 * /categories/{slug}:
 *   get:
 *     summary: Get single legal category with associated courses & articles
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Category details
 */
router.get('/:slug', legalCategoryController.getBySlug);

/**
 * @openapi
 * /categories:
 *   post:
 *     summary: Create new legal category (Admin/Owner only)
 *     tags: [Categories]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       201:
 *         description: Category created
 */
router.post('/', authenticate, authorize('ADMIN', 'OWNER'), createCategoryValidator, validate, legalCategoryController.create);

/**
 * @openapi
 * /categories/{id}:
 *   put:
 *     summary: Update legal category (Admin/Owner only)
 *     tags: [Categories]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Category updated
 */
router.put('/:id', authenticate, authorize('ADMIN', 'OWNER'), legalCategoryController.update);

module.exports = router;

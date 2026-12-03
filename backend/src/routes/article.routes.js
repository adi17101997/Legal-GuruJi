const express = require('express');
const router = express.Router();
const articleService = require('../services/article.service');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logChatOrSearch } = require('../utils/chatSearchLogger.util');

/**
 * @openapi
 * /articles:
 *   get:
 *     summary: Retrieve Published Legal Knowledge Articles
 *     tags: [Articles]
 */
router.get('/', async (req, res) => {
  try {
    const data = await articleService.getArticles(req.query);
    return successResponse(res, data.articles, 'Articles retrieved successfully', 200, {
      total: data.total,
      page: data.page,
      limit: data.limit,
    });
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

router.get('/:slug/ai-guide', async (req, res) => {
  try {
    const guide = await articleService.getAiWebStudyGuide(req.params.slug);
    logChatOrSearch(req, {
      source: 'AI_ASK',
      query: `Syllabus AI Guide: ${req.params.slug}`,
      classified_category: guide.provider,
      response_summary: guide.ai_notes,
    });
    return successResponse(res, guide, 'AI & Web study guide retrieved');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

/**
 * @openapi
 * /articles/{slug}:
 *   get:
 *     summary: Retrieve Single Legal Article
 *     tags: [Articles]
 */
router.get('/:slug', async (req, res) => {
  try {
    const article = await articleService.getArticleBySlugOrId(req.params.slug);
    return successResponse(res, article, 'Article details retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
});

/**
 * @openapi
 * /articles:
 *   post:
 *     summary: Create New Legal Article (Admin/Advocate)
 *     tags: [Articles]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authMiddleware, requireRole(['ADMIN', 'OWNER', 'ADVOCATE']), async (req, res) => {
  try {
    const article = await articleService.createArticle(req.body, req.user.id);
    return successResponse(res, article, 'Article created successfully', 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /articles/{id}:
 *   put:
 *     summary: Update Legal Article
 *     tags: [Articles]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:id', authMiddleware, requireRole(['ADMIN', 'OWNER', 'ADVOCATE']), async (req, res) => {
  try {
    const article = await articleService.updateArticle(req.params.id, req.body, req.user.id);
    return successResponse(res, article, 'Article updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * @openapi
 * /articles/{id}/status:
 *   patch:
 *     summary: Update Editorial Status (DRAFT, REVIEW, APPROVED, PUBLISHED, ARCHIVED)
 *     tags: [Articles]
 *     security:
 *       - bearerAuth: []
 */
router.patch('/:id/status', authMiddleware, requireRole(['ADMIN', 'OWNER']), async (req, res) => {
  try {
    const article = await articleService.updateArticleStatus(req.params.id, req.body.status, req.user.id);
    return successResponse(res, article, 'Article status updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

router.delete('/:id', authMiddleware, requireRole(['ADMIN', 'OWNER', 'ADVOCATE']), async (req, res) => {
  try {
    const result = await articleService.deleteArticle(req.params.id);
    return successResponse(res, result, 'Article deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

module.exports = router;

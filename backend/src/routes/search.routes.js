const express = require('express');
const router = express.Router();
const searchService = require('../services/search.service');
const { successResponse, errorResponse } = require('../utils/response.util');

router.get('/suggestions', async (req, res) => {
  try {
    const suggestions = await searchService.getSuggestions(req.query.q);
    return successResponse(res, suggestions, 'Search suggestions retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * @openapi
 * /legal-search:
 *   get:
 *     summary: Global Legal Knowledge Search across Laws, Sections, Articles and Categories
 *     tags: [Search]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Search query keyword or section number
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [ALL, LAWS, SECTIONS, ARTICLES, CATEGORIES]
 */
router.get('/', async (req, res) => {
  try {
    const results = await searchService.globalSearch(req.query);
    return successResponse(res, results, 'Search results retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

module.exports = router;

const express = require('express');
const { askLegalAssistant } = require('../services/llmService');
const { Section, Law } = require('../models');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logChatOrSearch } = require('../utils/chatSearchLogger.util');

const router = express.Router();

// Use express-rate-limit if installed, otherwise lightweight pass-through
let aiLimiter = (req, res, next) => next();
try {
  const rateLimit = require('express-rate-limit');
  aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
  });
} catch {
  // express-rate-limit not yet installed
}

// 1. Contextual Grounded Q&A (Global or anchored to a specific Section)
router.post('/ask', aiLimiter, async (req, res) => {
  try {
    const { query, sectionId } = req.body;
    if (!query || !String(query).trim()) {
      return errorResponse(res, 'Query is required', 400);
    }
    const result = await askLegalAssistant(String(query).trim(), sectionId || null);
    await logChatOrSearch(req, {
      source: 'AI_ASK',
      query: String(query).trim(),
      classified_category: result?.citations?.[0]?.lawTitle || null,
      response_summary: result?.answer || null,
    });
    return successResponse(res, result, 'AI legal response generated');
  } catch (err) {
    return errorResponse(res, err.message, 500);
  }
});

// 2. Lazy-Generate & Cache Plain-Language Explanation for Any Bare Act Section
router.post('/sections/:id/explain', aiLimiter, async (req, res) => {
  try {
    const section = await Section.findByPk(req.params.id, {
      include: [{ model: Law, as: 'law' }],
    });
    if (!section) {
      return errorResponse(res, 'Section not found', 404);
    }

    if (section.layman_explanation && !req.body.force) {
      return successResponse(
        res,
        { cached: true, explanation: section.layman_explanation },
        'Cached explanation retrieved'
      );
    }

    const { answer } = await askLegalAssistant(
      'Explain this exact section in simple layman terms with 2 practical Indian examples.',
      section.id
    );

    await section.update({ layman_explanation: answer });
    return successResponse(
      res,
      { cached: false, explanation: answer },
      'Explanation generated and cached'
    );
  } catch (err) {
    return errorResponse(res, err.message, 500);
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const legalAssistantService = require('../services/legalAssistant.service');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logChatOrSearch } = require('../utils/chatSearchLogger.util');

/**
 * POST /api/v1/assistant/classify
 * Classifies a layman's problem into specific Indian Legal Categories + Plan of Action
 */
router.post('/classify', async (req, res) => {
  try {
    const text = req.body.issue || req.body.query || req.body.message || '';
    const result = await legalAssistantService.classifyIssue(text);
    await logChatOrSearch(req, {
      source: 'CHATBOT',
      query: text,
      classified_category: result?.classification?.primary_category?.name || null,
      response_summary: result?.layman_explanation || null,
    });
    return successResponse(res, result, 'Legal issue classified successfully');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

/**
 * POST /api/v1/assistant/chat
 * Layman Legal Assistant Chatbot (ChatGPT / Gemini / Web Search + 36-Domain Classifier)
 */
router.post('/chat', async (req, res) => {
  try {
    const message = req.body.message || req.body.query || '';
    const result = await legalAssistantService.chat(message);
    await logChatOrSearch(req, {
      source: 'CHATBOT',
      query: message,
      classified_category: result?.analysis?.classification?.primary_category?.name || null,
      response_summary: result?.reply || null,
    });
    return successResponse(res, result, 'Assistant response generated');
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

module.exports = router;

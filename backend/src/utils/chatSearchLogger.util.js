const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { ChatSearchLog, User } = require('../models');

/**
 * Logs any Chatbot, AI Ask, or Global Search query (for both logged-in users and guests)
 * so Admins can inspect full search & chatbot history.
 */
async function logChatOrSearch(req, { source = 'CHATBOT', query, classified_category = null, response_summary = null }) {
  try {
    if (!query || !String(query).trim()) return;

    let userId = req.user?.id || null;
    let userEmail = req.user?.email || null;
    let userRole = req.user?.role || 'GUEST';

    if (!userId && req.headers?.authorization?.startsWith('Bearer ')) {
      try {
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, env.JWT_SECRET);
        if (decoded?.id) {
          const u = await User.findByPk(decoded.id, { attributes: ['id', 'email', 'role'] });
          if (u) {
            userId = u.id;
            userEmail = u.email;
            userRole = u.role;
          }
        }
      } catch {
        // Invalid/expired token on public route -> log as GUEST
      }
    }

    const ip =
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.socket?.remoteAddress ||
      null;

    await ChatSearchLog.create({
      user_id: userId,
      user_email: userEmail,
      user_role: userRole,
      source,
      query: String(query).trim(),
      classified_category,
      response_summary: response_summary ? String(response_summary).slice(0, 1000) : null,
      ip_address: ip,
    });
  } catch (err) {
    console.error('ChatSearchLog write failed:', err.message);
  }
}

module.exports = { logChatOrSearch };

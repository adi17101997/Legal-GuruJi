const express = require('express');
const router = express.Router();
const { Notification } = require('../models');
const { authenticate } = require('../middleware/auth.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');

router.use(authenticate);

/**
 * @openapi
 * /notifications:
 *   get:
 *     summary: Get notifications for the logged-in user
 *     tags: [Notifications]
 */
router.get('/', async (req, res) => {
  try {
    const notifications = await Notification.findAll({
      where: { user_id: req.user.id },
      order: [['createdAt', 'DESC']],
      limit: 30,
    });
    const unreadCount = notifications.filter((n) => !n.is_read).length;
    return successResponse(res, { notifications, unreadCount }, 'Notifications retrieved');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * Mark all notifications as read
 */
router.patch('/read-all', async (req, res) => {
  try {
    await Notification.update(
      { is_read: true },
      { where: { user_id: req.user.id, is_read: false } }
    );
    return successResponse(res, { updated: true }, 'All notifications marked as read');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * Mark a single notification as read
 */
router.patch('/:id/read', async (req, res) => {
  try {
    const notif = await Notification.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!notif) {
      return errorResponse(res, 'Notification not found', 404);
    }
    notif.is_read = true;
    await notif.save();
    return successResponse(res, notif, 'Notification marked as read');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

module.exports = router;

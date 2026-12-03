const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

router.use(authMiddleware, requireRole(['ADMIN', 'OWNER']));

// Dashboard Stats
router.get('/dashboard', adminController.getDashboard);

// User & Student Database Management
router.get('/users', adminController.getUsers);
router.post('/users', adminController.createUser);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);
router.patch('/users/:id/status', adminController.updateUserStatus);
router.patch('/users/:id/role', adminController.updateUserRole);

// Lawyer & Advocate Database Management
router.get('/advocates', adminController.getAdvocates);
router.put('/advocates/:id', adminController.updateAdvocate);
router.post('/advocates/:id/availability', adminController.updateAdvocateAvailability);
router.delete('/advocates/:id', adminController.deleteAdvocate);
router.get('/verifications', adminController.getVerifications);
router.post('/verifications/:id/review', adminController.reviewVerification);

// Courses Database Management
router.put('/courses/:id', adminController.updateCourse);
router.delete('/courses/:id', adminController.deleteCourse);

// Audit Logs & Settings
router.get('/audit-logs', adminController.getAuditLogs);
router.get('/chat-search-logs', adminController.getChatSearchLogs);
router.get('/settings', adminController.getSettings);
router.post('/settings', adminController.updateSetting);

module.exports = router;

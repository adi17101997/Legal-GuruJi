const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { registerValidator, loginValidator, updateProfileValidator } = require('../validators/auth.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { generateCaptcha } = require('../utils/captcha.util');
const { successResponse } = require('../utils/response.util');

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again after 15 minutes.',
  },
});

router.get('/captcha', (req, res) => {
  const challenge = generateCaptcha();
  return successResponse(res, 'CAPTCHA generated', challenge);
});

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Register a new user account (Client or Lawyer)
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [full_name, email, password]
 *             properties:
 *               full_name: { type: string, example: "Aditya Sharma" }
 *               email: { type: string, example: "aditya@example.com" }
 *               password: { type: string, example: "Password@123" }
 *               phone: { type: string, example: "+91 9876543210" }
 *               role: { type: string, enum: [CLIENT, LAWYER], default: CLIENT }
 *     responses:
 *       201:
 *         description: Registered successfully
 *       400:
 *         description: Validation error or email already in use
 */
router.post('/register', authRateLimiter, registerValidator, validate, authController.register);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Authenticate user and receive JWT Bearer token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: "client@legalguruji.in" }
 *               password: { type: string, example: "Legal@123" }
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', authRateLimiter, loginValidator, validate, authController.login);

/**
 * @openapi
 * /auth/me:
 *   get:
 *     summary: Get current authenticated user profile
 *     tags: [Auth]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *       401:
 *         description: Unauthorized
 */
router.get('/me', authenticate, authController.getMe);

/**
 * @openapi
 * /auth/profile:
 *   put:
 *     summary: Update profile details
 *     tags: [Auth]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Profile updated
 */
router.put('/profile', authenticate, updateProfileValidator, validate, authController.updateProfile);

module.exports = router;

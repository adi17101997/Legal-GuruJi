const express = require('express');
const router = express.Router();
const documentController = require('../controllers/document.controller');
const upload = require('../middleware/upload.middleware');
const { authenticate } = require('../middleware/auth.middleware');

router.get('/', authenticate, documentController.list);

/**
 * @openapi
 * /documents/upload:
 *   post:
 *     summary: Securely upload case/request documents (PDF, JPG, PNG, DOC, DOCX)
 *     tags: [Documents]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file: { type: string, format: binary }
 *               case_id: { type: integer }
 *               legal_request_id: { type: integer }
 *               document_category: { type: string, example: "FIR_COPY" }
 *     responses:
 *       201:
 *         description: Document stored securely
 */
router.post('/upload', authenticate, upload.single('file'), documentController.upload);

/**
 * @openapi
 * /documents/{id}/download:
 *   get:
 *     summary: Securely download document (Verifies client/lawyer/admin authorization)
 *     tags: [Documents]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: File stream
 *       403:
 *         description: Unauthorized
 */
router.get('/:id/download', authenticate, documentController.download);

/**
 * @openapi
 * /documents/{id}/view:
 *   get:
 *     summary: View document inline in browser (Authorization protected)
 *     tags: [Documents]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Document stream
 */
router.get('/:id/view', authenticate, documentController.view);

/**
 * @openapi
 * /documents/{id}:
 *   delete:
 *     summary: Delete document
 *     tags: [Documents]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Document deleted
 */
router.delete('/:id', authenticate, documentController.delete);

module.exports = router;

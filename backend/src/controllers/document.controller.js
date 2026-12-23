const documentService = require('../services/document.service');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');
const path = require('path');
const fs = require('fs');

class DocumentController {
  async list(req, res, next) {
    try {
      const documents = await documentService.listDocumentsForUser(req.user, req.query);
      return successResponse(res, 'Documents retrieved successfully', documents);
    } catch (error) {
      next(error);
    }
  }

  async upload(req, res, next) {
    try {
      if (!req.file) {
        return errorResponse(res, 'No document file uploaded', 400);
      }

      const document = await documentService.uploadDocument({
        file: req.file,
        uploaded_by_user_id: req.user.id,
        case_id: req.body.case_id || null,
        legal_request_id: req.body.legal_request_id || null,
        document_category: req.body.document_category || 'GENERAL',
        is_confidential: req.body.is_confidential !== undefined ? req.body.is_confidential : true
      });

      await logAudit(req, 'UPLOAD_DOCUMENT', 'CaseDocument', document.id, `Uploaded ${document.original_name}`);

      return successResponse(res, 'Document uploaded securely', document, 201);
    } catch (error) {
      next(error);
    }
  }

  async download(req, res, next) {
    try {
      const document = await documentService.getDocumentForUser(req.params.id, req.user);
      
      const filePath = path.resolve(document.file_path);
      if (!fs.existsSync(filePath)) {
        return errorResponse(res, 'File not found on storage server', 404);
      }

      await logAudit(req, 'DOWNLOAD_DOCUMENT', 'CaseDocument', document.id, `Downloaded ${document.original_name}`);

      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(document.original_name)}"`);
      res.setHeader('Content-Type', document.file_type);
      return res.sendFile(filePath);
    } catch (error) {
      next(error);
    }
  }

  async view(req, res, next) {
    try {
      const document = await documentService.getDocumentForUser(req.params.id, req.user);
      
      const filePath = path.resolve(document.file_path);
      if (!fs.existsSync(filePath)) {
        return errorResponse(res, 'File not found on storage server', 404);
      }

      res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(document.original_name)}"`);
      res.setHeader('Content-Type', document.file_type);
      return res.sendFile(filePath);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await documentService.deleteDocument(req.params.id, req.user);
      await logAudit(req, 'DELETE_DOCUMENT', 'CaseDocument', req.params.id, 'Document deleted');
      return successResponse(res, result.message);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new DocumentController();

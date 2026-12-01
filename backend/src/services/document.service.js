const { CaseDocument, Case, LegalRequest, Client, Lawyer, User } = require('../models');
const path = require('path');
const fs = require('fs');

class DocumentService {
  async uploadDocument({ file, uploaded_by_user_id, case_id, legal_request_id, document_category = 'GENERAL', is_confidential = true }) {
    if (!file) {
      const error = new Error('No file was uploaded');
      error.statusCode = 400;
      throw error;
    }

    const document = await CaseDocument.create({
      case_id: case_id || null,
      legal_request_id: legal_request_id || null,
      uploaded_by_user_id,
      file_name: file.filename,
      original_name: file.originalname,
      file_path: file.path,
      file_size: file.size,
      file_type: file.mimetype,
      document_category,
      is_confidential: Boolean(is_confidential)
    });

    return await CaseDocument.findByPk(document.id, {
      include: [{ model: User, as: 'uploader', attributes: ['id', 'full_name', 'role'] }]
    });
  }

  async getDocumentForUser(documentId, user) {
    const document = await CaseDocument.findByPk(documentId, {
      include: [
        {
          model: Case,
          as: 'case',
          include: [
            { model: Client, as: 'client' },
            { model: Lawyer, as: 'lawyer' }
          ]
        },
        {
          model: LegalRequest,
          as: 'legalRequest',
          include: [
            { model: Client, as: 'client' },
            { model: Lawyer, as: 'assignedLawyer' }
          ]
        },
        { model: User, as: 'uploader', attributes: ['id', 'full_name', 'role'] }
      ]
    });

    if (!document) {
      const error = new Error('Document not found');
      error.statusCode = 404;
      throw error;
    }

    // RBAC Security Check
    if (user.role === 'OWNER' || user.role === 'ADMIN') {
      return document;
    }

    if (document.uploaded_by_user_id === user.id) {
      return document;
    }

    if (user.role === 'CLIENT') {
      const clientUserId = document.case?.client?.user_id || document.legalRequest?.client?.user_id;
      if (clientUserId === user.id) return document;
    }

    if (user.role === 'LAWYER') {
      const lawyerUserId = document.case?.lawyer?.user_id || document.legalRequest?.assignedLawyer?.user_id;
      if (lawyerUserId === user.id) return document;
    }

    const error = new Error('Unauthorized. You do not have permission to access this document.');
    error.statusCode = 403;
    throw error;
  }

  async deleteDocument(documentId, user) {
    const document = await this.getDocumentForUser(documentId, user);
    
    // Only uploader or admin can delete
    if (document.uploaded_by_user_id !== user.id && user.role !== 'OWNER' && user.role !== 'ADMIN') {
      const error = new Error('Permission denied to delete this document');
      error.statusCode = 403;
      throw error;
    }

    if (fs.existsSync(document.file_path)) {
      try {
        fs.unlinkSync(document.file_path);
      } catch (e) {
        console.error('Failed to unlink file:', e.message);
      }
    }

    await document.destroy();
    return { success: true, message: 'Document deleted successfully' };
  }
}

module.exports = new DocumentService();

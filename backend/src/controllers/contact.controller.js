const { ContactMessage } = require('../models');
const { successResponse } = require('../utils/response.util');

class ContactController {
  async submitContact(req, res, next) {
    try {
      const { name, email, phone, subject, message } = req.body;
      const contact = await ContactMessage.create({
        name,
        email,
        phone,
        subject,
        message
      });
      return successResponse(res, 'Thank you for reaching out. We will get in touch with you shortly.', contact, 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllMessages(req, res, next) {
    try {
      const messages = await ContactMessage.findAll({ order: [['created_at', 'DESC']] });
      return successResponse(res, 'Contact messages', messages);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ContactController();

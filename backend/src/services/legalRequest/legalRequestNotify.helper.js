const { Op } = require('sequelize');
const { User, Notification } = require('../../models');
const { sendEmail } = require('../../utils/email.util');

async function notifyOnCreate({ legalRequest, requestNumber, data, targetLawyer, client }) {
  if (targetLawyer && targetLawyer.user_id) {
    await Notification.create({
      user_id: targetLawyer.user_id,
      title: `New Client Request (${requestNumber})`,
      message: `${data.contact_name || 'A client'} sent you a legal assistance request: "${data.title}".`,
      type: 'REQUEST',
      link: '/advocate/requests',
    });
  }

  if (client) {
    await Notification.create({
      user_id: client.user_id,
      title: 'Legal Request Submitted',
      message: `Your request (${requestNumber}) has been received and sent to our admin team.`,
      type: 'REQUEST',
      link: `/app/legal-requests/${legalRequest.id}`,
    });
  }

  const admins = await User.findAll({
    where: { role: { [Op.in]: ['ADMIN', 'OWNER'] }, status: 'ACTIVE' },
    attributes: ['id'],
  });
  for (const admin of admins) {
    await Notification.create({
      user_id: admin.id,
      title: `New Legal Assistance Request (${requestNumber})`,
      message: `${data.contact_name || client?.user?.full_name || 'A citizen'} submitted "${data.title}" (${data.city}, ${data.state}).`,
      type: 'REQUEST',
      link: '/admin/legal-requests',
    });
  }

  const recipientEmail = data.contact_email || client?.user?.email;
  const recipientName = data.contact_name || client?.user?.full_name || 'User';
  if (recipientEmail) {
    await sendEmail({
      to: recipientEmail,
      subject: `LegalGuruji — Your Issue Has Been Saved & Sent to Admin (${requestNumber})`,
      text: `Dear ${recipientName},\n\nYour issue ("${data.title}") has been successfully saved and sent to our admin. Our team will contact you soon.\n\nTracking Reference: ${requestNumber}\nJurisdiction: ${data.city}, ${data.state}\n\nRegards,\nLegalGuruji Support Team`,
      html: `<p>Dear <strong>${recipientName}</strong>,</p><p>Your issue (<strong>${data.title}</strong>) has been successfully saved and sent to our admin. Our team will contact you soon.</p><p><strong>Tracking Reference:</strong> ${requestNumber}<br/><strong>Jurisdiction:</strong> ${data.city}, ${data.state}</p><p>Regards,<br/>LegalGuruji Support Team</p>`,
    });
  }
}

async function notifyOnAssign(request, lawyer) {
  if (request.client && request.client.user_id) {
    await Notification.create({
      user_id: request.client.user_id,
      title: 'Lawyer Assigned to Your Request',
      message: `Advocate ${lawyer.user ? lawyer.user.full_name : ''} has been assigned to your legal request ${request.request_number}.`,
      type: 'REQUEST',
      link: `/app/legal-requests/${request.id}`,
    });
  }
  if (lawyer.user_id) {
    await Notification.create({
      user_id: lawyer.user_id,
      title: 'New Legal Request Assigned',
      message: `You have been assigned to legal request ${request.request_number} (${request.title}).`,
      type: 'REQUEST',
      link: '/lawyer/requests',
    });
  }
}

async function notifyOnStatusChange(request, status) {
  if (request.client && request.client.user_id) {
    await Notification.create({
      user_id: request.client.user_id,
      title: `Request Status Updated: ${status}`,
      message: `Your legal request ${request.request_number} is now marked as ${status.replace(/_/g, ' ')}.`,
      type: 'REQUEST',
      link: `/app/legal-requests/${request.id}`,
    });
  }
}

module.exports = { notifyOnCreate, notifyOnAssign, notifyOnStatusChange };

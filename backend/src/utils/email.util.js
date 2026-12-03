const env = require('../config/env');

/**
 * Sends transactional email via SMTP (nodemailer) when configured,
 * or logs a structured preview when SMTP credentials are not set.
 */
async function sendEmail({ to, subject, text, html }) {
  if (!to) return { sent: false, reason: 'No recipient email' };

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpFrom = process.env.SMTP_FROM || 'LegalGuruji <noreply@legalguruji.in>';

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const nodemailer = require('nodemailer');
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      const info = await transporter.sendMail({
        from: smtpFrom,
        to,
        subject,
        text,
        html,
      });

      return { sent: true, messageId: info.messageId };
    } catch (err) {
      console.error('SMTP email send failed:', err.message);
      return { sent: false, reason: err.message };
    }
  }

  console.info(`[EMAIL PREVIEW -> ${to}] Subject: ${subject}\n${text}`);
  return { sent: false, preview: true, envMode: env.NODE_ENV };
}

module.exports = { sendEmail };

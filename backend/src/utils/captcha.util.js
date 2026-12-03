const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../config/env');

const CAPTCHA_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateCaptchaCode(length = 6) {
  let code = '';
  for (let i = 0; i < length; i += 1) {
    code += CAPTCHA_CHARS[crypto.randomInt(0, CAPTCHA_CHARS.length)];
  }
  return code;
}

function buildCaptchaSvg(code) {
  const chars = code.split('');
  const textEls = chars
    .map((ch, idx) => {
      const x = 18 + idx * 26;
      const y = 30 + crypto.randomInt(-4, 5);
      const rot = crypto.randomInt(-14, 15);
      return `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" font-family="monospace" font-size="22" font-weight="bold" fill="#fbbf24">${ch}</text>`;
    })
    .join('');

  const line1Y1 = crypto.randomInt(6, 40);
  const line1Y2 = crypto.randomInt(6, 40);
  const line2Y1 = crypto.randomInt(6, 40);
  const line2Y2 = crypto.randomInt(6, 40);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="46" viewBox="0 0 180 46">
    <rect width="180" height="46" rx="10" fill="#0f172a"/>
    <line x1="8" y1="${line1Y1}" x2="172" y2="${line1Y2}" stroke="#475569" stroke-width="1.5"/>
    <line x1="8" y1="${line2Y1}" x2="172" y2="${line2Y2}" stroke="#334155" stroke-width="1.2"/>
    ${textEls}
  </svg>`;
}

/**
 * Generates a signed stateless CAPTCHA challenge.
 */
function generateCaptcha() {
  const code = generateCaptchaCode(6);
  const captcha_id = jwt.sign({ captcha: code }, env.JWT_SECRET, { expiresIn: '10m' });
  const svg = buildCaptchaSvg(code);
  return { captcha_id, svg };
}

/**
 * Verifies user-entered CAPTCHA text against the signed captcha_id token.
 */
function verifyCaptcha(captchaId, captchaText) {
  if (!captchaId || !captchaText) return false;
  try {
    const decoded = jwt.verify(String(captchaId), env.JWT_SECRET);
    return (
      typeof decoded?.captcha === 'string' &&
      decoded.captcha.toUpperCase() === String(captchaText).trim().toUpperCase()
    );
  } catch {
    return false;
  }
}

module.exports = {
  generateCaptcha,
  verifyCaptcha,
};

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const { sequelize, Advocate, User, AdvocateVerification, Availability, AuditLog } = require('../../models');

const parseJsonOrCsv = (val, fallback) => {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try { return JSON.parse(val); } catch { return val.split(',').map((s) => s.trim()).filter(Boolean); }
  }
  return fallback;
};

async function registerAdvocate(data, file) {
  if (await User.findOne({ where: { email: data.email } })) {
    throw new Error('An account with this email address already exists.');
  }
  if (await Advocate.findOne({ where: { bar_council_enrollment_number: data.bar_council_enrollment_number } })) {
    throw new Error('An advocate with this Bar Council Enrollment Number is already registered.');
  }

  const passwordHash = await bcrypt.hash(data.password, 10);
  const { user, advocate } = await sequelize.transaction(async (t) => {
    const createdUser = await User.create({
      full_name: data.full_name, email: data.email, phone: data.phone,
      password_hash: passwordHash, role: 'LAWYER', status: 'ACTIVE', avatar_url: data.avatar_url || null,
    }, { transaction: t });

    const createdAdvocate = await Advocate.create({
      user_id: createdUser.id,
      bar_council_enrollment_number: data.bar_council_enrollment_number,
      state_bar_council: data.state_bar_council,
      experience_years: Number(data.experience_years) || 1,
      city: data.city, state: data.state, office_address: data.office_address || null, bio: data.bio || null,
      practice_areas: parseJsonOrCsv(data.practice_areas, ['Criminal Law & Procedure']),
      languages: parseJsonOrCsv(data.languages, ['English', 'Hindi']),
      consultation_fee: Number(data.consultation_fee) || 500.0,
      verification_status: 'VERIFIED', is_published: true, is_available: true, rating: 5.0,
    }, { transaction: t });

    if (file) {
      await AdvocateVerification.create({
        advocate_id: createdAdvocate.id, document_type: data.document_type || 'BAR_COUNCIL_ID',
        document_url: `/uploads/documents/${file.filename}`, status: 'PENDING',
      }, { transaction: t });
    }

    for (let day = 1; day <= 5; day++) {
      await Availability.create({
        advocate_id: createdAdvocate.id, day_of_week: day, start_time: '10:00', end_time: '18:00',
        slot_duration_minutes: 30, is_active: true,
      }, { transaction: t });
    }

    await AuditLog.create({
      action: 'ADVOCATE_SELF_REGISTER', user_id: createdUser.id, entity_type: 'Advocate',
      entity_id: String(createdAdvocate.id),
      description: `Lawyer self-registered (${data.bar_council_enrollment_number}, ${data.state})`,
    }, { transaction: t });

    return { user: createdUser, advocate: createdAdvocate };
  });

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
  return { user, advocate, token };
}

module.exports = { registerAdvocate };

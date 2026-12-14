const jwt = require('jsonwebtoken');
const { Advocate, Client, AdvocateVerification, Availability } = require('../../models');
const env = require('../../config/env');

function parseListField(val, fallback) {
  if (Array.isArray(val) && val.length > 0) return val;
  if (typeof val === 'string' && val.trim()) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      return val.split(',').map((s) => s.trim()).filter(Boolean);
    }
  }
  return fallback;
}

function generateToken(user, verificationStatus = null) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      verificationStatus:
        verificationStatus ||
        (user.advocateProfile?.verification_status === 'VERIFICATION_PENDING'
          ? 'PENDING'
          : user.advocateProfile?.verification_status || null),
    },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN || '7d' }
  );
}

function buildRoleProfile(user, extra = {}) {
  if (user.role === 'ADVOCATE' || user.role === 'LAWYER') {
    const adv = user.advocateProfile;
    if (!adv) return null;
    return {
      advocate_id: adv.id,
      bar_council_enrollment_no: adv.bar_council_enrollment_number,
      bar_council_enrollment_number: adv.bar_council_enrollment_number,
      state_bar_council: adv.state_bar_council,
      enrollment_year: extra.enrollment_year || null,
      years_of_experience: adv.experience_years,
      experience_years: adv.experience_years,
      practice_areas: adv.practice_areas,
      practice_courts: extra.practice_courts || [],
      city: adv.city,
      state: adv.state,
      verification_status: adv.verification_status === 'VERIFICATION_PENDING' ? 'PENDING' : adv.verification_status,
    };
  }
  if (user.role === 'CLIENT') {
    const cli = user.clientProfile;
    if (!cli) return null;
    return { client_id: cli.id, city: cli.city || '', state: cli.state || '', preferred_language: extra.preferred_language || 'en' };
  }
  return null;
}

async function createRoleProfile(user, assignedRole, enrollmentNo, additionalData, transaction) {
  if (assignedRole === 'ADVOCATE' || assignedRole === 'LAWYER') {
    const advocate = await Advocate.create({
      user_id: user.id,
      bar_council_enrollment_number: enrollmentNo || `REG-${Date.now()}`,
      state_bar_council: additionalData.state_bar_council || 'State Bar Council',
      experience_years: Number(additionalData.years_of_experience ?? additionalData.experience_years) || 1,
      practice_areas: parseListField(additionalData.practice_areas, ['Criminal Law & Procedure']),
      languages: parseListField(additionalData.languages_spoken || additionalData.languages, ['English', 'Hindi']),
      city: additionalData.city || 'New Delhi',
      state: additionalData.state || 'Delhi',
      office_address: additionalData.office_address || null,
      bio: additionalData.bio || null,
      consultation_fee: Number(additionalData.consultation_fee) || 500.0,
      verification_status: 'VERIFICATION_PENDING',
      is_published: false,
      is_available: true,
      rating: 5.0,
    }, { transaction });

    await AdvocateVerification.create({
      advocate_id: advocate.id, document_type: 'BAR_COUNCIL_ID',
      document_url: additionalData.document_url || 'PENDING_UPLOAD', status: 'PENDING',
    }, { transaction });

    for (const day of [1, 2, 3, 4, 5]) {
      await Availability.create({
        advocate_id: advocate.id, day_of_week: day, start_time: '16:00', end_time: '19:00',
        slot_duration_minutes: 30, is_active: true,
      }, { transaction });
    }
  } else if (assignedRole === 'CLIENT') {
    await Client.create({
      user_id: user.id, city: additionalData.city || '', state: additionalData.state || '',
      pincode: additionalData.pincode || '', address: additionalData.address || '',
    }, { transaction });
  }
}

module.exports = { parseListField, generateToken, buildRoleProfile, createRoleProfile };

const jwt = require('jsonwebtoken');
const { sequelize } = require('../config/db');
const { User, Advocate, Client, AdvocateVerification, Availability } = require('../models');
const env = require('../config/env');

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

class AuthService {
  generateToken(user, verificationStatus = null) {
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

  buildRoleProfile(user, extra = {}) {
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
        verification_status:
          adv.verification_status === 'VERIFICATION_PENDING' ? 'PENDING' : adv.verification_status,
      };
    }

    if (user.role === 'CLIENT') {
      const cli = user.clientProfile;
      if (!cli) return null;
      return {
        client_id: cli.id,
        city: cli.city || '',
        state: cli.state || '',
        preferred_language: extra.preferred_language || 'en',
      };
    }

    return null;
  }

  async register({ full_name, email, password, phone, role = 'CLIENT', additionalData = {} }) {
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      const error = new Error('An account with this email or Bar Council enrollment number already exists.');
      error.statusCode = 409;
      throw error;
    }

    const assignedRole = ['OWNER', 'ADMIN'].includes(role)
      ? 'CLIENT'
      : role === 'LAWYER'
      ? 'ADVOCATE'
      : role;

    const enrollmentNo =
      additionalData.bar_council_enrollment_no ||
      additionalData.bar_council_enrollment_number ||
      null;

    if ((assignedRole === 'ADVOCATE' || assignedRole === 'LAWYER') && enrollmentNo) {
      const dupEnrollment = await Advocate.findOne({
        where: { bar_council_enrollment_number: enrollmentNo },
      });
      if (dupEnrollment) {
        const error = new Error('An account with this email or Bar Council enrollment number already exists.');
        error.statusCode = 409;
        throw error;
      }
    }

    const createdUserId = await sequelize.transaction(async (t) => {
      const user = await User.create(
        {
          full_name,
          email,
          password_hash: password,
          phone,
          role: assignedRole,
          status: 'ACTIVE',
        },
        { transaction: t }
      );

      if (assignedRole === 'ADVOCATE' || assignedRole === 'LAWYER') {
        const advocate = await Advocate.create(
          {
            user_id: user.id,
            bar_council_enrollment_number: enrollmentNo || `REG-${Date.now()}`,
            state_bar_council: additionalData.state_bar_council || 'State Bar Council',
            experience_years:
              Number(additionalData.years_of_experience ?? additionalData.experience_years) || 1,
            practice_areas: parseListField(additionalData.practice_areas, ['Criminal Law & Procedure']),
            languages: parseListField(
              additionalData.languages_spoken || additionalData.languages,
              ['English', 'Hindi']
            ),
            city: additionalData.city || 'New Delhi',
            state: additionalData.state || 'Delhi',
            office_address: additionalData.office_address || null,
            bio: additionalData.bio || null,
            consultation_fee: Number(additionalData.consultation_fee) || 500.0,
            verification_status: 'VERIFICATION_PENDING',
            is_published: false,
            is_available: true,
            rating: 5.0,
          },
          { transaction: t }
        );

        await AdvocateVerification.create(
          {
            advocate_id: advocate.id,
            document_type: 'BAR_COUNCIL_ID',
            document_url: additionalData.document_url || 'PENDING_UPLOAD',
            status: 'PENDING',
          },
          { transaction: t }
        );

        const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
        for (const day of days) {
          await Availability.create(
            {
              advocate_id: advocate.id,
              day_of_week: day,
              start_time: '16:00',
              end_time: '19:00',
              slot_duration_minutes: 30,
              is_active: true,
            },
            { transaction: t }
          );
        }
      } else if (assignedRole === 'CLIENT') {
        await Client.create(
          {
            user_id: user.id,
            city: additionalData.city || '',
            state: additionalData.state || '',
            pincode: additionalData.pincode || '',
            address: additionalData.address || '',
          },
          { transaction: t }
        );
      }

      return user.id;
    });

    const fullUser = await User.findByPk(createdUserId, {
      include: [
        { model: Advocate, as: 'advocateProfile' },
        { model: Client, as: 'clientProfile' },
      ],
    });

    const token = this.generateToken(fullUser);
    const profile = this.buildRoleProfile(fullUser, additionalData);
    return {
      token,
      expires_in: env.JWT_EXPIRES_IN || '7d',
      user: fullUser,
      profile,
    };
  }

  async login(email, password) {
    const user = await User.findOne({
      where: { email },
      include: [
        { model: Advocate, as: 'advocateProfile' },
        { model: Client, as: 'clientProfile' },
      ],
    });

    if (!user) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    if (user.status !== 'ACTIVE') {
      const error = new Error('Your account is currently suspended or inactive.');
      error.statusCode = 403;
      throw error;
    }

    user.last_login_at = new Date();
    await user.save();

    const token = this.generateToken(user);
    const profile = this.buildRoleProfile(user);
    return {
      token,
      expires_in: env.JWT_EXPIRES_IN || '7d',
      user,
      profile,
    };
  }

  async getMe(userId) {
    const user = await User.findByPk(userId, {
      include: [
        { model: Advocate, as: 'advocateProfile' },
        { model: Client, as: 'clientProfile' },
      ],
    });

    if (!user) {
      const error = new Error('User not found.');
      error.statusCode = 404;
      throw error;
    }

    return user;
  }

  async updateProfile(userId, updateData) {
    const user = await User.findByPk(userId, {
      include: [
        { model: Advocate, as: 'advocateProfile' },
        { model: Client, as: 'clientProfile' },
      ],
    });

    if (!user) {
      const error = new Error('User not found.');
      error.statusCode = 404;
      throw error;
    }

    if (updateData.full_name) user.full_name = updateData.full_name;
    if (updateData.phone !== undefined) user.phone = updateData.phone;
    if (updateData.avatar_url) user.avatar_url = updateData.avatar_url;

    await user.save();

    // Update role profiles
    if (user.role === 'CLIENT' && user.clientProfile) {
      if (updateData.city) user.clientProfile.city = updateData.city;
      if (updateData.state) user.clientProfile.state = updateData.state;
      if (updateData.pincode) user.clientProfile.pincode = updateData.pincode;
      if (updateData.address) user.clientProfile.address = updateData.address;
      if (updateData.emergency_contact)
        user.clientProfile.emergency_contact = updateData.emergency_contact;
      await user.clientProfile.save();
    }

    if ((user.role === 'ADVOCATE' || user.role === 'LAWYER') && user.advocateProfile) {
      if (updateData.bio !== undefined) user.advocateProfile.bio = updateData.bio;
      if (updateData.office_address !== undefined)
        user.advocateProfile.office_address = updateData.office_address;
      if (updateData.city !== undefined) user.advocateProfile.city = updateData.city;
      if (updateData.state !== undefined) user.advocateProfile.state = updateData.state;
      if (updateData.consultation_fee !== undefined)
        user.advocateProfile.consultation_fee = updateData.consultation_fee;
      if (updateData.languages) user.advocateProfile.languages = updateData.languages;
      if (updateData.practice_areas) user.advocateProfile.practice_areas = updateData.practice_areas;
      await user.advocateProfile.save();
    }

    return user;
  }
}

module.exports = new AuthService();

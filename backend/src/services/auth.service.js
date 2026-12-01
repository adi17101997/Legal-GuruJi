const jwt = require('jsonwebtoken');
const { User, Advocate, Client, Availability } = require('../models');
const env = require('../config/env');

class AuthService {
  generateToken(user) {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );
  }

  async register({ full_name, email, password, phone, role = 'CLIENT', additionalData = {} }) {
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      const error = new Error('An account with this email already exists.');
      error.statusCode = 400;
      throw error;
    }

    const assignedRole = ['OWNER', 'ADMIN'].includes(role)
      ? 'CLIENT'
      : role === 'LAWYER'
      ? 'ADVOCATE'
      : role;

    const user = await User.create({
      full_name,
      email,
      password_hash: password,
      phone,
      role: assignedRole,
      status: 'ACTIVE',
    });

    if (assignedRole === 'ADVOCATE' || assignedRole === 'LAWYER') {
      const advocate = await Advocate.create({
        user_id: user.id,
        bar_council_enrollment_number:
          additionalData.bar_council_enrollment_number || `REG-${Date.now()}`,
        state_bar_council: additionalData.state_bar_council || 'State Bar Council',
        experience_years: Number(additionalData.experience_years) || 1,
        practice_areas: Array.isArray(additionalData.practice_areas)
          ? additionalData.practice_areas
          : typeof additionalData.practice_areas === 'string'
          ? (() => {
              try {
                return JSON.parse(additionalData.practice_areas);
              } catch (e) {
                return additionalData.practice_areas.split(',').map((s) => s.trim());
              }
            })()
          : ['Criminal Law & Procedure'],
        languages: Array.isArray(additionalData.languages)
          ? additionalData.languages
          : ['English', 'Hindi'],
        city: additionalData.city || 'New Delhi',
        state: additionalData.state || 'Delhi',
        office_address: additionalData.office_address || null,
        consultation_fee: Number(additionalData.consultation_fee) || 500.0,
        verification_status: 'VERIFIED',
        is_published: true,
        is_available: true,
        rating: 5.0,
      });

      // Default availabilities
      const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
      for (const day of days) {
        await Availability.create({
          advocate_id: advocate.id,
          day_of_week: day,
          start_time: '16:00',
          end_time: '19:00',
          slot_duration_minutes: 30,
          is_active: true,
        });
      }
    } else if (assignedRole === 'CLIENT') {
      await Client.create({
        user_id: user.id,
        city: additionalData.city || '',
        state: additionalData.state || '',
        pincode: additionalData.pincode || '',
        address: additionalData.address || '',
      });
    }

    const fullUser = await User.findByPk(user.id, {
      include: [
        { model: Advocate, as: 'advocateProfile' },
        { model: Client, as: 'clientProfile' },
      ],
    });

    const token = this.generateToken(fullUser);
    return { user: fullUser, token };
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
    return { user, token };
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

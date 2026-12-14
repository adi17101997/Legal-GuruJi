const { sequelize } = require('../config/db');
const { User, Advocate, Client } = require('../models');
const env = require('../config/env');
const { generateToken, buildRoleProfile, createRoleProfile } = require('./auth/authProfile.helper');

const ROLE_INCLUDES = [
  { model: Advocate, as: 'advocateProfile' },
  { model: Client, as: 'clientProfile' },
];

class AuthService {
  generateToken(user, verificationStatus = null) {
    return generateToken(user, verificationStatus);
  }

  buildRoleProfile(user, extra = {}) {
    return buildRoleProfile(user, extra);
  }

  async register({ full_name, email, password, phone, role = 'CLIENT', additionalData = {} }) {
    if (await User.findOne({ where: { email } })) {
      const error = new Error('An account with this email or Bar Council enrollment number already exists.');
      error.statusCode = 409;
      throw error;
    }

    const assignedRole = ['OWNER', 'ADMIN'].includes(role) ? 'CLIENT' : role === 'LAWYER' ? 'ADVOCATE' : role;
    const enrollmentNo = additionalData.bar_council_enrollment_no || additionalData.bar_council_enrollment_number || null;

    if ((assignedRole === 'ADVOCATE' || assignedRole === 'LAWYER') && enrollmentNo) {
      if (await Advocate.findOne({ where: { bar_council_enrollment_number: enrollmentNo } })) {
        const error = new Error('An account with this email or Bar Council enrollment number already exists.');
        error.statusCode = 409;
        throw error;
      }
    }

    const createdUserId = await sequelize.transaction(async (t) => {
      const user = await User.create({ full_name, email, password_hash: password, phone, role: assignedRole, status: 'ACTIVE' }, { transaction: t });
      await createRoleProfile(user, assignedRole, enrollmentNo, additionalData, t);
      return user.id;
    });

    const fullUser = await User.findByPk(createdUserId, { include: ROLE_INCLUDES });
    return {
      token: this.generateToken(fullUser),
      expires_in: env.JWT_EXPIRES_IN || '7d',
      user: fullUser,
      profile: this.buildRoleProfile(fullUser, additionalData),
    };
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email }, include: ROLE_INCLUDES });
    if (!user || !(await user.comparePassword(password))) {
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

    return {
      token: this.generateToken(user),
      expires_in: env.JWT_EXPIRES_IN || '7d',
      user,
      profile: this.buildRoleProfile(user),
    };
  }

  async getMe(userId) {
    const user = await User.findByPk(userId, { include: ROLE_INCLUDES });
    if (!user) {
      const error = new Error('User not found.');
      error.statusCode = 404;
      throw error;
    }
    return user;
  }

  async updateProfile(userId, updateData) {
    const user = await this.getMe(userId);
    if (updateData.full_name) user.full_name = updateData.full_name;
    if (updateData.phone !== undefined) user.phone = updateData.phone;
    if (updateData.avatar_url) user.avatar_url = updateData.avatar_url;
    await user.save();

    if (user.role === 'CLIENT' && user.clientProfile) {
      ['city', 'state', 'pincode', 'address', 'emergency_contact'].forEach((f) => {
        if (updateData[f]) user.clientProfile[f] = updateData[f];
      });
      await user.clientProfile.save();
    }

    if ((user.role === 'ADVOCATE' || user.role === 'LAWYER') && user.advocateProfile) {
      ['bio', 'office_address', 'city', 'state', 'consultation_fee'].forEach((f) => {
        if (updateData[f] !== undefined) user.advocateProfile[f] = updateData[f];
      });
      if (updateData.languages) user.advocateProfile.languages = updateData.languages;
      if (updateData.practice_areas) user.advocateProfile.practice_areas = updateData.practice_areas;
      await user.advocateProfile.save();
    }
    return user;
  }
}

module.exports = new AuthService();

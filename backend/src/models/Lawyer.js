const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Lawyer = sequelize.define('Lawyer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  bar_council_enrollment_number: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  state_bar_council: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  experience_years: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  practice_areas: {
    type: DataTypes.TEXT, // Stored as JSON array string
    allowNull: true,
    get() {
      const raw = this.getDataValue('practice_areas');
      try {
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    set(val) {
      this.setDataValue('practice_areas', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  languages: {
    type: DataTypes.TEXT, // Stored as JSON array string
    allowNull: true,
    get() {
      const raw = this.getDataValue('languages');
      try {
        return raw ? JSON.parse(raw) : ['English', 'Hindi'];
      } catch (e) {
        return ['English', 'Hindi'];
      }
    },
    set(val) {
      this.setDataValue('languages', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  bio: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  office_address: {
    type: DataTypes.STRING(300),
    allowNull: true
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  state: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  pincode: {
    type: DataTypes.STRING(10),
    allowNull: true
  },
  consultation_fee: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 500.00
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 5.00
  },
  verification_status: {
    type: DataTypes.ENUM('PENDING', 'VERIFIED', 'REJECTED', 'SUSPENDED'),
    defaultValue: 'PENDING',
    allowNull: false
  },
  is_available: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  account_status: {
    type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED'),
    defaultValue: 'ACTIVE'
  }
}, {
  tableName: 'lawyers'
});

module.exports = Lawyer;

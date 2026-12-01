const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const PlatformSetting = sequelize.define('PlatformSetting', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  key: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  value_json: {
    type: DataTypes.TEXT,
    allowNull: false,
    get() {
      const raw = this.getDataValue('value_json');
      try {
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return raw;
      }
    },
    set(val) {
      this.setDataValue('value_json', typeof val === 'object' ? JSON.stringify(val) : val);
    }
  },
  updated_by_user_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'platform_settings'
});

module.exports = PlatformSetting;

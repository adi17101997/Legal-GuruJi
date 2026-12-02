const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const FounderProfile = sequelize.define(
  'FounderProfile',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    // Founder Details
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Aditya Kashyap',
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Founder & Software Engineer',
    },
    bio_short: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue:
        'Aditya Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.',
    },
    story: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    vision: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    mission: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    philosophy: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    image_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: 'founder@legalguruji.in',
    },
    linkedin_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    github_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // Owner / Institutional Patron Details
    owner_name: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Vijya Kashyap',
    },
    owner_title: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)',
    },
    owner_bio: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue:
        'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India. With decades of distinguished legal service in statutory drafting, administrative jurisprudence, and environmental regulation, she serves as the institutional patron and owner of LegalGuruji.',
    },
    owner_experience_years: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 30,
    },
    owner_ministry: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: 'Ministry of Environment, Forest and Climate Change, Govt. of India',
    },
    owner_image_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    owner_email: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: 'owner@legalguruji.in',
    },
    owner_linkedin_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: 'founder_profiles',
    timestamps: true,
    underscored: true,
  }
);

module.exports = FounderProfile;

const { sequelize } = require('../config/db');
const { applyCoreAssociations } = require('./associationsCore');
const { applyStatutoryAssociations } = require('./associationsStatutory');

const models = {
  User: require('./User'),
  Advocate: require('./Advocate'),
  Client: require('./Client'),
  AdvocateVerification: require('./AdvocateVerification'),
  Jurisdiction: require('./Jurisdiction'),
  LegalCategory: require('./LegalCategory'),
  Law: require('./Law'),
  LawCategoryMap: require('./LawCategoryMap'),
  LawAmendment: require('./LawAmendment'),
  Chapter: require('./Chapter'),
  Section: require('./Section'),
  SectionCrossReference: require('./SectionCrossReference'),
  CourtOrTribunal: require('./CourtOrTribunal'),
  LandmarkJudgment: require('./LandmarkJudgment'),
  SectionJudgmentMap: require('./SectionJudgmentMap'),
  LegalChecklistTemplate: require('./LegalChecklistTemplate'),
  LegalArticle: require('./LegalArticle'),
  ArticleVersion: require('./ArticleVersion'),
  Bookmark: require('./Bookmark'),
  Course: require('./Course'),
  Module: require('./Module'),
  Lesson: require('./Lesson'),
  Quiz: require('./Quiz'),
  Question: require('./Question'),
  Answer: require('./Answer'),
  UserProgress: require('./UserProgress'),
  LegalRequest: require('./LegalRequest'),
  Case: require('./Case'),
  CaseDocument: require('./CaseDocument'),
  CaseNote: require('./CaseNote'),
  Availability: require('./Availability'),
  Appointment: require('./Appointment'),
  Document: require('./Document'),
  FounderProfile: require('./FounderProfile'),
  PlatformSetting: require('./PlatformSetting'),
  AuditLog: require('./AuditLog'),
  ChatSearchLog: require('./ChatSearchLog'),
  Notification: require('./Notification'),
  ContactMessage: require('./ContactMessage'),
};

applyCoreAssociations(models);
applyStatutoryAssociations(models);

module.exports = { sequelize, ...models, Lawyer: models.Advocate };

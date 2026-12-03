const { sequelize } = require('../config/db');

// Core Authentication & Profiles
const User = require('./User');
const Advocate = require('./Advocate');
const Client = require('./Client');
const AdvocateVerification = require('./AdvocateVerification');

// Statutory Knowledge
const Jurisdiction = require('./Jurisdiction');
const LegalCategory = require('./LegalCategory');
const Law = require('./Law');
const LawCategoryMap = require('./LawCategoryMap');
const LawAmendment = require('./LawAmendment');
const Chapter = require('./Chapter');
const Section = require('./Section');
const SectionCrossReference = require('./SectionCrossReference');
const CourtOrTribunal = require('./CourtOrTribunal');
const LandmarkJudgment = require('./LandmarkJudgment');
const SectionJudgmentMap = require('./SectionJudgmentMap');
const LegalChecklistTemplate = require('./LegalChecklistTemplate');
const LegalArticle = require('./LegalArticle');
const ArticleVersion = require('./ArticleVersion');
const Bookmark = require('./Bookmark');

// Courses & Legal Education
const Course = require('./Course');
const Module = require('./Module');
const Lesson = require('./Lesson');
const Quiz = require('./Quiz');
const Question = require('./Question');
const Answer = require('./Answer');
const UserProgress = require('./UserProgress');

// Legal Assistance & Case Management
const LegalRequest = require('./LegalRequest');
const Case = require('./Case');
const CaseDocument = require('./CaseDocument');
const CaseNote = require('./CaseNote');

// Consultations & Vault
const Availability = require('./Availability');
const Appointment = require('./Appointment');
const Document = require('./Document');

// Governance, CMS & Logs
const FounderProfile = require('./FounderProfile');
const PlatformSetting = require('./PlatformSetting');
const AuditLog = require('./AuditLog');
const ChatSearchLog = require('./ChatSearchLog');
const Notification = require('./Notification');
const ContactMessage = require('./ContactMessage');

// ==========================================
// ASSOCIATIONS
// ==========================================

// User <-> Advocate
User.hasOne(Advocate, { foreignKey: 'user_id', as: 'advocateProfile', onDelete: 'CASCADE' });
User.hasOne(Advocate, { foreignKey: 'user_id', as: 'lawyerProfile', onDelete: 'CASCADE' });
Advocate.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> Client
User.hasOne(Client, { foreignKey: 'user_id', as: 'clientProfile', onDelete: 'CASCADE' });
Client.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Advocate <-> AdvocateVerification
Advocate.hasMany(AdvocateVerification, { foreignKey: 'advocate_id', as: 'verifications', onDelete: 'CASCADE' });
AdvocateVerification.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });
AdvocateVerification.belongsTo(User, { foreignKey: 'reviewed_by', as: 'reviewer' });

// Advocate <-> Availability
Advocate.hasMany(Availability, { foreignKey: 'advocate_id', as: 'availabilities', onDelete: 'CASCADE' });
Availability.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });

// LegalCategory <-> Laws
LegalCategory.hasMany(Law, { foreignKey: 'legal_category_id', as: 'laws', onDelete: 'CASCADE' });
Law.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });

// Law <-> Chapters
Law.hasMany(Chapter, { foreignKey: 'law_id', as: 'chapters', onDelete: 'CASCADE' });
Chapter.belongsTo(Law, { foreignKey: 'law_id', as: 'law' });

// Chapter <-> Sections
Chapter.hasMany(Section, { foreignKey: 'chapter_id', as: 'sections', onDelete: 'CASCADE' });
Section.belongsTo(Chapter, { foreignKey: 'chapter_id', as: 'chapter' });

// Law <-> Standalone Sections
Law.hasMany(Section, { foreignKey: 'law_id', as: 'sections', onDelete: 'CASCADE' });
Section.belongsTo(Law, { foreignKey: 'law_id', as: 'law' });

// LegalCategory <-> Articles
LegalCategory.hasMany(LegalArticle, { foreignKey: 'legal_category_id', as: 'articles', onDelete: 'CASCADE' });
LegalArticle.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });

// LegalArticle <-> Author & Reviewer
User.hasMany(LegalArticle, { foreignKey: 'author_id', as: 'articles', onDelete: 'SET NULL' });
LegalArticle.belongsTo(User, { foreignKey: 'author_id', as: 'author' });
LegalArticle.belongsTo(User, { foreignKey: 'reviewer_id', as: 'reviewer' });

// LegalArticle <-> Law & Section Ref
Law.hasMany(LegalArticle, { foreignKey: 'law_id', as: 'articles', onDelete: 'SET NULL' });
LegalArticle.belongsTo(Law, { foreignKey: 'law_id', as: 'law' });
Section.hasMany(LegalArticle, { foreignKey: 'section_id', as: 'articles', onDelete: 'SET NULL' });
LegalArticle.belongsTo(Section, { foreignKey: 'section_id', as: 'section' });

// LegalArticle <-> Versions
LegalArticle.hasMany(ArticleVersion, { foreignKey: 'article_id', as: 'versions', onDelete: 'CASCADE' });
ArticleVersion.belongsTo(LegalArticle, { foreignKey: 'article_id', as: 'article' });
ArticleVersion.belongsTo(User, { foreignKey: 'edited_by', as: 'editor' });

// Courses & Curriculum Associations
LegalCategory.hasMany(Course, { foreignKey: 'category_id', as: 'courses', onDelete: 'CASCADE' });
Course.belongsTo(LegalCategory, { foreignKey: 'category_id', as: 'category' });

User.hasMany(Course, { foreignKey: 'author_id', as: 'authoredCourses', onDelete: 'SET NULL' });
Course.belongsTo(User, { foreignKey: 'author_id', as: 'author' });

Course.hasMany(Module, { foreignKey: 'course_id', as: 'modules', onDelete: 'CASCADE' });
Module.belongsTo(Course, { foreignKey: 'course_id', as: 'course' });

Module.hasMany(Lesson, { foreignKey: 'module_id', as: 'lessons', onDelete: 'CASCADE' });
Lesson.belongsTo(Module, { foreignKey: 'module_id', as: 'module' });

Course.hasMany(Quiz, { foreignKey: 'course_id', as: 'quizzes', onDelete: 'CASCADE' });
Quiz.belongsTo(Course, { foreignKey: 'course_id', as: 'course' });

Module.hasMany(Quiz, { foreignKey: 'module_id', as: 'quizzes', onDelete: 'CASCADE' });
Quiz.belongsTo(Module, { foreignKey: 'module_id', as: 'module' });

Quiz.hasMany(Question, { foreignKey: 'quiz_id', as: 'questions', onDelete: 'CASCADE' });
Question.belongsTo(Quiz, { foreignKey: 'quiz_id', as: 'quiz' });

Question.hasMany(Answer, { foreignKey: 'question_id', as: 'answers', onDelete: 'CASCADE' });
Answer.belongsTo(Question, { foreignKey: 'question_id', as: 'question' });

User.hasMany(UserProgress, { foreignKey: 'user_id', as: 'progress', onDelete: 'CASCADE' });
UserProgress.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Course.hasMany(UserProgress, { foreignKey: 'course_id', as: 'userProgress', onDelete: 'CASCADE' });
UserProgress.belongsTo(Course, { foreignKey: 'course_id', as: 'course' });

// LegalRequest <-> Client
Client.hasMany(LegalRequest, { foreignKey: 'client_id', as: 'requests' });
LegalRequest.belongsTo(Client, { foreignKey: 'client_id', as: 'client' });

// LegalRequest <-> Advocate
Advocate.hasMany(LegalRequest, { foreignKey: 'advocate_id', as: 'assignedRequests' });
LegalRequest.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'assignedAdvocate' });

// LegalRequest <-> LegalCategory
LegalCategory.hasMany(LegalRequest, { foreignKey: 'legal_category_id', as: 'requests' });
LegalRequest.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });

// Case Associations
Client.hasMany(Case, { foreignKey: 'client_id', as: 'cases' });
Case.belongsTo(Client, { foreignKey: 'client_id', as: 'client' });

Advocate.hasMany(Case, { foreignKey: 'advocate_id', as: 'cases' });
Case.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });

LegalRequest.hasOne(Case, { foreignKey: 'legal_request_id', as: 'case' });
Case.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });

LegalCategory.hasMany(Case, { foreignKey: 'legal_category_id', as: 'cases' });
Case.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });

// Case <-> CaseDocument
Case.hasMany(CaseDocument, { foreignKey: 'case_id', as: 'documents', onDelete: 'CASCADE' });
CaseDocument.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
LegalRequest.hasMany(CaseDocument, { foreignKey: 'legal_request_id', as: 'documents', onDelete: 'CASCADE' });
CaseDocument.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });
CaseDocument.belongsTo(User, { foreignKey: 'uploaded_by_user_id', as: 'uploader' });

// Case <-> CaseNote
Case.hasMany(CaseNote, { foreignKey: 'case_id', as: 'notes', onDelete: 'CASCADE' });
CaseNote.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
CaseNote.belongsTo(User, { foreignKey: 'author_user_id', as: 'author' });

// Client <-> Appointments
Client.hasMany(Appointment, { foreignKey: 'client_id', as: 'appointments' });
Appointment.belongsTo(Client, { foreignKey: 'client_id', as: 'client' });

// Advocate <-> Appointments
Advocate.hasMany(Appointment, { foreignKey: 'advocate_id', as: 'appointments' });
Appointment.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });

// Case / LegalRequest <-> Appointments
Case.hasMany(Appointment, { foreignKey: 'case_id', as: 'appointments' });
Appointment.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
LegalRequest.hasMany(Appointment, { foreignKey: 'legal_request_id', as: 'appointments' });
Appointment.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });

// User <-> Documents Vault
User.hasMany(Document, { foreignKey: 'user_id', as: 'documents', onDelete: 'CASCADE' });
Document.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Document.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
Document.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });

// User <-> Notifications
User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications', onDelete: 'CASCADE' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> AuditLogs
User.hasMany(AuditLog, { foreignKey: 'user_id', as: 'auditLogs', onDelete: 'SET NULL' });
AuditLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(ChatSearchLog, { foreignKey: 'user_id', as: 'chatSearchLogs', onDelete: 'SET NULL' });
ChatSearchLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// ==========================================
// PAN-INDIA STATUTORY & PRECEDENT ASSOCIATIONS
// ==========================================

// LegalCategory hierarchy
LegalCategory.hasMany(LegalCategory, { foreignKey: 'parent_id', as: 'subcategories' });
LegalCategory.belongsTo(LegalCategory, { foreignKey: 'parent_id', as: 'parent' });

// Jurisdiction <-> Law
Jurisdiction.hasMany(Law, { foreignKey: 'jurisdiction_id', as: 'laws' });
Law.belongsTo(Jurisdiction, { foreignKey: 'jurisdiction_id', as: 'jurisdictionRef' });

// Law self-references (Repeals & Subordinate Legislation)
Law.belongsTo(Law, { foreignKey: 'repealed_by_law_id', as: 'repealedByLaw' });
Law.belongsTo(Law, { foreignKey: 'parent_act_id', as: 'parentAct' });
Law.hasMany(Law, { foreignKey: 'parent_act_id', as: 'subordinateLegislation' });

// Law <-> LegalCategory Many-to-Many
Law.belongsToMany(LegalCategory, { through: LawCategoryMap, foreignKey: 'law_id', otherKey: 'legal_category_id', as: 'categories' });
LegalCategory.belongsToMany(Law, { through: LawCategoryMap, foreignKey: 'legal_category_id', otherKey: 'law_id', as: 'mappedLaws' });

// Law <-> LawAmendment
Law.hasMany(LawAmendment, { foreignKey: 'target_law_id', as: 'amendments', onDelete: 'CASCADE' });
LawAmendment.belongsTo(Law, { foreignKey: 'target_law_id', as: 'targetLaw' });
LawAmendment.belongsTo(Law, { foreignKey: 'amending_law_id', as: 'amendingLaw' });

// Section <-> SectionCrossReference (Bidirectional IPC <-> BNS etc.)
Section.hasMany(SectionCrossReference, { foreignKey: 'source_section_id', as: 'outgoingReferences', onDelete: 'CASCADE' });
Section.hasMany(SectionCrossReference, { foreignKey: 'target_section_id', as: 'incomingReferences', onDelete: 'CASCADE' });
SectionCrossReference.belongsTo(Section, { foreignKey: 'source_section_id', as: 'sourceSection' });
SectionCrossReference.belongsTo(Section, { foreignKey: 'target_section_id', as: 'targetSection' });

// Jurisdiction <-> CourtOrTribunal <-> LandmarkJudgment
Jurisdiction.hasMany(CourtOrTribunal, { foreignKey: 'jurisdiction_id', as: 'courts' });
CourtOrTribunal.belongsTo(Jurisdiction, { foreignKey: 'jurisdiction_id', as: 'jurisdiction' });

CourtOrTribunal.hasMany(LandmarkJudgment, { foreignKey: 'court_id', as: 'judgments' });
LandmarkJudgment.belongsTo(CourtOrTribunal, { foreignKey: 'court_id', as: 'court' });
LandmarkJudgment.belongsTo(LandmarkJudgment, { foreignKey: 'overruled_by_id', as: 'overruledBy' });

// Section <-> LandmarkJudgment Many-to-Many
Section.belongsToMany(LandmarkJudgment, { through: SectionJudgmentMap, foreignKey: 'section_id', otherKey: 'judgment_id', as: 'judgments' });
LandmarkJudgment.belongsToMany(Section, { through: SectionJudgmentMap, foreignKey: 'judgment_id', otherKey: 'section_id', as: 'sections' });

// LegalChecklistTemplate <-> LegalCategory
LegalCategory.hasMany(LegalChecklistTemplate, { foreignKey: 'legal_category_id', as: 'checklists' });
LegalChecklistTemplate.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });

module.exports = {
  sequelize,
  User,
  Advocate,
  Lawyer: Advocate,
  Client,
  AdvocateVerification,
  Jurisdiction,
  LegalCategory,
  Law,
  LawCategoryMap,
  LawAmendment,
  Chapter,
  Section,
  SectionCrossReference,
  CourtOrTribunal,
  LandmarkJudgment,
  SectionJudgmentMap,
  LegalChecklistTemplate,
  LegalArticle,
  ArticleVersion,
  Bookmark,
  Course,
  Module,
  Lesson,
  Quiz,
  Question,
  Answer,
  UserProgress,
  LegalRequest,
  Case,
  CaseDocument,
  CaseNote,
  Availability,
  Appointment,
  Document,
  FounderProfile,
  PlatformSetting,
  AuditLog,
  ChatSearchLog,
  Notification,
  ContactMessage,
};

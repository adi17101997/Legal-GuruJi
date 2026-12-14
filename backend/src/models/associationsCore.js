function applyCoreAssociations(m) {
  const {
    User, Advocate, Client, AdvocateVerification, Availability,
    LegalCategory, Law, Chapter, Section, LegalArticle, ArticleVersion,
    Course, Module, Lesson, Quiz, Question, Answer, UserProgress,
    LegalRequest, Case, CaseDocument, CaseNote, Appointment, Document,
    Notification, AuditLog, ChatSearchLog,
  } = m;

  User.hasOne(Advocate, { foreignKey: 'user_id', as: 'advocateProfile', onDelete: 'CASCADE' });
  User.hasOne(Advocate, { foreignKey: 'user_id', as: 'lawyerProfile', onDelete: 'CASCADE' });
  Advocate.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  User.hasOne(Client, { foreignKey: 'user_id', as: 'clientProfile', onDelete: 'CASCADE' });
  Client.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

  Advocate.hasMany(AdvocateVerification, { foreignKey: 'advocate_id', as: 'verifications', onDelete: 'CASCADE' });
  AdvocateVerification.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });
  AdvocateVerification.belongsTo(User, { foreignKey: 'reviewed_by', as: 'reviewer' });
  Advocate.hasMany(Availability, { foreignKey: 'advocate_id', as: 'availabilities', onDelete: 'CASCADE' });
  Availability.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });

  LegalCategory.hasMany(Law, { foreignKey: 'legal_category_id', as: 'laws', onDelete: 'CASCADE' });
  Law.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });
  Law.hasMany(Chapter, { foreignKey: 'law_id', as: 'chapters', onDelete: 'CASCADE' });
  Chapter.belongsTo(Law, { foreignKey: 'law_id', as: 'law' });
  Chapter.hasMany(Section, { foreignKey: 'chapter_id', as: 'sections', onDelete: 'CASCADE' });
  Section.belongsTo(Chapter, { foreignKey: 'chapter_id', as: 'chapter' });
  Law.hasMany(Section, { foreignKey: 'law_id', as: 'sections', onDelete: 'CASCADE' });
  Section.belongsTo(Law, { foreignKey: 'law_id', as: 'law' });

  LegalCategory.hasMany(LegalArticle, { foreignKey: 'legal_category_id', as: 'articles', onDelete: 'CASCADE' });
  LegalArticle.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });
  User.hasMany(LegalArticle, { foreignKey: 'author_id', as: 'articles', onDelete: 'SET NULL' });
  LegalArticle.belongsTo(User, { foreignKey: 'author_id', as: 'author' });
  LegalArticle.belongsTo(User, { foreignKey: 'reviewer_id', as: 'reviewer' });
  Law.hasMany(LegalArticle, { foreignKey: 'law_id', as: 'articles', onDelete: 'SET NULL' });
  LegalArticle.belongsTo(Law, { foreignKey: 'law_id', as: 'law' });
  Section.hasMany(LegalArticle, { foreignKey: 'section_id', as: 'articles', onDelete: 'SET NULL' });
  LegalArticle.belongsTo(Section, { foreignKey: 'section_id', as: 'section' });
  LegalArticle.hasMany(ArticleVersion, { foreignKey: 'article_id', as: 'versions', onDelete: 'CASCADE' });
  ArticleVersion.belongsTo(LegalArticle, { foreignKey: 'article_id', as: 'article' });
  ArticleVersion.belongsTo(User, { foreignKey: 'edited_by', as: 'editor' });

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

  Client.hasMany(LegalRequest, { foreignKey: 'client_id', as: 'requests' });
  LegalRequest.belongsTo(Client, { foreignKey: 'client_id', as: 'client' });
  Advocate.hasMany(LegalRequest, { foreignKey: 'advocate_id', as: 'assignedRequests' });
  LegalRequest.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'assignedAdvocate' });
  LegalCategory.hasMany(LegalRequest, { foreignKey: 'legal_category_id', as: 'requests' });
  LegalRequest.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });

  Client.hasMany(Case, { foreignKey: 'client_id', as: 'cases' });
  Case.belongsTo(Client, { foreignKey: 'client_id', as: 'client' });
  Advocate.hasMany(Case, { foreignKey: 'advocate_id', as: 'cases' });
  Case.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });
  LegalRequest.hasOne(Case, { foreignKey: 'legal_request_id', as: 'case' });
  Case.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });
  LegalCategory.hasMany(Case, { foreignKey: 'legal_category_id', as: 'cases' });
  Case.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });
  Case.hasMany(CaseDocument, { foreignKey: 'case_id', as: 'documents', onDelete: 'CASCADE' });
  CaseDocument.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
  LegalRequest.hasMany(CaseDocument, { foreignKey: 'legal_request_id', as: 'documents', onDelete: 'CASCADE' });
  CaseDocument.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });
  CaseDocument.belongsTo(User, { foreignKey: 'uploaded_by_user_id', as: 'uploader' });
  Case.hasMany(CaseNote, { foreignKey: 'case_id', as: 'notes', onDelete: 'CASCADE' });
  CaseNote.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
  CaseNote.belongsTo(User, { foreignKey: 'author_user_id', as: 'author' });

  Client.hasMany(Appointment, { foreignKey: 'client_id', as: 'appointments' });
  Appointment.belongsTo(Client, { foreignKey: 'client_id', as: 'client' });
  Advocate.hasMany(Appointment, { foreignKey: 'advocate_id', as: 'appointments' });
  Appointment.belongsTo(Advocate, { foreignKey: 'advocate_id', as: 'advocate' });
  Case.hasMany(Appointment, { foreignKey: 'case_id', as: 'appointments' });
  Appointment.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
  LegalRequest.hasMany(Appointment, { foreignKey: 'legal_request_id', as: 'appointments' });
  Appointment.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });

  User.hasMany(Document, { foreignKey: 'user_id', as: 'documents', onDelete: 'CASCADE' });
  Document.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  Document.belongsTo(Case, { foreignKey: 'case_id', as: 'case' });
  Document.belongsTo(LegalRequest, { foreignKey: 'legal_request_id', as: 'legalRequest' });
  User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications', onDelete: 'CASCADE' });
  Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  User.hasMany(AuditLog, { foreignKey: 'user_id', as: 'auditLogs', onDelete: 'SET NULL' });
  AuditLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  User.hasMany(ChatSearchLog, { foreignKey: 'user_id', as: 'chatSearchLogs', onDelete: 'SET NULL' });
  ChatSearchLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
}

module.exports = { applyCoreAssociations };

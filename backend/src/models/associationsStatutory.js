function applyStatutoryAssociations(m) {
  const {
    Jurisdiction, LegalCategory, Law, LawCategoryMap, LawAmendment,
    Section, SectionCrossReference, CourtOrTribunal, LandmarkJudgment,
    SectionJudgmentMap, LegalChecklistTemplate,
  } = m;

  LegalCategory.hasMany(LegalCategory, { foreignKey: 'parent_id', as: 'subcategories' });
  LegalCategory.belongsTo(LegalCategory, { foreignKey: 'parent_id', as: 'parent' });

  Jurisdiction.hasMany(Law, { foreignKey: 'jurisdiction_id', as: 'laws' });
  Law.belongsTo(Jurisdiction, { foreignKey: 'jurisdiction_id', as: 'jurisdictionRef' });

  Law.belongsTo(Law, { foreignKey: 'repealed_by_law_id', as: 'repealedByLaw' });
  Law.belongsTo(Law, { foreignKey: 'parent_act_id', as: 'parentAct' });
  Law.hasMany(Law, { foreignKey: 'parent_act_id', as: 'subordinateLegislation' });

  Law.belongsToMany(LegalCategory, { through: LawCategoryMap, foreignKey: 'law_id', otherKey: 'legal_category_id', as: 'categories' });
  LegalCategory.belongsToMany(Law, { through: LawCategoryMap, foreignKey: 'legal_category_id', otherKey: 'law_id', as: 'mappedLaws' });

  Law.hasMany(LawAmendment, { foreignKey: 'target_law_id', as: 'amendments', onDelete: 'CASCADE' });
  LawAmendment.belongsTo(Law, { foreignKey: 'target_law_id', as: 'targetLaw' });
  LawAmendment.belongsTo(Law, { foreignKey: 'amending_law_id', as: 'amendingLaw' });

  Section.hasMany(SectionCrossReference, { foreignKey: 'source_section_id', as: 'outgoingReferences', onDelete: 'CASCADE' });
  Section.hasMany(SectionCrossReference, { foreignKey: 'target_section_id', as: 'incomingReferences', onDelete: 'CASCADE' });
  SectionCrossReference.belongsTo(Section, { foreignKey: 'source_section_id', as: 'sourceSection' });
  SectionCrossReference.belongsTo(Section, { foreignKey: 'target_section_id', as: 'targetSection' });

  Jurisdiction.hasMany(CourtOrTribunal, { foreignKey: 'jurisdiction_id', as: 'courts' });
  CourtOrTribunal.belongsTo(Jurisdiction, { foreignKey: 'jurisdiction_id', as: 'jurisdiction' });
  CourtOrTribunal.hasMany(LandmarkJudgment, { foreignKey: 'court_id', as: 'judgments' });
  LandmarkJudgment.belongsTo(CourtOrTribunal, { foreignKey: 'court_id', as: 'court' });
  LandmarkJudgment.belongsTo(LandmarkJudgment, { foreignKey: 'overruled_by_id', as: 'overruledBy' });

  Section.belongsToMany(LandmarkJudgment, { through: SectionJudgmentMap, foreignKey: 'section_id', otherKey: 'judgment_id', as: 'judgments' });
  LandmarkJudgment.belongsToMany(Section, { through: SectionJudgmentMap, foreignKey: 'judgment_id', otherKey: 'section_id', as: 'sections' });

  LegalCategory.hasMany(LegalChecklistTemplate, { foreignKey: 'legal_category_id', as: 'checklists' });
  LegalChecklistTemplate.belongsTo(LegalCategory, { foreignKey: 'legal_category_id', as: 'category' });
}

module.exports = { applyStatutoryAssociations };

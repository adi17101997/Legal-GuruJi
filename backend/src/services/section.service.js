const {
  Section,
  Law,
  Chapter,
  LegalCategory,
  LegalArticle,
  SectionCrossReference,
  LandmarkJudgment,
  CourtOrTribunal,
} = require('../models');

class SectionService {
  /**
   * Get single section with Layman explanation, Old vs New crosswalks, & Landmark Judgments
   */
  async getSectionById(id) {
    const section = await Section.findByPk(id, {
      include: [
        {
          model: Law,
          as: 'law',
          include: [
            {
              model: LegalCategory,
              as: 'category',
              attributes: ['id', 'name', 'slug'],
            },
          ],
        },
        {
          model: Chapter,
          as: 'chapter',
        },
        {
          model: LegalArticle,
          as: 'articles',
          where: { status: 'PUBLISHED' },
          required: false,
          attributes: ['id', 'title', 'slug', 'excerpt', 'read_time_minutes', 'published_at'],
        },
        {
          model: SectionCrossReference,
          as: 'outgoingReferences',
          required: false,
          include: [
            {
              model: Section,
              as: 'targetSection',
              attributes: ['id', 'section_number', 'title', 'statutory_text', 'layman_explanation'],
              include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'title', 'slug', 'year', 'status'] }],
            },
          ],
        },
        {
          model: SectionCrossReference,
          as: 'incomingReferences',
          required: false,
          include: [
            {
              model: Section,
              as: 'sourceSection',
              attributes: ['id', 'section_number', 'title', 'statutory_text', 'layman_explanation'],
              include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'title', 'slug', 'year', 'status'] }],
            },
          ],
        },
        {
          model: LandmarkJudgment,
          as: 'judgments',
          required: false,
          include: [
            {
              model: CourtOrTribunal,
              as: 'court',
              attributes: ['id', 'name', 'short_code', 'court_type'],
            },
          ],
        },
      ],
    });

    if (!section) {
      throw new Error('Statutory Section / Article not found.');
    }

    // Resolve related sections if any
    let relatedSections = [];
    if (section.related_section_ids && section.related_section_ids.length > 0) {
      relatedSections = await Section.findAll({
        where: { id: section.related_section_ids },
        attributes: ['id', 'section_number', 'title', 'layman_explanation'],
        include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'title'] }],
      });
    }

    const json = section.toJSON();
    json.resolvedRelatedSections = relatedSections;
    return json;
  }

  async createSection(data) {
    const section = await Section.create(data);
    return section;
  }

  async updateSection(id, data) {
    const section = await Section.findByPk(id);
    if (!section) throw new Error('Section not found.');

    await section.update(data);
    return section;
  }

  async deleteSection(id) {
    const section = await Section.findByPk(id);
    if (!section) throw new Error('Section not found.');

    await section.destroy();
    return { success: true };
  }
}

module.exports = new SectionService();

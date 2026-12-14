const { Law, Chapter, Section, LegalCategory, LegalArticle, Jurisdiction, LawAmendment } = require('../../models');
const cache = require('../../config/cache');

async function getLawByIdOrSlug(identifier) {
  const cacheKey = `laws:detail:${identifier}`;
  const cached = await cache.get(cacheKey);
  if (cached) return cached;

  const where = !isNaN(identifier) ? { id: identifier } : { slug: identifier };
  const law = await Law.findOne({
    where,
    include: [
      { model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
      { model: Jurisdiction, as: 'jurisdictionRef', attributes: ['id', 'code', 'name', 'type', 'high_court_name'], required: false },
      { model: LawAmendment, as: 'amendments', required: false },
      { model: Law, as: 'subordinateLegislation', attributes: ['id', 'title', 'short_name', 'slug', 'law_type', 'year'], required: false },
      { model: Chapter, as: 'chapters', include: [{ model: Section, as: 'sections', order: [['sort_key', 'ASC'], ['order_index', 'ASC']] }], order: [['order_index', 'ASC']] },
      { model: Section, as: 'sections', where: { chapter_id: null }, required: false, order: [['sort_key', 'ASC'], ['order_index', 'ASC']] },
      { model: LegalArticle, as: 'articles', where: { status: 'PUBLISHED' }, required: false, attributes: ['id', 'title', 'slug', 'excerpt', 'read_time_minutes', 'published_at'] },
    ],
  });
  if (!law) throw new Error('Law / Statutory Act not found.');

  const plain = law.toJSON();
  await cache.set(cacheKey, plain, 300);
  return plain;
}

async function getLawToc(identifier) {
  const cacheKey = `laws:toc:${identifier}`;
  const cached = await cache.get(cacheKey);
  if (cached) return cached;

  const where = !isNaN(identifier) ? { id: identifier } : { slug: identifier };
  const law = await Law.findOne({
    where,
    attributes: ['id', 'title', 'short_name', 'hindi_title', 'slug', 'year', 'act_number', 'law_type', 'status', 'jurisdiction', 'description'],
    include: [
      { model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
      {
        model: Chapter,
        as: 'chapters',
        attributes: ['id', 'chapter_number', 'chapter_type', 'title', 'order_index'],
        include: [{ model: Section, as: 'sections', attributes: ['id', 'content_type', 'section_number', 'title', 'sort_key', 'order_index'], order: [['sort_key', 'ASC'], ['order_index', 'ASC']] }],
        order: [['order_index', 'ASC']],
      },
      { model: Section, as: 'sections', where: { chapter_id: null }, required: false, attributes: ['id', 'content_type', 'section_number', 'title', 'sort_key', 'order_index'], order: [['sort_key', 'ASC'], ['order_index', 'ASC']] },
    ],
  });
  if (!law) throw new Error('Law / Statutory Act not found.');

  const plain = law.toJSON();
  await cache.set(cacheKey, plain, 300);
  return plain;
}

module.exports = { getLawByIdOrSlug, getLawToc };

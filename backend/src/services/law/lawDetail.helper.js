const { Law, Chapter, Section, LegalCategory, LegalArticle, Jurisdiction, LawAmendment } = require('../../models');
const cache = require('../../config/cache');

const sortPlainLaw = (plain) => {
  const numTuple = (s) => {
    const raw = String(s.section_number || '').trim();
    if (/^preamble$/i.test(raw)) return [0, 0, ''];
    const m = raw.match(/(\d+)\s*([A-Za-z-]*)/);
    return m ? [parseInt(m[1], 10), m[2] ? m[2].toUpperCase().charCodeAt(0) : 0, m[2] || ''] : [99999, s.order_index || 0, raw];
  };
  const sortSecs = (list = []) =>
    [...list].sort((a, b) => {
      const [nA, sA, tA] = numTuple(a);
      const [nB, sB, tB] = numTuple(b);
      return nA !== nB ? nA - nB : sA !== sB ? sA - sB : tA.localeCompare(tB);
    });
  if (Array.isArray(plain.chapters)) {
    plain.chapters = [...plain.chapters]
      .sort((a, b) => (a.order_index ?? 999) - (b.order_index ?? 999) || a.id - b.id)
      .map((ch) => ({ ...ch, sections: sortSecs(ch.sections) }));
  }
  if (Array.isArray(plain.sections)) plain.sections = sortSecs(plain.sections);
  return plain;
};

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
      { model: Chapter, as: 'chapters', include: [{ model: Section, as: 'sections' }] },
      { model: Section, as: 'sections', where: { chapter_id: null }, required: false },
      { model: LegalArticle, as: 'articles', where: { status: 'PUBLISHED' }, required: false, attributes: ['id', 'title', 'slug', 'excerpt', 'read_time_minutes', 'published_at'] },
    ],
    order: [
      [{ model: Chapter, as: 'chapters' }, 'order_index', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, 'id', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, { model: Section, as: 'sections' }, 'sort_key', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, { model: Section, as: 'sections' }, 'order_index', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, { model: Section, as: 'sections' }, 'id', 'ASC'],
      [{ model: Section, as: 'sections' }, 'sort_key', 'ASC'],
      [{ model: Section, as: 'sections' }, 'order_index', 'ASC'],
    ],
  });
  if (!law) throw new Error('Law / Statutory Act not found.');

  const plain = sortPlainLaw(law.toJSON());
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
        include: [{ model: Section, as: 'sections', attributes: ['id', 'content_type', 'section_number', 'title', 'sort_key', 'order_index'] }],
      },
      { model: Section, as: 'sections', where: { chapter_id: null }, required: false, attributes: ['id', 'content_type', 'section_number', 'title', 'sort_key', 'order_index'] },
    ],
    order: [
      [{ model: Chapter, as: 'chapters' }, 'order_index', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, 'id', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, { model: Section, as: 'sections' }, 'sort_key', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, { model: Section, as: 'sections' }, 'order_index', 'ASC'],
      [{ model: Chapter, as: 'chapters' }, { model: Section, as: 'sections' }, 'id', 'ASC'],
      [{ model: Section, as: 'sections' }, 'sort_key', 'ASC'],
      [{ model: Section, as: 'sections' }, 'order_index', 'ASC'],
    ],
  });
  if (!law) throw new Error('Law / Statutory Act not found.');

  const plain = sortPlainLaw(law.toJSON());
  await cache.set(cacheKey, plain, 300);
  return plain;
}

module.exports = { getLawByIdOrSlug, getLawToc };

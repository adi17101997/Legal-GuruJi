const { computeSortKey } = require('./validator');

/**
 * Converts an India Code / eGazette style JSON or structured bare-act text
 * into a LegalGuruji statutory ingestion package.
 */
function adaptIndiaCodeExport(rawExport) {
  const slug =
    rawExport.slug ||
    String(rawExport.short_title || rawExport.title || 'unnamed-act')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const sections = (rawExport.sections || []).map((sec, idx) => ({
    section_number: String(sec.section_number || sec.number || idx + 1),
    sort_key: computeSortKey(sec.section_number || sec.number || idx + 1),
    content_type: sec.content_type || (rawExport.law_type === 'CONSTITUTION' ? 'ARTICLE' : 'SECTION'),
    title: sec.title || `Section ${sec.section_number || idx + 1}`,
    hindi_title: sec.hindi_title || null,
    statutory_text: sec.statutory_text || sec.text || '',
    hindi_statutory_text: sec.hindi_statutory_text || null,
    layman_explanation: sec.layman_explanation || `Plain-language summary of ${sec.title || 'this provision'}.`,
    provisos: sec.provisos || [],
    explanations: sec.explanations || [],
    illustrations: sec.illustrations || [],
    key_points: sec.key_points || [],
    state_amendments: sec.state_amendments || {},
    order_index: sec.order_index || idx + 1,
  }));

  return {
    laws: [
      {
        title: rawExport.long_title || rawExport.title,
        short_name: rawExport.short_title || rawExport.short_name || rawExport.title,
        hindi_title: rawExport.hindi_title || null,
        slug,
        act_number: rawExport.act_number || null,
        year: Number(rawExport.year || rawExport.enactment_year || new Date().getFullYear()),
        law_type: rawExport.law_type || 'CENTRAL_ACT',
        seventh_schedule_list: rawExport.seventh_schedule_list || null,
        jurisdiction_code: rawExport.jurisdiction_code || 'IN-UNION',
        category_slug: rawExport.category_slug || 'constitutional-law',
        category_slugs: rawExport.category_slugs || [],
        ministry: rawExport.ministry_or_department || rawExport.ministry || 'Ministry of Law and Justice, Government of India',
        description: rawExport.description || rawExport.preamble || rawExport.title,
        objective_preamble: rawExport.preamble || rawExport.objective_preamble || null,
        india_code_url: rawExport.india_code_url || null,
        gazette_ref: rawExport.gazette_ref || null,
        status: rawExport.status || 'IN_FORCE',
        sections,
      },
    ],
  };
}

module.exports = { adaptIndiaCodeExport };

const { Law, LawCategoryMap, LawAmendment, Chapter, Section } = require('../models');
const { computeSortKey } = require('./validator');

async function upsertLaws(laws, { jurMap, catMap, allCategories }, stats) {
  for (const lawData of laws) {
    const primaryCatId =
      catMap[lawData.category_slug] ||
      (Array.isArray(lawData.category_slugs) && catMap[lawData.category_slugs[0]]) ||
      allCategories[0]?.id;

    const lawPayload = {
      title: lawData.title,
      short_name: lawData.short_name || lawData.title,
      hindi_title: lawData.hindi_title || null,
      slug: lawData.slug,
      act_number: lawData.act_number || null,
      year: lawData.year,
      enactment_date: lawData.enactment_date || null,
      enforcement_date: lawData.enforcement_date || null,
      ministry: lawData.ministry || 'Ministry of Law and Justice, Government of India',
      law_type: lawData.law_type || 'CENTRAL_ACT',
      seventh_schedule_list: lawData.seventh_schedule_list || null,
      jurisdiction_id: lawData.jurisdiction_code ? jurMap[lawData.jurisdiction_code] || null : jurMap['IN-UNION'] || null,
      jurisdiction: lawData.jurisdiction || lawData.jurisdiction_code || 'ALL_INDIA',
      legal_category_id: primaryCatId,
      description: lawData.description || lawData.title,
      objective_preamble: lawData.objective_preamble || null,
      india_code_url: lawData.india_code_url || null,
      gazette_ref: lawData.gazette_ref || null,
      status: lawData.status || 'IN_FORCE',
      is_featured: Boolean(lawData.is_featured),
      is_active: lawData.is_active !== undefined ? lawData.is_active : true,
    };

    let law = await Law.findOne({ where: { slug: lawData.slug } });
    if (law) {
      if (!lawData.description && law.description) lawPayload.description = law.description;
      await law.update(lawPayload);
    } else {
      law = await Law.create(lawPayload);
    }
    stats.laws++;

    const extraSlugs = new Set([...(lawData.category_slug ? [lawData.category_slug] : []), ...(Array.isArray(lawData.category_slugs) ? lawData.category_slugs : [])]);
    for (const slug of extraSlugs) {
      if (catMap[slug]) await LawCategoryMap.findOrCreate({ where: { law_id: law.id, legal_category_id: catMap[slug] } });
    }

    const chapterMap = {};
    for (const ch of lawData.chapters || []) {
      let chapter = await Chapter.findOne({ where: { law_id: law.id, chapter_number: ch.chapter_number } });
      chapter = chapter ? await chapter.update({ ...ch, law_id: law.id }) : await Chapter.create({ ...ch, law_id: law.id });
      chapterMap[ch.chapter_number] = chapter.id;
    }

    for (const sec of lawData.sections || []) {
      const secPayload = { ...sec, law_id: law.id, chapter_id: sec.chapter_number ? chapterMap[sec.chapter_number] || null : null, sort_key: sec.sort_key || computeSortKey(sec.section_number), layman_explanation: sec.layman_explanation || sec.title };
      delete secPayload.chapter_number;
      const existingSec = await Section.findOne({ where: { law_id: law.id, section_number: String(sec.section_number) } });
      if (existingSec) await existingSec.update(secPayload); else await Section.create(secPayload);
      stats.sections++;
    }

    for (const am of lawData.amendments || []) {
      const existingAm = await LawAmendment.findOne({ where: { target_law_id: law.id, amending_act_title: am.amending_act_title } });
      if (!existingAm) {
        await LawAmendment.create({ target_law_id: law.id, amending_act_title: am.amending_act_title, effective_date: am.effective_date || null, summary: am.summary, affected_sections: am.affected_sections || [] });
      }
    }
  }
}

module.exports = { upsertLaws };

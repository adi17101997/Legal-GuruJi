const {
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
} = require('../models');
const cache = require('../config/cache');
const { computeSortKey, validateStatutoryPackage } = require('./validator');

/**
 * Idempotent Upsert Engine for Pan-India Statutory Packages.
 * Preserves existing primary keys, user bookmarks, and case links.
 */
async function upsertStatutoryPackage(pkg, sourceName = 'package') {
  const { valid, errors } = validateStatutoryPackage(pkg, sourceName);
  if (!valid) {
    throw new Error(`Validation failed:\n${errors.join('\n')}`);
  }

  const stats = {
    jurisdictions: 0,
    categories: 0,
    courts: 0,
    laws: 0,
    sections: 0,
    crosswalks: 0,
    judgments: 0,
    checklists: 0,
  };

  // 1. Jurisdictions
  if (Array.isArray(pkg.jurisdictions)) {
    for (const j of pkg.jurisdictions) {
      await Jurisdiction.upsert(j);
      stats.jurisdictions++;
    }
  }

  // 2. Legal Categories (36 domains)
  if (Array.isArray(pkg.categories)) {
    for (const cat of pkg.categories) {
      const existing = await LegalCategory.findOne({ where: { slug: cat.slug } });
      if (existing) {
        await existing.update(cat);
      } else {
        await LegalCategory.create(cat);
      }
      stats.categories++;
    }
  }

  // Build lookup maps
  const allJurisdictions = await Jurisdiction.findAll();
  const jurMap = Object.fromEntries(allJurisdictions.map((j) => [j.code, j.id]));

  const allCategories = await LegalCategory.findAll();
  const catMap = Object.fromEntries(allCategories.map((c) => [c.slug, c.id]));

  // 3. Courts & Tribunals
  if (Array.isArray(pkg.courts)) {
    for (const court of pkg.courts) {
      const payload = {
        ...court,
        jurisdiction_id: court.jurisdiction_code ? jurMap[court.jurisdiction_code] || null : null,
      };
      delete payload.jurisdiction_code;
      const existing = await CourtOrTribunal.findOne({ where: { short_code: court.short_code } });
      if (existing) {
        await existing.update(payload);
      } else {
        await CourtOrTribunal.create(payload);
      }
      stats.courts++;
    }
  }

  // 4. Laws, Chapters, Sections & Amendments
  if (Array.isArray(pkg.laws)) {
    for (const lawData of pkg.laws) {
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
        if (!lawData.description && law.description) {
          lawPayload.description = law.description;
        }
        await law.update(lawPayload);
      } else {
        law = await Law.create(lawPayload);
      }
      stats.laws++;

      // Many-to-many category mapping
      const extraSlugs = new Set([
        ...(lawData.category_slug ? [lawData.category_slug] : []),
        ...(Array.isArray(lawData.category_slugs) ? lawData.category_slugs : []),
      ]);
      for (const slug of extraSlugs) {
        if (catMap[slug]) {
          await LawCategoryMap.findOrCreate({
            where: { law_id: law.id, legal_category_id: catMap[slug] },
          });
        }
      }

      // Chapters
      const chapterMap = {};
      if (Array.isArray(lawData.chapters)) {
        for (const ch of lawData.chapters) {
          let chapter = await Chapter.findOne({
            where: { law_id: law.id, chapter_number: ch.chapter_number },
          });
          if (chapter) {
            await chapter.update({ ...ch, law_id: law.id });
          } else {
            chapter = await Chapter.create({ ...ch, law_id: law.id });
          }
          chapterMap[ch.chapter_number] = chapter.id;
        }
      }

      // Sections
      if (Array.isArray(lawData.sections)) {
        for (const sec of lawData.sections) {
          const secPayload = {
            ...sec,
            law_id: law.id,
            chapter_id: sec.chapter_number ? chapterMap[sec.chapter_number] || null : null,
            sort_key: sec.sort_key || computeSortKey(sec.section_number),
            layman_explanation: sec.layman_explanation || sec.title,
          };
          delete secPayload.chapter_number;

          const existingSec = await Section.findOne({
            where: { law_id: law.id, section_number: String(sec.section_number) },
          });
          if (existingSec) {
            await existingSec.update(secPayload);
          } else {
            await Section.create(secPayload);
          }
          stats.sections++;
        }
      }

      // Amendments
      if (Array.isArray(lawData.amendments)) {
        for (const am of lawData.amendments) {
          const existingAm = await LawAmendment.findOne({
            where: { target_law_id: law.id, amending_act_title: am.amending_act_title },
          });
          if (!existingAm) {
            await LawAmendment.create({
              target_law_id: law.id,
              amending_act_title: am.amending_act_title,
              effective_date: am.effective_date || null,
              summary: am.summary,
              affected_sections: am.affected_sections || [],
            });
          }
        }
      }
    }
  }

  // 5. Cross-References (e.g. IPC <-> BNS, CrPC <-> BNSS, IEA <-> BSA)
  if (Array.isArray(pkg.crosswalks)) {
    for (const cw of pkg.crosswalks) {
      const sourceLaw = await Law.findOne({ where: { slug: cw.source_law_slug } });
      const targetLaw = await Law.findOne({ where: { slug: cw.target_law_slug } });
      if (!sourceLaw || !targetLaw) continue;

      const sourceSec = await Section.findOne({
        where: { law_id: sourceLaw.id, section_number: String(cw.source_section) },
      });
      const targetSec = await Section.findOne({
        where: { law_id: targetLaw.id, section_number: String(cw.target_section) },
      });
      if (!sourceSec || !targetSec) continue;

      const existingRef = await SectionCrossReference.findOne({
        where: {
          source_section_id: sourceSec.id,
          target_section_id: targetSec.id,
          relation_type: cw.relation_type || 'REPLACED_BY',
        },
      });
      if (!existingRef) {
        await SectionCrossReference.create({
          source_section_id: sourceSec.id,
          target_section_id: targetSec.id,
          relation_type: cw.relation_type || 'REPLACED_BY',
          notes: cw.notes || null,
        });
      }
      stats.crosswalks++;
    }
  }

  // 6. Landmark Judgments & Section Mappings
  if (Array.isArray(pkg.judgments)) {
    const courts = await CourtOrTribunal.findAll();
    const courtMap = Object.fromEntries(courts.map((c) => [c.short_code, c.id]));

    for (const j of pkg.judgments) {
      const payload = {
        case_title: j.case_title,
        slug: j.slug,
        neutral_citation: j.neutral_citation || null,
        scc_air_citation: j.scc_air_citation || null,
        court_id: j.court_code ? courtMap[j.court_code] || null : courtMap['SCI'] || null,
        bench_strength: j.bench_strength || null,
        judgment_date: j.judgment_date || null,
        ratio_decidendi: j.ratio_decidendi,
        layman_takeaway: j.layman_takeaway,
        status: j.status || 'GOOD_LAW',
      };

      let judgment = await LandmarkJudgment.findOne({ where: { slug: j.slug } });
      if (judgment) {
        await judgment.update(payload);
      } else {
        judgment = await LandmarkJudgment.create(payload);
      }
      stats.judgments++;

      if (Array.isArray(j.mapped_sections)) {
        for (const ms of j.mapped_sections) {
          const law = await Law.findOne({ where: { slug: ms.law_slug } });
          if (!law) continue;
          const sec = await Section.findOne({
            where: { law_id: law.id, section_number: String(ms.section_number) },
          });
          if (!sec) continue;
          await SectionJudgmentMap.findOrCreate({
            where: { section_id: sec.id, judgment_id: judgment.id },
            defaults: { relevance_note: ms.relevance_note || null },
          });
        }
      }
    }
  }

  // 7. Legal Checklist Templates
  if (Array.isArray(pkg.checklists)) {
    for (const cl of pkg.checklists) {
      const payload = {
        ...cl,
        legal_category_id: cl.category_slug ? catMap[cl.category_slug] || null : null,
      };
      delete payload.category_slug;
      const existing = await LegalChecklistTemplate.findOne({ where: { slug: cl.slug } });
      if (existing) {
        await existing.update(payload);
      } else {
        await LegalChecklistTemplate.create(payload);
      }
      stats.checklists++;
    }
  }

  await cache.invalidatePrefix('laws:');
  await cache.invalidatePrefix('search:');
  return stats;
}

module.exports = { upsertStatutoryPackage };

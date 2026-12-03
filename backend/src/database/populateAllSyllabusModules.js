require('dotenv').config();
const { LegalCategory, Law, Section, LegalArticle, User } = require('../models');

async function populateAllSyllabusModules() {
  const categories = await LegalCategory.findAll({
    where: { is_active: true },
    include: [
      {
        model: Law,
        as: 'laws',
        where: { is_active: true },
        required: false,
        include: [
          {
            model: Section,
            as: 'sections',
            attributes: ['id', 'section_number', 'title'],
            required: false,
            limit: 4,
          },
        ],
      },
    ],
    order: [['id', 'ASC']],
  });

  const existingArticles = await LegalArticle.findAll({
    attributes: ['id', 'legal_category_id', 'slug'],
  });
  const coveredCategoryIds = new Set(existingArticles.map((a) => a.legal_category_id));
  const existingSlugs = new Set(existingArticles.map((a) => a.slug));

  const adminUser = await User.findOne({ where: { role: 'ADMIN' } });
  const authorId = adminUser?.id || null;

  let createdCount = 0;

  for (const cat of categories) {
    if (coveredCategoryIds.has(cat.id)) continue;

    const primaryLaw = cat.laws?.[0] || null;
    const lawList = (cat.laws || []).slice(0, 5);
    const sampleSections = lawList.flatMap((l) =>
      (l.sections || []).map((s) => `${l.short_name || l.title} Sec. ${s.section_number}: ${s.title}`)
    );

    const baseSlug = `${cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-syllabus`;
    let slug = baseSlug;
    if (existingSlugs.has(slug)) {
      slug = `${baseSlug}-${cat.id}`;
    }
    existingSlugs.add(slug);

    const title = `${cat.name} Syllabus: Statutory Framework, Procedures & Remedies`;
    const excerpt =
      cat.description ||
      `Structured academic law curriculum and practical statutory guide covering ${cat.name}${
        primaryLaw ? `, anchored by ${primaryLaw.title}` : ''
      }.`;

    const lawsSection = lawList.length
      ? lawList.map((l) => `- **${l.title}** (${l.short_name || 'Act'}, ${l.year || 'India'})`).join('\n')
      : `- Core Indian statutes and judicial precedents governing ${cat.name}.`;

    const sectionsBlock = sampleSections.length
      ? sampleSections.slice(0, 6).map((s) => `- ${s}`).join('\n')
      : `- Key definitions, substantive rights, jurisdiction, limitation periods, and appellate remedies under ${cat.name}.`;

    const contentMarkdown = `## Module Overview: ${cat.name}
${excerpt}

## Primary Statutory Framework
${lawsSection}

## Key Provisions & Study Topics
${sectionsBlock}

## Procedural & Practical Roadmap
1. **Jurisdiction & Forum:** Identify the competent civil, criminal, writ, or specialized tribunal/commission with territorial and pecuniary jurisdiction.
2. **Limitation & Notice:** Verify statutory limitation periods (Limitation Act, 1963 or special statute timelines) and mandatory pre-suit/statutory notices.
3. **Evidence & Documentation:** Preserve contracts, digital records (admissible under BSA 2023), official receipts, and correspondence.
4. **Remedies & Appeals:** Evaluate interim relief (injunctions/stays), compensation, specific performance, and statutory appeal hierarchies.

## Academic & Citizen Takeaway
Use the LegalGuruji Bare Acts library and Ask LegalGuruji AI on this page to explore individual sections, landmark judgments, and live web/AI commentary for ${cat.name}.`;

    await LegalArticle.create({
      title,
      slug,
      excerpt,
      content_markdown: contentMarkdown,
      legal_category_id: cat.id,
      law_id: primaryLaw?.id || null,
      author_id: authorId,
      status: 'PUBLISHED',
      read_time_minutes: 7,
      published_at: new Date(),
    });

    createdCount += 1;
  }

  console.log(`Syllabus modules populated: ${createdCount} new modules created (total categories: ${categories.length}).`);
  return createdCount;
}

if (require.main === module) {
  populateAllSyllabusModules()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Failed to populate syllabus modules:', err);
      process.exit(1);
    });
}

module.exports = { populateAllSyllabusModules };

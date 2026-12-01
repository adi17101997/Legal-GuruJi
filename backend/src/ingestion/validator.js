/**
 * Validates statutory JSON packages before ingestion and normalizes sort_key values.
 */
function computeSortKey(sectionNumber) {
  const raw = String(sectionNumber || '').trim();
  const match = raw.match(/^(\d+)([A-Za-z\-]*)$/);
  if (!match) return raw.padStart(8, '0');
  const numPart = match[1].padStart(5, '0');
  const suffix = (match[2] || '').toUpperCase();
  return `${numPart}${suffix}`;
}

function validateStatutoryPackage(pkg, sourceName = 'unknown') {
  const errors = [];
  if (!pkg || typeof pkg !== 'object') {
    return { valid: false, errors: [`${sourceName}: Package must be a JSON object.`] };
  }

  if (pkg.jurisdictions && !Array.isArray(pkg.jurisdictions)) {
    errors.push(`${sourceName}: jurisdictions must be an array.`);
  }
  if (pkg.categories && !Array.isArray(pkg.categories)) {
    errors.push(`${sourceName}: categories must be an array.`);
  }
  if (pkg.laws && !Array.isArray(pkg.laws)) {
    errors.push(`${sourceName}: laws must be an array.`);
  }
  if (Array.isArray(pkg.laws)) {
    pkg.laws.forEach((law, idx) => {
      if (!law.title || !law.slug || !law.year) {
        errors.push(`${sourceName}: laws[${idx}] requires title, slug, and year.`);
      }
      if (Array.isArray(law.sections)) {
        law.sections.forEach((sec, sIdx) => {
          if (!sec.section_number || !sec.title || !sec.statutory_text) {
            errors.push(`${sourceName}: laws[${idx}].sections[${sIdx}] requires section_number, title, and statutory_text.`);
          }
          if (!sec.sort_key) {
            sec.sort_key = computeSortKey(sec.section_number);
          }
        });
      }
    });
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { computeSortKey, validateStatutoryPackage };

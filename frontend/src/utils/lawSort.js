const ROMAN_MAP = { I: 1, V: 5, X: 10, L: 50 };

const romanToInt = (str = '') => {
  let total = 0;
  for (let i = 0; i < str.length; i++) {
    const curr = ROMAN_MAP[str[i]] || 0;
    const next = ROMAN_MAP[str[i + 1]] || 0;
    total += curr < next ? -curr : curr;
  }
  return total;
};

const getChapterSortRank = (chap) => {
  if (typeof chap.order_index === 'number' && chap.order_index > 0) return chap.order_index;
  const num = String(chap.chapter_number || '').trim();
  if (/^preamble$/i.test(num)) return 0;
  const m = num.match(/^Part\s+([IVXL]+)([A-Z]*)$/i);
  if (m) return romanToInt(m[1].toUpperCase()) * 10 + (m[2] ? m[2].toUpperCase().charCodeAt(0) - 64 : 0);
  return 9999;
};

const getSectionSortTuple = (sec) => {
  const raw = String(sec.section_number || '').trim();
  if (/^preamble$/i.test(raw)) return [0, 0, ''];
  const m = raw.match(/(\d+)\s*([A-Za-z-]*)/);
  if (!m) return [99999, sec.order_index || 0, raw];
  return [parseInt(m[1], 10), m[2] ? m[2].toUpperCase().charCodeAt(0) : 0, m[2] || ''];
};

export const sortLawStructure = (law) => {
  if (!law) return law;
  const sortSecs = (list = []) =>
    [...list].sort((a, b) => {
      const [nA, sA, tA] = getSectionSortTuple(a);
      const [nB, sB, tB] = getSectionSortTuple(b);
      if (nA !== nB) return nA - nB;
      if (sA !== sB) return sA - sB;
      return tA.localeCompare(tB);
    });

  const chapters = Array.isArray(law.chapters)
    ? [...law.chapters]
        .sort((a, b) => getChapterSortRank(a) - getChapterSortRank(b) || a.id - b.id)
        .map((ch) => ({ ...ch, sections: sortSecs(ch.sections) }))
    : [];

  return { ...law, chapters, sections: sortSecs(law.sections) };
};

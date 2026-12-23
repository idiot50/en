// Test catalog — all available test sets.
const Catalog = (() => {
  // `parts`: the parts a year has as full multiple-choice questions. Missing = all 7.
  // `scriptParts`: parts that have audio + script + answer key but no printed options.
  // ETS 2027 = YBM "ETS 토익 공식 실전 10회" LC + RC. YBM gives away the LC audio and key but not
  // the booklet, so Part 2 (all spoken) is a full question, while Part 1 (photo) and Part 3/4
  // (printed A–D) are listening + script + key only — used by Luyện nghe, Chép chính tả, Đáp án.
  const YEARS = [
    { id: '2027', label: 'ETS 2027', parts: [2, 5, 6, 7], scriptParts: [1, 3, 4] },
    { id: '2026', label: 'TOEIC 2026' },
    { id: '2025', label: 'TOEIC 2025' },
    { id: '2024', label: 'TOEIC 2024' },
    { id: '2023', label: 'TOEIC 2023' },
    { id: '2022', label: 'TOEIC 2022' },
    { id: 'Economy', label: 'TOEIC Cơ bản' },
    { id: 'Study4-C1', label: 'Study4 Collection 1' },
    { id: 'Study4-C2', label: 'Study4 Collection 2' },
  ];
  function tests(year) {
    return Array.from({ length: 10 }, (_, i) => ({
      id: `${year}/test${i+1}`,
      year,
      n: i + 1,
      label: `Đề ${i + 1}`,
    }));
  }
  function all() {
    const out = [];
    for (const y of YEARS) for (const t of tests(y.id)) out.push(t);
    return out;
  }
  const ALL_PARTS = [1, 2, 3, 4, 5, 6, 7];
  function partsOf(year) {
    const y = YEARS.find(x => x.id === String(year));
    return ((y && y.parts) || ALL_PARTS).slice();
  }
  // "2027/test3" -> [2, 5, 6, 7]
  const partsOfKey = key => partsOf(String(key || '').split('/')[0]);
  function scriptPartsOf(year) {
    const y = YEARS.find(x => x.id === String(year));
    return ((y && y.scriptParts) || []).slice();
  }
  // Every part with a CSV (full or script-only), in order: ETS 2027 -> [1..7]
  const dataPartsOf = year => [...new Set([...partsOf(year), ...scriptPartsOf(year)])].sort((a, b) => a - b);
  // Parts that make a test 'done': all 7, or for a year without the full test (ETS 2027) the Reading
  // section the full test covers (Part 5–7). Its Part 2 is extra practice and does not count.
  function progressPartsOf(year) {
    const p = partsOf(year);
    return p.length < ALL_PARTS.length ? p.filter(x => x >= 5) : p;
  }
  const progressPartsOfKey = key => progressPartsOf(String(key || '').split('/')[0]);
  return { YEARS, tests, all, partsOf, partsOfKey, scriptPartsOf, dataPartsOf, progressPartsOf, progressPartsOfKey };
})();

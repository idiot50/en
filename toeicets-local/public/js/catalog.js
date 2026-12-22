// Test catalog — all available test sets.
const Catalog = (() => {
  // `parts`: the parts a year actually has. Missing = all 7. ETS 2027 is the YBM book
  // "ETS 토익 공식 실전 10회 RC" — Reading only, so its tests have Part 5–7 CSVs and nothing else.
  const YEARS = [
    { id: '2027', label: 'ETS 2027 · Reading', parts: [5, 6, 7] },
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
  // "2027/test3" -> [5, 6, 7]
  const partsOfKey = key => partsOf(String(key || '').split('/')[0]);
  return { YEARS, tests, all, partsOf, partsOfKey };
})();

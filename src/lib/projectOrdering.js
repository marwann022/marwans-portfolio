/**
 * Structured, deterministic project ordering.
 * Respects date precision (YYYY-MM > YYYY > unknown) and falls back to featured index.
 */
export function compareSortDatesDesc(aDate, bDate, aIndex, bIndex) {
  const aYear = aDate?.year ?? null;
  const bYear = bDate?.year ?? null;

  if (aYear === null && bYear === null) return aIndex - bIndex;
  if (aYear === null) return 1;
  if (bYear === null) return -1;
  if (aYear !== bYear) return bYear - aYear;

  const aMonth = aDate?.month ?? null;
  const bMonth = bDate?.month ?? null;
  if (aMonth !== null && bMonth !== null && aMonth !== bMonth) {
    return bMonth - aMonth;
  }
  if (aMonth !== null && bMonth === null) return -1;
  if (aMonth === null && bMonth !== null) return 1;

  return aIndex - bIndex;
}

export function sortProjectEntries(entries, mode = 'featured', customOrder = [], locale = 'en') {
  const indexed = entries.map((entry, idx) => ({ entry, idx }));

  if (mode === 'custom' && customOrder.length) {
    const rank = new Map(customOrder.map((id, i) => [id, i]));
    return indexed
      .sort((a, b) => {
        const ra = rank.has(a.entry.id) ? rank.get(a.entry.id) : 999;
        const rb = rank.has(b.entry.id) ? rank.get(b.entry.id) : 999;
        return ra - rb || a.idx - b.idx;
      })
      .map((item) => item.entry);
  }

  if (mode === 'newest') {
    return indexed
      .sort((a, b) =>
        compareSortDatesDesc(
          a.entry.project?.sortDate,
          b.entry.project?.sortDate,
          a.idx,
          b.idx
        )
      )
      .map((item) => item.entry);
  }

  if (mode === 'alpha') {
    const collator = new Intl.Collator(locale === 'ar' ? 'ar' : 'en', {
      sensitivity: 'base',
      numeric: true,
    });
    return indexed
      .sort((a, b) => {
        const nameA = a.entry.displayName || a.entry.project?.name || '';
        const nameB = b.entry.displayName || b.entry.project?.name || '';
        return collator.compare(nameA, nameB) || a.idx - b.idx;
      })
      .map((item) => item.entry);
  }

  return entries;
}

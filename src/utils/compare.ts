export const MAX_COMPARE_ITEMS = 3;

export function toggleCompareSelection(selected: string[], slug: string): string[] {
  if (selected.includes(slug)) {
    return selected.filter((item) => item !== slug);
  }
  if (selected.length >= MAX_COMPARE_ITEMS) {
    return [...selected.slice(1), slug];
  }
  return [...selected, slug];
}

export function canAddMore(selected: string[]): boolean {
  return selected.length < MAX_COMPARE_ITEMS;
}

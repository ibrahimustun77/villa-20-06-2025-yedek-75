// URL slug for a villa type page, e.g. "ThermaNOVA" -> "thermanova" (/villalar/thermanova)
const TR_MAP: Record<string, string> = {
  ç: 'c', ğ: 'g', ı: 'i', i̇: 'i', ö: 'o', ş: 's', ü: 'u',
};

export const toVillaSlug = (name: string | null | undefined): string => {
  if (!name) return '';
  return name
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıöşü]|i̇/g, (ch) => TR_MAP[ch] ?? ch)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const villaTypePath = (name: string | null | undefined): string => {
  const slug = toVillaSlug(name);
  return slug ? `/villalar/${slug}` : '/villalar';
};

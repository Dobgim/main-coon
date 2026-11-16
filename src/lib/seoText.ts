/**
 * Search engines (Bing in particular) flag titles over ~60–70 characters and
 * meta descriptions outside 25–160 characters. These helpers keep every page
 * within those limits, including pages built from admin-entered kitten data.
 * scripts/prerender.js mirrors this logic for the static HTML.
 */
export const TITLE_MAX = 70;
export const DESC_MAX = 155;

function clampAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:—–-]+$/, '')}…`;
}

/** Appends the brand only when it fits; otherwise shortens the base title. */
export function fitTitle(base: string, brand: string): string {
  const clean = base.replace(/\s+/g, ' ').trim();
  if (clean.includes(brand)) return clampAtWord(clean, TITLE_MAX);
  const branded = `${clean} | ${brand}`;
  return branded.length <= TITLE_MAX ? branded : clampAtWord(clean, TITLE_MAX);
}

/** Prefers ending on a full sentence; falls back to a word boundary. */
export function fitDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= DESC_MAX) return clean;
  const window = clean.slice(0, DESC_MAX);
  const sentenceEnd = Math.max(window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '));
  if (sentenceEnd >= 80) return window.slice(0, sentenceEnd + 1);
  return clampAtWord(clean, DESC_MAX);
}

/** First phrase of a color field, so long admin descriptions don't bloat titles. */
export function shortColor(color: string): string {
  // Drop anything after "Maine Coon" so titles don't repeat the breed name.
  const first = String(color || '').split(/[,(;.]|\bmaine\b/i)[0].trim();
  return first.length > 30 ? clampAtWord(first, 30) : first;
}

function isAdult(ageGroup?: string): boolean {
  return ageGroup === 'Adult' || ageGroup === 'Senior';
}

/** Keyword-led kitten page title: the longest variant that fits wins. */
export function catSeoTitle(name: string, color: string, ageGroup?: string): string {
  const c = shortColor(color);
  const noun = isAdult(ageGroup) ? 'Cat' : 'Kitten';
  const candidates = [
    `${name}: ${c} Maine Coon ${noun} for Sale in Evansville, IN`,
    `${name}: ${c} Maine Coon ${noun} for Sale | Evansville`,
    `${name}: ${c} Maine Coon ${noun} for Sale`,
    `${name}: Maine Coon ${noun} for Sale in Evansville, IN`,
    `${name}: Maine Coon ${noun} for Sale`,
  ];
  return candidates.find((t) => t.length <= TITLE_MAX) ?? clampAtWord(candidates[candidates.length - 1], TITLE_MAX);
}

interface CatSeoFields {
  name: string;
  color: string;
  ageLabel?: string;
  ageGroup?: string;
  gender?: string;
  price?: number;
  status?: string;
}

/** Keyword-led kitten meta description built from the listing's facts. */
export function catSeoDescription(cat: CatSeoFields): string {
  const c = shortColor(cat.color).toLowerCase();
  const noun = isAdult(cat.ageGroup) ? 'Maine Coon cat' : 'Maine Coon kitten';
  const who = [cat.gender?.toLowerCase(), c].filter(Boolean).join(' ');
  const age = cat.ageLabel?.trim() ? `, ${cat.ageLabel.trim()},` : '';
  if (cat.status === 'Adopted') {
    return fitDescription(
      `${cat.name}, a ${who} ${noun}, has found a home. See our other Maine Coon kittens for sale in Evansville, IN: health-tested parents, written guarantee.`,
    );
  }
  const price = cat.price ? ` for $${cat.price.toLocaleString('en-US')}` : '';
  return fitDescription(
    `${cat.name} is a ${who} ${noun}${age} for sale in Evansville, IN${price}. Vet-checked, microchipped, DNA health-tested parents. Pickup or delivery.`,
  );
}

/** Descriptive, keyword-bearing alt text for a kitten photo. */
export function catImageAlt(name: string, color: string, index = 0): string {
  const base = `${name}, ${shortColor(color).toLowerCase()} Maine Coon kitten for sale in Evansville, IN`;
  return index > 0 ? `${base} (photo ${index + 1})` : base;
}

/**
 * Christmas decorations switch themselves on from 1 December and off after
 * Twelfth Night (6 January), so nobody has to remember to take them down.
 * The site renders client-side only (createRoot), so checking the visitor's
 * clock at runtime is safe.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

export const CHRISTMAS = isChristmasSeason();

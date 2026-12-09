/**
 * Christmas dressing: snow, a garland, a hat on the logo and a festive
 * favicon. It runs from 1 December to 6 January on its own. Set
 * CHRISTMAS_THEME to "on" or "off" to force it either way.
 *
 * Deliberately a server-side variable, not NEXT_PUBLIC_: Next inlines the
 * public ones at build time, so an override would need a rebuild. Every
 * caller is a server component, so this is read per render instead.
 */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const flag = process.env.CHRISTMAS_THEME;
  if (flag === "on") return true;
  if (flag === "off") return false;
  const month = now.getMonth();
  return month === 11 || (month === 0 && now.getDate() <= 6);
}

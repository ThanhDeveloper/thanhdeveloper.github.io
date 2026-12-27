const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Formats "2026", "2026-03" or "2026-03-07" without time-zone shifts. */
export function formatDate(value) {
  const [year, month, day] = String(value).split('-').map(Number);
  if (!month) return String(year);
  return day ? `${MONTHS[month - 1]} ${day}, ${year}` : `${MONTHS[month - 1]} ${year}`;
}

export const formatPeriod = (start, end) => `${formatDate(start)} – ${end ? formatDate(end) : 'Present'}`;

/** True once the last valid day has passed. */
export const isPast = (value) => new Date(`${value}T23:59:59`) < new Date();

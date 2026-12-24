export function formatPostDateCaps(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  const month = parsed
    .toLocaleDateString('en-US', { month: 'short' })
    .toUpperCase();
  const day = parsed.getDate();
  const year = parsed.getFullYear();
  return { label: `${month} ${day}`, year, full: `${month} ${day}, ${year}` };
}

/** e.g. Dec 21, 2026 — minimal index list */
export function formatPostDateList(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatPostDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getReadingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

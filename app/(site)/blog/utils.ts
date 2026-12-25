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

export function getPostYear(date: string) {
  const fromIso = date?.slice(0, 4);
  if (fromIso && /^\d{4}$/.test(fromIso)) {
    return fromIso;
  }
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return 'Unknown';
  }
  return String(parsed.getFullYear());
}

export function groupPostsByYear<T extends { metadata: { publishedAt: string } }>(
  posts: T[],
) {
  const map = new Map<string, T[]>();

  for (const post of posts) {
    const year = getPostYear(post.metadata.publishedAt);
    const bucket = map.get(year);
    if (bucket) {
      bucket.push(post);
    } else {
      map.set(year, [post]);
    }
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => {
      if (a === 'Unknown') return 1;
      if (b === 'Unknown') return -1;
      return Number(b) - Number(a);
    })
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }));
}

import { getBlogPosts } from 'app/db/blog';
import { AUTHOR_NAME, BLOG_BASE_URL, PUBLICATION_TAGLINE } from '../constants';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function GET() {
  const posts = getBlogPosts();

  const items = posts
    .map((post) => {
      const url = `${BLOG_BASE_URL}/${post.slug}`;
      return `
    <item>
      <title>${escapeXml(post.metadata.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml(post.metadata.summary)}</description>
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(AUTHOR_NAME)}</title>
    <link>${BLOG_BASE_URL}</link>
    <description>${escapeXml(PUBLICATION_TAGLINE)}</description>
    <language>en-us</language>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}

import { getBlogPosts } from 'app/db/blog';

const SITE_URL = 'https://dhruvvjyoti.com';
const BLOG_URL =
  process.env.NEXT_PUBLIC_BLOG_URL?.replace(/\/$/, '') ||
  'https://blog.dhruvvjyoti.com';

export default async function sitemap() {
  const blogs = getBlogPosts().map((post) => ({
    url: `${BLOG_URL}/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const routes = ['', '/guestbook', '/uses', '/blog', '/blog/archive', '/ai-info'].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date().toISOString().split('T')[0],
    }),
  );

  const blogIndex = {
    url: BLOG_URL,
    lastModified: new Date().toISOString().split('T')[0],
  };

  return [...routes, blogIndex, ...blogs];
}

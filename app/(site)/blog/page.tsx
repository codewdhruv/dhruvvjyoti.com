import type { Metadata } from 'next';
import Link from 'next/link';
import { getBlogPosts } from 'app/db/blog';
import { BlogPostsIndex } from './BlogPostsIndex';
import {
  AUTHOR_NAME,
  BLOG_BASE_URL,
  PUBLICATION_TAGLINE,
} from './constants';

export const metadata: Metadata = {
  title: `${AUTHOR_NAME} — Blog`,
  description: PUBLICATION_TAGLINE,
  alternates: {
    canonical: `${BLOG_BASE_URL}`,
  },
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="blog-index-page">
      <BlogPostsIndex posts={posts} />
      <p className="blog-index-rss">
        subscribe via <Link href="/blog/feed">RSS</Link>
      </p>
    </div>
  );
}
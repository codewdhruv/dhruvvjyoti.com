import type { Metadata } from 'next';
import { getBlogPosts } from 'app/db/blog';
import { BlogPostsIndex } from '../BlogPostsIndex';
import { AUTHOR_NAME, PUBLICATION_TAGLINE } from '../constants';

export const metadata: Metadata = {
  title: `Archive — ${AUTHOR_NAME}`,
  description: PUBLICATION_TAGLINE,
};

export default function BlogArchivePage() {
  const posts = getBlogPosts();

  return (
    <div className="blog-index-page">
      <BlogPostsIndex heading={`Archive (${posts.length})`} posts={posts} />
    </div>
  );
}
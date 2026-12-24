import Link from 'next/link';
import type { BlogPostMetadata } from 'app/db/blog';
import { formatPostDateList } from './utils';

type Post = {
  slug: string;
  metadata: Pick<BlogPostMetadata, 'title' | 'publishedAt'>;
};

export function BlogPostsIndex({
  posts,
  heading = 'Posts',
}: {
  posts: Post[];
  heading?: string;
}) {
  return (
    <section className="blog-index">
      <h2 className="blog-index-heading">{heading}</h2>
      {posts.length === 0 ? (
        <p className="blog-index-empty">No posts yet.</p>
      ) : (
        <ul className="blog-index-list">
          {posts.map((post) => {
            const dateLabel = formatPostDateList(post.metadata.publishedAt);
            return (
              <li key={post.slug} className="blog-index-item">
                {dateLabel && (
                  <p className="blog-index-date">
                    <time dateTime={post.metadata.publishedAt}>{dateLabel}</time>
                  </p>
                )}
                <h3 className="blog-index-title">
                  <Link href={`/blog/${post.slug}`}>{post.metadata.title}</Link>
                </h3>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
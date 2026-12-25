import Link from 'next/link';
import type { BlogPostMetadata } from 'app/db/blog';
import { formatPostDateList, groupPostsByYear } from './utils';

type Post = {
  slug: string;
  metadata: Pick<BlogPostMetadata, 'title' | 'publishedAt'>;
};

function PostListItem({ post }: { post: Post }) {
  const dateLabel = formatPostDateList(post.metadata.publishedAt);

  return (
    <li className="blog-index-item">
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
}

export function BlogPostsIndex({
  posts,
  heading = 'Posts',
  groupByYear = true,
}: {
  posts: Post[];
  heading?: string;
  groupByYear?: boolean;
}) {
  const yearGroups = groupByYear ? groupPostsByYear(posts) : null;

  return (
    <section className="blog-index">
      <h2 className="blog-index-heading">{heading}</h2>
      {posts.length === 0 ? (
        <p className="blog-index-empty">No posts yet.</p>
      ) : yearGroups ? (
        yearGroups.map(({ year, posts: yearPosts }) => (
          <section key={year} className="blog-index-year" aria-labelledby={`blog-year-${year}`}>
            <h3 id={`blog-year-${year}`} className="blog-index-year-heading">
              {year}
            </h3>
            <ul className="blog-index-list">
              {yearPosts.map((post) => (
                <PostListItem key={post.slug} post={post} />
              ))}
            </ul>
          </section>
        ))
      ) : (
        <ul className="blog-index-list">
          {posts.map((post) => (
            <PostListItem key={post.slug} post={post} />
          ))}
        </ul>
      )}
    </section>
  );
}
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BlogPostBody } from '../BlogPostBody';
import { getBlogPost, getBlogPosts } from 'app/db/blog';
import {
  AUTHOR_NAME,
  BLOG_BASE_URL,
  SUBSTACK_URL,
} from '../constants';
import { SubstackEmbed } from '../SubstackEmbed';
import { formatPostDate, getReadingTime } from '../utils';

type PageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getBlogPost(params.slug);
  if (!post) {
    return { title: 'Post not found' };
  }

  const url = `${BLOG_BASE_URL}/${post.slug}`;
  const title = post.metadata.title;

  return {
    title,
    description: post.metadata.summary,
    authors: [{ name: AUTHOR_NAME }],
    alternates: { canonical: url },
    openGraph: {
      title,
      description: post.metadata.summary,
      type: 'article',
      publishedTime: post.metadata.publishedAt,
      authors: [AUTHOR_NAME],
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.metadata.summary,
    },
  };
}

function ArticleStructuredData({
  title,
  summary,
  publishedAt,
  slug,
}: {
  title: string;
  summary: string;
  publishedAt: string;
  slug: string;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: summary,
    datePublished: publishedAt,
    author: {
      '@type': 'Person',
      name: AUTHOR_NAME,
      url: 'https://dhruvvjyoti.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BLOG_BASE_URL}/${slug}`,
    },
    publisher: {
      '@type': 'Person',
      name: AUTHOR_NAME,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const RESERVED_SLUGS = new Set(['archive', 'feed']);

export default function BlogPostPage({ params }: PageProps) {
  if (RESERVED_SLUGS.has(params.slug)) {
    notFound();
  }

  const post = getBlogPost(params.slug);
  if (!post) {
    notFound();
  }

  const substackUrl = post.metadata.substackUrl;
  const dateLabel = formatPostDate(post.metadata.publishedAt);
  const minutes = getReadingTime(post.content);

  return (
    <div className="blog-article-page">
      <article className="blog-article-inner">
      <ArticleStructuredData
        title={post.metadata.title}
        summary={post.metadata.summary}
        publishedAt={post.metadata.publishedAt}
        slug={post.slug}
      />
      <Link href="/blog" className="blog-back">← All posts</Link>
      <header className="blog-article-header">
        <h1>{post.metadata.title}</h1>
        <p className="blog-article-dek">{post.metadata.summary}</p>
        <div className="blog-byline-row">
          <div className="blog-avatar" aria-hidden="true">DC</div>
          <p className="blog-byline">
            <strong>{AUTHOR_NAME}</strong>
            <br />
            {dateLabel && (
              <time dateTime={post.metadata.publishedAt}>{dateLabel}</time>
            )}
            {dateLabel && ' · '}
            {minutes} min read
          </p>
        </div>
      </header>
      <BlogPostBody content={post.content} />
      <div className="blog-substack-slot" style={{ marginTop: '2.5rem' }}>
        <SubstackEmbed />
      </div>
      <p className="blog-article-note">
        {substackUrl ? (
          <>
            Also on Substack:{' '}
            <a href={substackUrl} target="_blank" rel="noopener noreferrer">
              read there
            </a>
          </>
        ) : (
          <>
            This post is also on{' '}
            <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
              Substack
            </a>
            .
          </>
        )}
      </p>
    </article>
    </div>
  );
}

import { CustomMDX } from 'app/components/mdx';

export function BlogPostBody({ content }: { content: string }) {
  const isHtml = content.trimStart().startsWith('<');

  if (isHtml) {
    return (
      <div
        className="blog-article-body blog-substack-html"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <div className="blog-article-body">
      <CustomMDX source={content} />
    </div>
  );
}

import fs from 'fs';
import path from 'path';

export type BlogPostMetadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  substackUrl?: string;
  featured?: boolean;
  popular?: boolean;
};

type Metadata = BlogPostMetadata;

function parseFrontmatter(fileContent: string) {
  let frontmatterRegex = /---\s*([\s\S]*?)\s*---/;
  let match = frontmatterRegex.exec(fileContent);
  let frontMatterBlock = match![1];
  let content = fileContent.replace(frontmatterRegex, '').trim();
  let frontMatterLines = frontMatterBlock.trim().split('\n');
  let metadata: Partial<Metadata> = {};

  frontMatterLines.forEach((line) => {
    let [key, ...valueArr] = line.split(': ');
    let raw = valueArr.join(': ').trim();
    const field = key.trim();
    if (field === 'featured' || field === 'popular') {
      metadata[field] = raw === 'true';
      return;
    }
    let value = raw.replace(/^['"](.*)['"]$/, '$1');
    metadata[field as keyof Metadata] = value as never;
  });

  return { metadata: metadata as Metadata, content };
}

function getMDXFiles(dir) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

function readMDXFile(filePath) {
  let rawContent = fs.readFileSync(filePath, 'utf-8');
  return parseFrontmatter(rawContent);
}

function extractTweetIds(content) {
  let tweetMatches = content.match(/<StaticTweet\sid="[0-9]+"\s\/>/g);
  return tweetMatches?.map((tweet) => tweet.match(/[0-9]+/g)[0]) || [];
}

function getMDXData(dir) {
  let mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    let { metadata, content } = readMDXFile(path.join(dir, file));
    let slug = path.basename(file, path.extname(file));
    let tweetIds = extractTweetIds(content);
    return {
      metadata,
      slug,
      tweetIds,
      content,
    };
  });
}

export function getBlogPosts() {
  const posts = getMDXData(path.join(process.cwd(), 'content'));
  return posts.sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );
}

export function getBlogPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug);
}

export function getFeaturedPost() {
  const posts = getBlogPosts();
  return posts.find((post) => post.metadata.featured) ?? posts[0];
}

export function getRecentPosts(limit = 6) {
  const posts = getBlogPosts();
  const featured = getFeaturedPost();
  return posts.filter((post) => post.slug !== featured?.slug).slice(0, limit);
}

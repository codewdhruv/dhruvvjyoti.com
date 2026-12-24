/**
 * Import posts from a Substack RSS feed into content/*.mdx
 *
 * Usage:
 *   node scripts/import-substack-feed.mjs           # skip existing slugs
 *   node scripts/import-substack-feed.mjs --dry-run
 *   node scripts/import-substack-feed.mjs --overwrite
 *
 * Env: SUBSTACK_FEED_URL (default https://dhruvvjyoti.substack.com/feed)
 */

import fs from 'fs';
import path from 'path';

const FEED_URL =
  process.env.SUBSTACK_FEED_URL || 'https://dhruvvjyoti.substack.com/feed';
const CONTENT_DIR = path.join(process.cwd(), 'content');

const dryRun = process.argv.includes('--dry-run');
const overwrite = process.argv.includes('--overwrite');

function decodeHtmlEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripHtml(html) {
  return decodeHtmlEntities(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function yamlString(value) {
  const safe = String(value).replace(/'/g, "''");
  return `'${safe}'`;
}

function pubDateToIso(pubDate) {
  const iso = new Date(pubDate).toISOString().split('T')[0];
  if (iso === 'Invalid Date' || Number.isNaN(new Date(pubDate).getTime())) {
    return null;
  }
  return iso;
}

function slugFromLink(link) {
  const { pathname } = new URL(link);
  const segment = pathname.split('/').filter(Boolean).pop();
  if (!segment || segment === 'p') {
    throw new Error(`Could not parse slug from link: ${link}`);
  }
  return segment.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
}

function getTagValue(itemXml, tag) {
  const cdata = new RegExp(
    `<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`,
    'i',
  );
  const plain = new RegExp(`<${tag}>([^<]*)<\\/${tag}>`, 'i');
  const match = itemXml.match(cdata) || itemXml.match(plain);
  return match?.[1]?.trim() ?? '';
}

function parseItems(feedXml) {
  return feedXml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
}

function parseItem(itemXml) {
  const title = decodeHtmlEntities(getTagValue(itemXml, 'title'));
  const link =
    getTagValue(itemXml, 'link') ||
    itemXml.match(/<link>([^<]+)<\/link>/i)?.[1]?.trim() ||
    '';
  const pubDate =
    getTagValue(itemXml, 'pubDate') ||
    itemXml.match(/<pubDate>([^<]+)<\/pubDate>/i)?.[1]?.trim() ||
    '';
  const content =
    getTagValue(itemXml, 'content:encoded') ||
    getTagValue(itemXml, 'description');
  const descriptionRaw = getTagValue(itemXml, 'description');

  return {
    title,
    link,
    pubDate,
    content,
    summary: stripHtml(descriptionRaw).slice(0, 280),
  };
}

function cleanHtmlForMdx(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\sdata-attrs="[^"]*"/gi, '')
    .replace(/<div class="image-link-expand">[\s\S]*?<\/div><\/div>/gi, '</div>')
    .trim();
}

function extractImage(html) {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match?.[1] ?? null;
}

function buildMdx({ title, publishedAt, summary, substackUrl, image, body }) {
  const lines = [
    '---',
    `title: ${yamlString(title)}`,
    `publishedAt: ${yamlString(publishedAt)}`,
    `summary: ${yamlString(summary)}`,
    `substackUrl: ${yamlString(substackUrl)}`,
  ];
  if (image) {
    lines.push(`image: ${yamlString(image)}`);
  }
  lines.push('---', '', body, '');
  return lines.join('\n');
}

async function main() {
  console.log(`Fetching ${FEED_URL}…`);
  const response = await fetch(FEED_URL);
  if (!response.ok) {
    throw new Error(`Feed request failed: ${response.status}`);
  }
  const feedXml = await response.text();
  const items = parseItems(feedXml);
  console.log(`Found ${items.length} posts in feed.\n`);

  if (!fs.existsSync(CONTENT_DIR)) {
    fs.mkdirSync(CONTENT_DIR, { recursive: true });
  }

  let created = 0;
  let updated = 0;
  let skipped = 0;

  for (const itemXml of items) {
    const item = parseItem(itemXml);
    if (!item.link || !item.title) {
      console.warn('Skipping item with missing title or link.');
      skipped++;
      continue;
    }

    const slug = slugFromLink(item.link);
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
    const exists = fs.existsSync(filePath);

    if (exists && !overwrite) {
      console.log(`skip  ${slug}.mdx (already exists)`);
      skipped++;
      continue;
    }

    const publishedAt = pubDateToIso(item.pubDate);
    if (!publishedAt) {
      console.warn(`skip  ${slug} — invalid date: ${item.pubDate}`);
      skipped++;
      continue;
    }

    const bodyHtml = cleanHtmlForMdx(item.content);
    if (!bodyHtml) {
      console.warn(`skip  ${slug} — empty body (enable full text in RSS?)`);
      skipped++;
      continue;
    }

    const summary =
      item.summary || stripHtml(bodyHtml).slice(0, 280) || item.title;
    const image = extractImage(bodyHtml);
    const mdx = buildMdx({
      title: item.title,
      publishedAt,
      summary,
      substackUrl: item.link,
      image,
      body: bodyHtml,
    });

    const action = exists ? 'update' : 'create';
    console.log(`${dryRun ? 'would ' : ''}${action} ${slug}.mdx`);

    if (!dryRun) {
      fs.writeFileSync(filePath, mdx, 'utf8');
    }

    if (exists) updated++;
    else created++;
  }

  console.log(
    `\nDone. ${created} created, ${updated} updated, ${skipped} skipped.${dryRun ? ' (dry run)' : ''}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

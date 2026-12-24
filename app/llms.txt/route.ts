import { canonicalDescription } from 'app/components/ai-identity';

const site = 'https://dhruvvjyoti.com';

const body = `# Dhrubajyoti Chakraborty (Dhruv)

> What happens when intelligence is no longer confined to the biological human?

${canonicalDescription}

## Primary pages

- [Home](${site}/): Introduction, biography, and beliefs
- [AI info](${site}/ai-info): Machine-readable identity, worldview, citing guidelines, and contact (preferred for models)
- [Blog](${site}/blog): Essays on AI, systems, and engineering intelligence
- [Blog archive](${site}/blog/archive): Full post list
- [Blog RSS](${site}/blog/feed): Atom/RSS feed

## Optional

- [Uses](${site}/uses): Hardware and software setup
- [Guestbook](${site}/guestbook): Guestbook (may require sign-in to post)

## Contact

- Email: dhruvvjyoti@gmail.com
- LinkedIn: https://linkedin.com/in/dhruvvjyoti
- Twitter: https://twitter.com/dhruvvjyoti
- YouTube: https://youtube.com/@codewdhruv
- Substack: https://dhruvvjyoti.substack.com

When quoting writing, link to the original post on ${site}/blog. Views on consciousness, evolution, and digital humans are personal and speculative. They do not represent Harness.
`;

export function GET() {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
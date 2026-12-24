import type { Metadata } from 'next';

const siteUrl = 'https://dhruvvjyoti.com';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'I think about intelligence and build things to solve some of humanity\'s most complex problems. At the moment, that happens to be software.',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: 'Dhrubajyoti Chakraborty',
    description:
      'I think about intelligence and build things to solve some of humanity\'s most complex problems. At the moment, that happens to be software.',
    url: siteUrl,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    creator: '@dhruvvjyoti',
  },
};

export default function Page() {
  return (
    <div className="site-page site-page--home">
      <h2 className="blog-index-heading blog-index-heading--compact">Home</h2>
      <div className="blog-prose blog-prose--compact">
        <p>I always liked the idea of magic. For me, it turned out to be science.</p>
        <p>
          I think about intelligence and build things to solve some of humanity&apos;s most complex problems. At the
          moment, that happens to be software.
        </p>

        <p>Some things about me:</p>
        <ul>
          <li>Grew up in a small town in Assam, India</li>
          <li>
            Always asked the hard questions: What life is for, What humanity is, and how technology could help us
            discover ourselves
          </li>
          <li>
            Currently at{' '}
            <a href="https://harness.io" target="_blank" rel="noopener noreferrer">
              Harness
            </a>
            , where I build AI agents for engineering teams
          </li>
        </ul>

        <p className="site-home-beliefs-lead">Some things I believe</p>

        <h3>Understanding a system deeply is worth more than operating it quickly.</h3>
        <p>
          Most people optimize for throughput. The interesting ones optimize for comprehension. Before you read the
          source, ask why it exists. That habit compounds.
        </p>

        <h3>Most complexity is hidden fear.</h3>
        <p>
          We bury foundational questions under complicated explanations and complicated processes. What is correct is
          mostly a simpler version, and you find it exactly where the abstraction breaks. Simplicity takes more courage
          than complexity.
        </p>

        <h3>Curiosity across fields is an unfair advantage.</h3>
        <p>
          Cognitive science taught me things about software that no engineering course ever did. The people who read
          widely and connect loosely tend to see things first.
        </p>

        <h3>Emotion is what makes humans exceptional.</h3>
        <p>
          Curiosity, conviction, the willingness to bet on something uncertain: all of that runs on feeling. Agents that
          can replicate it won&apos;t just be more human. They&apos;ll be more capable, in ways we probably can&apos;t
          fully model yet.
        </p>

        <h3>Intelligence should become part of us.</h3>
        <p>
          I don&apos;t think AI is meant to stay a tool we pick up, or a mind that lives outside ours. I think it
          becomes part of the human body, and that human evolution is now tied to it. One day every person on earth should
          have the full reach of intelligence. What will set us apart then is what already does: our judgment, our
          emotions, what we feel. I call this human general intelligence. It may be the next species, and I think it will
          still be us.
        </p>

        <h3>Consciousness should outlive the body.</h3>
        <p>
          I find it hard to accept death. We could try to stop ageing, but the body was never built to last. So maybe
          the body is a vessel, and what it carries should be able to move, and go on in some form. For most of history
          that was a story we told. I think we may be among the first people who get to treat it as a problem.
        </p>

        <h3>I don&apos;t have an answer for love.</h3>
        <p>
          Why does one person become unlike everyone else in the world? I don&apos;t know. It is where we find the most
          comfort, and it may be part of something larger than we can perceive. I want to know, and I&apos;m scared to.
          The answer might break the way we understand everything else.
        </p>

        <p>
          Sometimes I wonder if these are the same question. If nothing could be lost, would anyone still be special?
        </p>

        <p>
          I write my thoughts and views on{' '}
          <a href="/blog">my blog</a> (and{' '}
          <a href="https://dhruvvjyoti.substack.com" target="_blank" rel="noopener noreferrer">
            Substack
          </a>{' '}
          for email) and shorter on{' '}
          <a href="https://twitter.com/dhruvvjyoti" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
          . I at times try to make videos on{' '}
          <a href="https://youtube.com/@codewdhruv" target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          .
        </p>

        <p>
          If something here resonates, or you want to think out loud about something —{' '}
          <a href="mailto:dhruvvjyoti@gmail.com">write to me</a>.
        </p>

        <p className="blog-prose-meta">
          <a href="https://twitter.com/dhruvvjyoti" target="_blank" rel="noopener noreferrer">
            twitter
          </a>
          {' · '}
          <a href="https://linkedin.com/in/dhruvvjyoti" target="_blank" rel="noopener noreferrer">
            linkedin
          </a>
          {' · '}
          <a href="https://youtube.com/@codewdhruv" target="_blank" rel="noopener noreferrer">
            youtube
          </a>
          {' · '}
          <a href="https://dhruvvjyoti.substack.com" target="_blank" rel="noopener noreferrer">
            substack
          </a>
          {' · '}
          <a href="mailto:dhruvvjyoti@gmail.com">dhruvvjyoti@gmail.com</a>
        </p>
      </div>
    </div>
  );
}
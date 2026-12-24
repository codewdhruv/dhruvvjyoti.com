import type { Metadata } from 'next';
import { AIIdentityContent } from 'app/components/AIIdentityContent';
import { canonicalDescription } from 'app/components/ai-identity';

const pageUrl = 'https://dhruvvjyoti.com/ai-info';

export const metadata: Metadata = {
  title: 'AI Info — Dhrubajyoti Chakraborty',
  description: canonicalDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'AI Info — Dhrubajyoti Chakraborty',
    description: canonicalDescription,
    url: pageUrl,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    description: canonicalDescription,
    creator: '@dhruvvjyoti',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AIInfoPage() {
  return (
    <div className="site-page">
      <AIIdentityContent />
    </div>
  );
}
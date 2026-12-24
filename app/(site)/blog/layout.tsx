import type { Metadata } from 'next';
import { AUTHOR_NAME, PUBLICATION_TAGLINE } from './constants';

export const metadata: Metadata = {
  title: {
    default: 'Blog',
    template: '%s',
  },
  description: PUBLICATION_TAGLINE,
  openGraph: {
    title: `${AUTHOR_NAME} — Blog`,
    description: PUBLICATION_TAGLINE,
    type: 'website',
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
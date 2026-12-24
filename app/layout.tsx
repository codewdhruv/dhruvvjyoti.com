import { Libre_Baskerville } from 'next/font/google';
import './global.css';
import './(site)/blog/blog.css';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { StructuredData } from './components/StructuredData';
const siteUrl = 'https://dhruvvjyoti.com';

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-libre-baskerville',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Dhrubajyoti Chakraborty',
    template: '%s | Dhrubajyoti Chakraborty',
  },
  description:
    'I think about intelligence and build things to solve some of humanity\'s most complex problems. At the moment, that happens to be software.',
  authors: [{ name: 'Dhrubajyoti Chakraborty' }],
  creator: 'Dhrubajyoti Chakraborty',
  openGraph: {
    title: 'Dhrubajyoti Chakraborty',
    description:
      'I think about intelligence and build things to solve some of humanity\'s most complex problems. At the moment, that happens to be software.',
    url: siteUrl,
    siteName: 'Dhrubajyoti Chakraborty',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    title: 'Dhrubajyoti Chakraborty',
    card: 'summary',
    creator: '@dhruvvjyoti',
  },
  alternates: {
    canonical: siteUrl,
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={libreBaskerville.variable}>
      <head>
        <StructuredData />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

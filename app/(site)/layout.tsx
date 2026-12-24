import { Libre_Baskerville } from 'next/font/google';
import './blog/blog.css';
import { SiteChrome } from '../components/SiteChrome';

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-libre-baskerville',
});

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={libreBaskerville.variable}>
      <SiteChrome>{children}</SiteChrome>
    </div>
  );
}
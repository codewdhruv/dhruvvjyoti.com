import Link from 'next/link';
import { BlogSiteHeader } from '../(site)/blog/BlogSiteHeader';
import { SUBSTACK_URL } from '../(site)/blog/constants';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="blog-root">
      <div className="site-layout">
        <BlogSiteHeader />
        <div className="site-main-column">
          <main>{children}</main>
          <footer className="blog-site-footer">
            <p>
              <a href="https://dhruvvjyoti.com">dhruvvjyoti.com</a>
              {' · '}
              <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
                Subscribe
              </a>
              {' · '}
              <a href="mailto:dhruvvjyoti@gmail.com">Write to me</a>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
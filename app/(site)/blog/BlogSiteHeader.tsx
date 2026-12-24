'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AUTHOR_NAME, SUBSTACK_URL } from './constants';

type NavItem = {
  href: string;
  label: string;
  match: (path: string) => boolean;
  external?: boolean;
};

const navItems: NavItem[] = [
  { href: '/', label: 'Home', match: (path) => path === '/' },
  {
    href: '/blog',
    label: 'Posts',
    match: (path) => path === '/blog' || /^\/blog\/[^/]+$/.test(path),
  },
  { href: '/blog/archive', label: 'Archive', match: (path) => path === '/blog/archive' },
  { href: SUBSTACK_URL, label: 'Subscribe', match: () => false, external: true },
  { href: '/blog/feed', label: 'RSS', match: (path) => path === '/blog/feed' },
];

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const className = item.match(pathname) ? 'site-nav-link is-active' : 'site-nav-link';

  if (item.external) {
    return (
      <a
        href={item.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

export function BlogSiteHeader() {
  const pathname = usePathname() ?? '';

  return (
    <aside className="site-sidebar">
      <Link href="/" className="site-masthead-title">
        {AUTHOR_NAME}
      </Link>
      <nav className="site-side-nav" aria-label="Site">
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink item={item} pathname={pathname} />
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
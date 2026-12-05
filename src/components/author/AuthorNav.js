'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

const links = [
  {href: '/author', label: 'Series'},
  {href: '/author/bio', label: 'Bio'},
];

/**
 * Series is the catalog and every book page. Bio is its own item.
 * @param {string} href
 * @param {string} pathname
 * @return {boolean}
 */
function isCurrent(href, pathname) {
  if (href === '/author/bio') {
    return pathname === '/author/bio' || pathname.startsWith('/author/bio/');
  }
  if (pathname === '/author/bio' || pathname.startsWith('/author/bio/')) {
    return false;
  }
  return pathname === '/author' || pathname.startsWith('/author/');
}

/**
 * Author-site navigation. One series link, not a link per title.
 * @return {import('react').ReactElement}
 */
export default function AuthorNav() {
  const pathname = usePathname();
  return (
    <nav className='author-nav' aria-label='Author'>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isCurrent(link.href, pathname) ? 'page' : undefined}
        >
          {link.label}
        </Link>
      ))}
      <Link href='/professional'>Professional</Link>
    </nav>
  );
}

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

const links = [
  {href: '/author', label: 'Books'},
  {
    href: '/author/cities-of-stone',
    label: 'Cities of Stone',
    also: ['/author/the-fractured-city', '/author/the-unbroken-keep'],
  },
  {
    href: '/author/false-continuity',
    label: 'False Continuity',
    also: ['/author/deception-day'],
  },
  {href: '/author/chasing-clarity', label: 'Chasing Clarity'},
  {href: '/author/bio', label: 'Bio'},
];

/**
 * Author-site navigation. Highlights the current book page.
 * @return {import('react').ReactElement}
 */
export default function AuthorNav() {
  const pathname = usePathname();
  return (
    <nav className='author-nav' aria-label='Books'>
      {links.map((link) => {
        const current = link.href === '/author'
          ? pathname === '/author'
          : pathname.startsWith(link.href)
            || (link.also || []).some((prefix) => pathname.startsWith(prefix));
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? 'page' : undefined}
          >
            {link.label}
          </Link>
        );
      })}
      <Link href='/portfolio'>Portfolio</Link>
    </nav>
  );
}

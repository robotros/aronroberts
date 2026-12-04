'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

const links = [
  {href: '/author', label: 'Home'},
  {href: '/author/early-life', label: 'Early Life'},
  {href: '/author/college-years', label: 'College Years'},
  {href: '/author/adulthood', label: 'Adulthood'},
];

/**
 * Author-site navigation. Highlights the current essay.
 * @return {import('react').ReactElement}
 */
export default function AuthorNav() {
  const pathname = usePathname();
  return (
    <nav className='author-nav' aria-label='Author pages'>
      {links.map((link) => {
        const current = pathname === link.href;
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

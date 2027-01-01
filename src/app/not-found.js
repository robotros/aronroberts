import Link from 'next/link';
import './gate.css';

export const metadata = {
  title: 'Page not found · Aron Roberts',
  robots: {index: false, follow: false},
};

/**
 * Fallback when a route is missing.
 * @return {import('react').ReactElement}
 */
export default function NotFound() {
  return (
    <main className='gate'>
      <div className='gate-bar'>
        <h1>Page not found</h1>
        <span>Aron Roberts</span>
      </div>
      <p className='gate-missing'>
        <Link href='/'>Return home</Link>
      </p>
    </main>
  );
}

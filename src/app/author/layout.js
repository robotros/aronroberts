import Link from 'next/link';
import AuthorNav from '../../components/author/AuthorNav';
import './author.css';

/**
 * Author site shell, separate from the technical portfolio.
 * @param {{children: import('react').ReactNode}} props
 * @return {import('react').ReactElement}
 */
export default function AuthorLayout({children}) {
  return (
    <div className='author-site'>
      <header className='author-mast'>
        <Link href='/author' className='author-word'>Aron Roberts</Link>
        <AuthorNav />
      </header>
      {children}
      <footer className='author-foot'>
        <span>Essays by Aron Roberts</span>
        <Link href='/'>Both sites</Link>
      </footer>
    </div>
  );
}

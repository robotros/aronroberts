import Link from 'next/link';
import {bookBySlug} from '../../content/books';
import {bookJsonLd, breadcrumbJsonLd} from '../../lib/site';
import JsonLd from '../JsonLd';
import BookActions from './BookActions';

/**
 * One book, with its store link and character page.
 * @param {{slug: string}} props
 * @return {import('react').ReactElement|null}
 */
export default function BookPage({slug}) {
  const found = bookBySlug(slug);
  if (!found) {
    return null;
  }
  const {work, book} = found;
  return (
    <article className='work'>
      <JsonLd data={bookJsonLd(work, book)} />
      <JsonLd data={breadcrumbJsonLd([
        {name: 'Aron Roberts', path: '/'},
        {name: 'Books', path: '/author'},
        {name: work.shortTitle, path: '/author/' + work.slug},
        {name: book.title, path: '/author/' + book.slug},
      ])} />
      {work.cover ? (
        <img className='cover' src={work.cover} alt={book.title + ' cover'} />
      ) : (
        <div className={'jacket ' + work.jacket} aria-hidden='true'>
          <span>{book.label}</span>
          <strong>{book.title}</strong>
        </div>
      )}
      <div>
        <p className='author-kicker'>
          {[work.shortTitle, book.status, book.when].filter(Boolean).join(' · ')}
        </p>
        <h1>{book.title}</h1>
        <p className='author-lede'>{book.description}</p>
        <BookActions book={book} arc={work.arc} />
        <nav className='essay-turn' aria-label='Series'>
          <Link href={'/author/' + work.slug}>{work.shortTitle}</Link>
          <Link href='/author'>All books</Link>
        </nav>
      </div>
    </article>
  );
}

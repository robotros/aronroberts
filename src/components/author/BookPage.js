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
  const cover = book.cover || work.cover;
  const paragraphs = book.longDescription || [book.description];
  const editions = book.editions || [];
  return (
    <article className='work'>
      <JsonLd data={bookJsonLd(work, book)} />
      <JsonLd data={breadcrumbJsonLd([
        {name: 'Aron Roberts', path: '/'},
        {name: 'Books', path: '/author'},
        {name: work.shortTitle, path: '/author/' + work.slug},
        {name: book.title, path: '/author/' + book.slug},
      ])} />
      {cover ? (
        <img className='cover' src={cover} alt={book.title + ' cover'} />
      ) : (
        <div className={'jacket ' + work.jacket} aria-hidden='true'>
          <span>{book.label}</span>
          <strong>{book.title}</strong>
        </div>
      )}
      <div>
        <p className='author-kicker'>
          {[work.shortTitle, book.status, book.when]
            .filter((part) => part && part.toLowerCase() !== 'to be published')
            .join(' · ')}
        </p>
        <h1>{book.title}</h1>
        {paragraphs.map((paragraph) => (
          <p className='author-lede' key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
        {editions.length > 0 ? (
          <ul className='book-editions'>
            {editions.map((edition) => (
              <li key={edition.format}>
                {edition.format}
                {edition.price ? ' $' + edition.price : ''}
                {edition.isbn ? ' · ISBN ' + edition.isbn : ''}
              </li>
            ))}
          </ul>
        ) : null}
        <BookActions book={book} arc={work.arc} />
        <nav className='essay-turn' aria-label='Series'>
          <Link href={'/author/' + work.slug}>{work.shortTitle}</Link>
          <Link href='/author'>All books</Link>
        </nav>
      </div>
    </article>
  );
}

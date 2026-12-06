import Link from 'next/link';
import {workBySlug} from '../../content/books';
import {breadcrumbJsonLd, seriesJsonLd} from '../../lib/site';
import JsonLd from '../JsonLd';
import BookActions from './BookActions';
import Cover from './Cover';

/**
 * One published or forthcoming work.
 * @param {{slug: string}} props
 * @return {import('react').ReactElement}
 */
export default function WorkPage({slug}) {
  const found = workBySlug(slug);
  const {work, previous, next} = found;
  return (
    <article className='work series-page'>
      <JsonLd data={seriesJsonLd(work)} />
      <JsonLd data={breadcrumbJsonLd([
        {name: 'Aron Roberts', path: '/'},
        {name: 'Books', path: '/author'},
        {name: work.shortTitle, path: '/author/' + work.slug},
      ])} />
      <Cover work={work} named />
      <div>
        <h1>{work.title}</h1>
        {work.subtitle ? <p className='work-subtitle'>{work.subtitle}</p> : null}
        {work.summary ? <p className='author-lede'>{work.summary}</p> : null}
        {work.arc ? (
          <p className='book-actions'>
            <a className='arc-link' href={work.arc} target='_blank' rel='noopener noreferrer'>
              Join the ARC team
            </a>
          </p>
        ) : null}
        {work.books.length > 0 ? (
          <ol className='book-list'>
            {work.books.map((book) => (
              <li key={book.title} className='book-entry'>
                {book.cover ? (
                  <img className='book-cover' src={book.cover} alt={book.title + ' cover'} />
                ) : null}
                <div>
                  <p className='author-kicker'>
                    {[book.label, book.status, book.when]
                      .filter((part) => part && part.toLowerCase() !== 'to be published')
                      .join(' · ')}
                  </p>
                  <h2><Link href={'/author/' + book.slug}>{book.title}</Link></h2>
                  <p>{book.blurb || book.description}</p>
                  <BookActions book={book} />
                </div>
              </li>
            ))}
          </ol>
        ) : null}
        <nav className='essay-turn' aria-label='More books'>
          {previous ? (
            <Link href={'/author/' + previous.slug}>{previous.shortTitle}</Link>
          ) : <span />}
          {next ? (
            <Link href={'/author/' + next.slug}>{next.shortTitle}</Link>
          ) : (
            <Link href='/author'>All books</Link>
          )}
        </nav>
      </div>
    </article>
  );
}

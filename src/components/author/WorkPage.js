import Link from 'next/link';
import {workBySlug} from '../../content/books';

/**
 * One published or forthcoming work.
 * @param {{slug: string}} props
 * @return {import('react').ReactElement}
 */
export default function WorkPage({slug}) {
  const found = workBySlug(slug);
  const {work, previous, next} = found;
  return (
    <article className='work'>
      <div className={'jacket ' + work.jacket} aria-hidden='true'>
        <span>{work.kind}</span>
        <strong>{work.shortTitle}</strong>
      </div>
      <div>
        <p className='author-kicker'>{work.status}</p>
        <h1>{work.title}</h1>
        {work.subtitle ? <p className='work-subtitle'>{work.subtitle}</p> : null}
        <p className='author-lede'>{work.summary}</p>
        {work.books.length > 0 ? (
          <ol className='book-list'>
            {work.books.map((book) => (
              <li key={book.title}>
                <p className='author-kicker'>{book.label} · {book.status} · {book.when}</p>
                <h2>{book.title}</h2>
                <p>{book.description}</p>
                <a href={book.href} target='_blank' rel='noopener noreferrer'>
                  {book.linkLabel}
                </a>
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

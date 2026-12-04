import Link from 'next/link';
import {works} from '../../content/books';

export const metadata = {
  title: 'Author · Aron Roberts',
  description: 'Books by Aron Roberts: The Cities of Stone Saga, the Freedom Day Trilogy, and Chasing Clarity.',
};

/**
 * Author homepage: published and forthcoming books.
 * @return {import('react').ReactElement}
 */
export default function AuthorHome() {
  return (
    <main className='author-home'>
      <p className='author-kicker'>Author</p>
      <h1>Published, and still to come.</h1>
      <p className='author-lede'>
        Aron Roberts is a technologist, storyteller, and lifelong reader.
        The Cities of Stone saga is underway. The Freedom Day Trilogy and
        Chasing Clarity are still to be published.
      </p>
      <ol className='author-list'>
        {works.map((work) => (
          <li key={work.slug}>
            <Link href={'/author/' + work.slug}>
              <span className={'jacket ' + work.jacket} aria-hidden='true'>
                <span>{work.kind}</span>
                <strong>{work.shortTitle}</strong>
              </span>
              <span className='work-copy'>
                <p className='author-kicker'>{work.status}</p>
                <h2>{work.title}</h2>
                {work.subtitle ? <p className='work-subtitle'>{work.subtitle}</p> : null}
                <p>{work.summary}</p>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}

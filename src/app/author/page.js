import Link from 'next/link';
import {works} from '../../content/books';
import Cover from '../../components/author/Cover';
import {pageMeta} from '../../lib/site';

export const metadata = pageMeta({
  title: 'Books by Aron Roberts',
  description: 'Books by Aron Roberts: The Cities of Stone saga, including The Fractured City, plus False Continuity and the memoir Chasing Clarity.',
  path: '/author',
  image: '/covers/cities-of-stone.webp',
});

/**
 * Author homepage: published and forthcoming books.
 * @return {import('react').ReactElement}
 */
export default function AuthorHome() {
  return (
    <main className='author-home'>
      <h1 className='visually-hidden'>Books by Aron Roberts</h1>
      <p className='author-kicker'>Author</p>
      <p className='author-lede'>
        Aron Roberts is a technologist, storyteller, and lifelong reader.
        The Cities of Stone saga is underway. False Continuity and
        Chasing Clarity are still to be published.
      </p>
      <ol className='author-list'>
        {works.map((work) => (
          <li key={work.slug}>
            <Link href={'/author/' + work.slug}>
              <Cover work={work} />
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

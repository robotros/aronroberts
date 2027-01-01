import Link from 'next/link';
import {works} from '../../content/books';
import Cover from '../../components/author/Cover';
import JsonLd from '../../components/JsonLd';
import {catalogJsonLd, pageMeta} from '../../lib/site';

export const metadata = pageMeta({
  title: 'Books by Aron Roberts',
  description: 'Books by Aron Roberts: The Cities of Stone saga, including The Fractured City, plus False Continuity and the memoir Chasing Clarity.',
  path: '/author',
  image: '/og/author.png',
});

/**
 * Author homepage: published and forthcoming books.
 * @return {import('react').ReactElement}
 */
export default function AuthorHome() {
  return (
    <main className='author-home'>
      <JsonLd data={catalogJsonLd(works)} />
      <h1 className='visually-hidden'>Books by Aron Roberts</h1>
      <p className='author-kicker'>Author</p>
      <p className='author-lede'>
        Aron Roberts is a technologist, storyteller, and lifelong reader.
        The Cities of Stone saga is underway.
      </p>
      <ol className='author-list'>
        {works.map((work) => (
          <li key={work.slug}>
            <Link href={'/author/' + work.slug}>
              <Cover work={work} />
              <span className='work-copy'>
                <h2>{work.title}</h2>
                {work.subtitle ? <p className='work-subtitle'>{work.subtitle}</p> : null}
                {work.summary ? <p>{work.summary}</p> : null}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}

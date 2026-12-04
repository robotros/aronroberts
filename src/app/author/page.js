import Link from 'next/link';
import {essays} from '../../content/essays';

export const metadata = {
  title: 'Author · Aron Roberts',
  description: 'Essays by Aron Roberts about Whittier, Long Beach, and the years after college.',
};

/**
 * Author homepage: a short introduction and the essay list.
 * @return {import('react').ReactElement}
 */
export default function AuthorHome() {
  return (
    <main className='author-home'>
      <p className='author-kicker'>Author</p>
      <h1>A life told in three chapters.</h1>
      <p className='author-lede'>
        Aron Roberts writes about the places and people that shaped him:
        a childhood in Whittier, the years at California State University
        Long Beach, and the work that followed.
      </p>
      <ol className='author-list'>
        {essays.map((essay) => (
          <li key={essay.slug}>
            <Link href={'/author/' + essay.slug}>
              <p className='author-kicker'>{essay.place}</p>
              <h2>{essay.title}</h2>
              <p>{essay.paragraphs[0]}</p>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}

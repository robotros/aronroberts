import {bio} from '../../../content/bio';
import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Bio · Aron Roberts',
  description: 'Aron Roberts is an IT applications manager and fiction author. He grew up in Whittier, California.',
  path: '/author/bio',
});

/**
 * Author-site bio, the same text as the portfolio bio.
 * @return {import('react').ReactElement}
 */
export default function AuthorBioPage() {
  return (
    <main className='author-home'>
      <p className='author-kicker'>Bio</p>
      <h1>Aron Roberts</h1>
      <div className='bio-copy'>
        {bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </main>
  );
}

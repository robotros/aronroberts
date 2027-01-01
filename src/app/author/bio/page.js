import {bio} from '../../../content/bio';
import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Author bio · Aron Roberts',
  description: 'Biography of Aron Roberts, fiction author of the Cities of Stone saga, who grew up in Whittier, California.',
  path: '/author/bio',
  image: '/og/author.png',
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

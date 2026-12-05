import {bio} from '../content/bio';

/**
 * Portfolio bio.
 * @return {import('react').ReactElement}
 */
export default function Bio() {
  return (
    <main className='profile'>
      <p className='profile-kicker'>Bio</p>
      <h1>Aron Roberts</h1>
      <div className='bio-copy'>
        {bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </main>
  );
}

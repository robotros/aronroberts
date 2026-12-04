import Link from 'next/link';
import {essayBySlug} from '../../content/essays';

/**
 * Long-form essay page for one chapter of the life story.
 * @param {{slug: string}} props
 * @return {import('react').ReactElement}
 */
export default function EssayPage({slug}) {
  const found = essayBySlug(slug);
  const {essay, previous, next} = found;
  return (
    <article className='essay'>
      <p className='essay-kicker'>{essay.place}</p>
      <h1>{essay.title}</h1>
      {essay.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
      <nav className='essay-turn' aria-label='More essays'>
        {previous ? (
          <Link href={'/author/' + previous.slug}>Previous: {previous.title}</Link>
        ) : <span />}
        {next ? (
          <Link href={'/author/' + next.slug}>Next: {next.title}</Link>
        ) : (
          <Link href='/author'>Back to the author page</Link>
        )}
      </nav>
    </article>
  );
}

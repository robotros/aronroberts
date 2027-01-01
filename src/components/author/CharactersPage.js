import Link from 'next/link';
import {bookBySlug} from '../../content/books';
import {breadcrumbJsonLd, charactersJsonLd} from '../../lib/site';
import JsonLd from '../JsonLd';

/**
 * Character portraits for one book.
 * @param {{slug: string}} props
 * @return {import('react').ReactElement|null}
 */
export default function CharactersPage({slug}) {
  const found = bookBySlug(slug);
  if (!found || !found.book.characters || found.book.characters.length === 0) {
    return null;
  }
  const {work, book} = found;
  return (
    <article className='author-home characters'>
      <JsonLd data={charactersJsonLd(book, book.characters)} />
      <JsonLd data={breadcrumbJsonLd([
        {name: 'Aron Roberts', path: '/'},
        {name: 'Books', path: '/author'},
        {name: work.shortTitle, path: '/author/' + work.slug},
        {name: book.title, path: '/author/' + book.slug},
        {name: 'Meet the Characters', path: '/author/' + book.slug + '/characters'},
      ])} />
      <p className='author-kicker'>{work.title} · {book.label}</p>
      <h1>Meet the Characters</h1>
      <p className='work-subtitle'>{book.title}</p>
      {book.characters.map((character) => (
        <article
          className={character.image ? 'character character-portrait' : 'character'}
          id={character.slug}
          key={character.slug}
        >
          {character.image ? (
            <img src={character.image} alt={character.name + ' character card' + (character.role ? ', ' + character.role : '')} />
          ) : null}
          <div>
            <h2>{character.name}</h2>
            {character.bio || character.role ? (
              <p>{character.bio || character.role}</p>
            ) : null}
          </div>
        </article>
      ))}
      <p className='character-back'>
        <Link href={'/author/' + book.slug}>Back to {book.title}</Link>
      </p>
    </article>
  );
}

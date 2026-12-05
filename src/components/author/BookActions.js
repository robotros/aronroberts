import Link from 'next/link';

/**
 * Store, ARC team, and character links for one book.
 * The store link is a Universal Book Link, shown only when that URL is on file.
 * @param {{book: {slug: string, ubl?: string|null, characters?: object[]}, arc?: string|null}} props
 * @return {import('react').ReactElement|null}
 */
export default function BookActions({book, arc}) {
  const characters = book.characters || [];
  if (!book.ubl && !arc && characters.length === 0) {
    return null;
  }
  return (
    <p className='book-actions'>
      {book.ubl ? (
        <a className='store-link' href={book.ubl} target='_blank' rel='noopener noreferrer'>
          Find it at your store
        </a>
      ) : null}
      {arc ? (
        <a className='arc-link' href={arc} target='_blank' rel='noopener noreferrer'>
          Join the ARC team
        </a>
      ) : null}
      {characters.length > 0 ? (
        <Link className='meet-link' href={'/author/' + book.slug + '/characters'}>
          Meet the Characters
        </Link>
      ) : null}
    </p>
  );
}

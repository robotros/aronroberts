import CharactersPage from '../../../../components/author/CharactersPage';

import {pageMeta} from '../../../../lib/site';

export const metadata = pageMeta({
  title: 'Meet the Characters — The Unbroken Keep · Aron Roberts',
  description: 'Ash, Edda, and Ren, from The Unbroken Keep.',
  path: '/author/the-unbroken-keep/characters',
  image: '/covers/cities-of-stone.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function UnbrokenKeepCharactersPage() {
  return <CharactersPage slug='the-unbroken-keep' />;
}

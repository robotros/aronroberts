import CharactersPage from '../../../../components/author/CharactersPage';

import {pageMeta} from '../../../../lib/site';

export const metadata = pageMeta({
  title: 'Meet the Characters — The Fractured City · Aron Roberts',
  description: 'Ash, Edda, and Ren, from The Fractured City.',
  path: '/author/the-fractured-city/characters',
  image: '/covers/cities-of-stone.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function FracturedCityCharactersPage() {
  return <CharactersPage slug='the-fractured-city' />;
}

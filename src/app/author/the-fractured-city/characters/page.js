import CharactersPage from '../../../../components/author/CharactersPage';

import {pageMeta} from '../../../../lib/site';

export const metadata = pageMeta({
  title: 'Meet the Characters — The Fractured City · Aron Roberts',
  description: 'Character cards from The Fractured City, including Ash, Edda, and Ren.',
  path: '/author/the-fractured-city/characters',
  image: '/covers/the-fractured-city/ash.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function FracturedCityCharactersPage() {
  return <CharactersPage slug='the-fractured-city' />;
}

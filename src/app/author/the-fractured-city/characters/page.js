import CharactersPage from '../../../../components/author/CharactersPage';

export const metadata = {
  title: 'Meet the Characters — The Fractured City · Aron Roberts',
  description: 'Ash, Edda, and Ren, from The Fractured City.',
};

/**
 * @return {import('react').ReactElement}
 */
export default function FracturedCityCharactersPage() {
  return <CharactersPage slug='the-fractured-city' />;
}

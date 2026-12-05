import CharactersPage from '../../../../components/author/CharactersPage';

export const metadata = {
  title: 'Meet the Characters — The Unbroken Keep · Aron Roberts',
  description: 'Ash, Edda, and Ren, from The Unbroken Keep.',
};

/**
 * @return {import('react').ReactElement}
 */
export default function UnbrokenKeepCharactersPage() {
  return <CharactersPage slug='the-unbroken-keep' />;
}

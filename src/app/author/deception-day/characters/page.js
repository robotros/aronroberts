import CharactersPage from '../../../../components/author/CharactersPage';

export const metadata = {
  title: 'Meet the Characters — Deception Day · Aron Roberts',
  description: 'The cast of Deception Day, book one of False Continuity.',
};

/**
 * @return {import('react').ReactElement}
 */
export default function DeceptionDayCharactersPage() {
  return <CharactersPage slug='deception-day' />;
}

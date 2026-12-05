import CharactersPage from '../../../../components/author/CharactersPage';

import {pageMeta} from '../../../../lib/site';

export const metadata = pageMeta({
  title: 'Meet the Characters — Deception Day · Aron Roberts',
  description: 'The cast of Deception Day, book one of False Continuity.',
  path: '/author/deception-day/characters',
  image: '/covers/false-continuity.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function DeceptionDayCharactersPage() {
  return <CharactersPage slug='deception-day' />;
}

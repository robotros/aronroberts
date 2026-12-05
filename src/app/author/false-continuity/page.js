import WorkPage from '../../../components/author/WorkPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'False Continuity · Aron Roberts',
  description: 'False Continuity by Aron Roberts is still to be published. Book 1 is Deception Day.',
  path: '/author/false-continuity',
  image: '/covers/false-continuity.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function FalseContinuityPage() {
  return <WorkPage slug='false-continuity' />;
}

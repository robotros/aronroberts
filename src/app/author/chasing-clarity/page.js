import WorkPage from '../../../components/author/WorkPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Chasing Clarity · Aron Roberts',
  description: 'Chasing Clarity: A Memoir of a clouded mind.',
  path: '/author/chasing-clarity',
  image: '/og/chasing-clarity.png',
  type: 'book',
});

/**
 * @return {import('react').ReactElement}
 */
export default function ChasingClarityPage() {
  return <WorkPage slug='chasing-clarity' />;
}

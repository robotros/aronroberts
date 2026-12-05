import WorkPage from '../../../components/author/WorkPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'The Cities of Stone Saga · Aron Roberts',
  description: 'Epic fantasy by Aron Roberts. The Fractured City is published. The Unbroken Keep is available for preorder.',
  path: '/author/cities-of-stone',
  image: '/covers/cities-of-stone.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function CitiesOfStonePage() {
  return <WorkPage slug='cities-of-stone' />;
}

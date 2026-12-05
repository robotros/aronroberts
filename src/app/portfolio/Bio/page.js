import Bio from '../../../components/Bio';

export const metadata = {
  title: 'Bio · Aron Roberts',
  description: 'Aron Roberts is an IT applications manager and fiction author.',
};

/**
 * Portfolio bio route.
 * @return {import('react').ReactElement}
 */
export default function BioPage() {
  return <Bio />;
}

import Credentials from '../../../components/Credentials';
import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Credentials · Aron Roberts',
  description: 'Computer science degree, Udacity nanodegree, Scrum, and Microsoft cloud credentials.',
  path: '/professional/Credentials',
});

/**
 * Portfolio credentials route.
 * @return {import('react').ReactElement}
 */
export default function CredentialsPage() {
  return <Credentials />;
}

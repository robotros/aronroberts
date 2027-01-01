import Head from '../../components/Head';
import Foot from '../../components/Foot';
import {pageMeta} from '../../lib/site';
import './portfolio.css';

const nav = [
  {path: '/professional', label: 'Professional'},
  {path: '/professional/Bio', label: 'Bio'},
  {path: '/professional/Credentials', label: 'Credentials'},
  {path: '/author', label: 'Author'},
];

const social = [
  {url: 'https://www.linkedin.com/in/aronroberts', label: 'LinkedIn'},
  {url: 'https://github.com/robotros', label: 'GitHub'},
];

export const metadata = pageMeta({
  title: 'IT Applications Leader · Aron Roberts',
  description: 'Aron Roberts is Information Technology Application Manager at Vytalogy Wellness, leading ERP programs and systems and AI adoption on Microsoft Fabric, Power Automate, and Copilot.',
  path: '/professional',
  image: '/og/professional.png',
});

/**
 * Existing portfolio chrome: navbar, footer, and Bootstrap behavior.
 * @param {{children: import('react').ReactNode}} props
 * @return {import('react').ReactElement}
 */
export default function PortfolioLayout({children}) {
  return (
    <div className='portfolio-site'>
      <Head Nav={nav} />
      <div className='center'>
        {children}
      </div>
      <Foot social={social} />
    </div>
  );
}

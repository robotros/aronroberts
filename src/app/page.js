import Link from 'next/link';
import './gate.css';

/**
 * Front door with the technical portfolio and the author site.
 * @return {import('react').ReactElement}
 */
export default function GatePage() {
  return (
    <main className='gate'>
      <div className='gate-bar'>
        <span>Aron Roberts</span>
        <span>Two ways in</span>
      </div>
      <div className='gate-grid'>
        <Link href='/professional' className='gate-card gate-tech'>
          <img className='gate-tech-photo' src='/img/banner.jpg' alt='' />
          <div className='gate-card-copy'>
            <p className='gate-index'>01</p>
            <h2>IT leadership</h2>
            <p>ERP programs, systems and AI adoption, and credentials.</p>
            <span className='gate-enter'>Enter professional</span>
          </div>
        </Link>
        <Link href='/author' className='gate-card gate-author'>
          <div className='gate-card-copy'>
            <p className='gate-index'>02</p>
            <h2>Author page</h2>
            <p>The Cities of Stone saga, False Continuity, and Chasing Clarity.</p>
            <span className='gate-enter'>See the books</span>
          </div>
        </Link>
      </div>
    </main>
  );
}

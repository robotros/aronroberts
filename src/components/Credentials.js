import {credentials, profile} from '../content/leadership';

/**
 * Education and certificates from the public LinkedIn record.
 * @return {import('react').ReactElement}
 */
export default function Credentials() {
  return (
    <main className='profile'>
      <p className='profile-kicker'>Credentials</p>
      <h1>Education and certificates</h1>
      <p className='profile-summary'>
        A computer science degree, a front-end nanodegree, and the certificates
        that still sit behind the ERP and application work.
      </p>
      <section className='profile-section' aria-labelledby='education-heading'>
        <h2 id='education-heading'>Education</h2>
        <ul className='credential-list'>
          {credentials.education.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.org}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className='profile-section' aria-labelledby='certificates-heading'>
        <h2 id='certificates-heading'>Certificates</h2>
        <ul className='credential-list'>
          {credentials.certificates.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.org}</p>
            </li>
          ))}
        </ul>
      </section>
      <p className='profile-more'>
        <a href={profile.linkedin} rel='noopener noreferrer'>Full record on LinkedIn</a>
      </p>
    </main>
  );
}

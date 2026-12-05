import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'Aron Roberts',
  description: 'Aron Roberts, engineer and author. Choose the technical portfolio or the author page.',
  authors: [{name: 'Aron Roberts'}],
  icons: {icon: '/favicon.ico'},
};

/**
 * Shared document shell. Portfolio chrome lives on the portfolio route.
 * @param {{children: import('react').ReactNode}} props
 * @return {import('react').ReactElement}
 */
export default function RootLayout({children}) {
  return (
    <html lang='en'>
      <head>
        <link href='https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Expletus+Sans&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Source+Sans+3:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap' rel='stylesheet' />
        <link
          rel='stylesheet'
          href='https://stackpath.bootstrapcdn.com/bootstrap/4.2.1/css/bootstrap.min.css'
          integrity='sha384-GJzZqFGwb1QTTN6wy59ffF1BuGJpLSa9DkKMp0DgiMDm4iYMj70gZWKYbI706tWS'
          crossOrigin='anonymous'
        />
      </head>
      <body>
        {children}
        <Script
          src='https://code.jquery.com/jquery-3.3.1.slim.min.js'
          integrity='sha384-q8i/X+965DzO0rT7abK41JStQIAqVgRVzpbzo5smXKp4YfRvH+8abtTE1Pi6jizo'
          crossOrigin='anonymous'
          strategy='beforeInteractive'
        />
        <Script
          src='https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.6/umd/popper.min.js'
          integrity='sha384-wHAiFfRlMFy6i5SRaxvfOCifBUQy1xHdJ/yoi7FRNXMRBu5WHdZYu1hA6ZOblgut'
          crossOrigin='anonymous'
          strategy='beforeInteractive'
        />
        <Script
          src='https://stackpath.bootstrapcdn.com/bootstrap/4.2.1/js/bootstrap.min.js'
          integrity='sha384-B0UglyR+jN6CkvvICOB2joaf5I4l3gm9GU6Hc1og6Ls7i6U/mkkaduKaBhlAXv9k'
          crossOrigin='anonymous'
          strategy='beforeInteractive'
        />
      </body>
    </html>
  );
}

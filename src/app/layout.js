import './globals.css';
import JsonLd from '../components/JsonLd';
import {pageMeta, personJsonLd, siteUrl, websiteJsonLd} from '../lib/site';

const home = pageMeta({
  title: 'Aron Roberts',
  description: 'Aron Roberts is an IT applications leader and fiction author. Portfolio, ERP work, and books.',
  path: '/',
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  ...home,
  authors: [{name: 'Aron Roberts', url: siteUrl}],
  icons: {
    icon: [
      {url: '/favicon.ico'},
      {url: '/icon-192.png', sizes: '192x192', type: 'image/png'},
      {url: '/icon-512.png', sizes: '512x512', type: 'image/png'},
    ],
    apple: {url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png'},
  },
  robots: {index: true, follow: true},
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
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='' />
        <link href='https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Expletus+Sans&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Source+Sans+3:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap' rel='stylesheet' />
      </head>
      <body>
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={personJsonLd} />
        {children}
      </body>
    </html>
  );
}

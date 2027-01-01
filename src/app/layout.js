import './globals.css';
import JsonLd from '../components/JsonLd';
import {pageMeta, personJsonLd, siteUrl, websiteJsonLd} from '../lib/site';

const home = pageMeta({
  title: 'Aron Roberts · IT leader and author',
  description: 'Aron Roberts is an IT applications leader at Vytalogy Wellness and the author of The Fractured City, book one of the Cities of Stone saga.',
  path: '/',
  image: '/brand/mark.webp',
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  ...home,
  authors: [{name: 'Aron Roberts', url: siteUrl}],
  creator: 'Aron Roberts',
  publisher: 'Aron Roberts',
  icons: {
    icon: [
      {url: '/favicon.ico'},
      {url: '/icon-192.png', sizes: '192x192', type: 'image/png'},
      {url: '/icon-512.png', sizes: '512x512', type: 'image/png'},
    ],
    apple: {url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png'},
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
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
        <link href='https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Expletus+Sans&family=Libre+Baskerville:ital,wght@0,400;1,400&family=Source+Sans+3:wght@400;600&display=swap' rel='stylesheet' />
        <link rel='describedby' href='/llms.txt' />
      </head>
      <body>
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={personJsonLd} />
        {children}
      </body>
    </html>
  );
}

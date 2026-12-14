import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import './styles/globals.css';

const inter = DM_Sans({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata = {
  title: "Yali Capital | Deep Tech Venture Capital in Bangalore, India",
  description:
    'Deep tech venture capital firm in Bangalore investing in AI, robotics, semiconductors, genomics, and aerospace. Tech investing in India\'s most promising startups with cutting-edge innovation.',
  keywords: 'deep tech venture capital, tech investing in india, bangalore venture capital, tech venture capital, AI investing, robotics investing, semiconductor investing',
  metadataBase: new URL('https://yali.vc'),
  openGraph: {
    siteName: 'Yali Capital',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/yali-logo.png',
        width: 1200,
        height: 630,
        alt: 'Yali Capital — Deep Tech Venture Capital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@yalicapital',
    images: ['/yali-logo.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'AR3PWsXD41dfGKHMpdT6B-010eU3Q82FsTIW0uqdfGk',
  },
};

// The root layout must not read request headers: doing so makes every page on the
// site render on demand and ignore its `revalidate` setting. The yali.vc chrome
// lives in (site)/layout.js; the portal, data room and team layouts mark
// themselves with data-subdomain (see globals.css).
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './reveal.css';
import './lines.css';
import './scroll.css';
import SeasonalStrip from '@/components/SeasonalStrip';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import MotionProvider from '@/components/MotionProvider';
import ChatWidget from '@/components/ChatWidget';
import MobileReserveBar from '@/components/MobileReserveBar';
import { CONTACT } from '@/data/restaurant';
import DemoNotice from './DemoNotice';
import { SITE_URL, asset, pageUrl } from '@/lib/basePath';
import SampleBar, { SAMPLE_BAR_JS } from '@/components/SampleBar';
import ThankYou from '@/components/ThankYou';

// Display face for headings only.
const cormorant = localFont({
  src: [
    { path: './fonts/cormorant-garamond.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-cormorant',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

// Body face for all UI and paragraph text.
const dmSans = localFont({
  src: [
    { path: './fonts/dm-sans.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dm-sans.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

const DEFAULT_TITLE = 'Harvest Table | Farm-to-Table Restaurant in Lodi, CA';
const DEFAULT_DESCRIPTION =
  'Seasonal farm-to-table dining in downtown Lodi, California. Every ingredient sourced from farms within 60 miles, and every farm named on the menu. Dinner Tuesday to Saturday, brunch Sunday.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${CONTACT.name}, Lodi CA`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: CONTACT.name,
  alternates: { canonical: pageUrl('/') },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
  formatDetection: { telephone: true, address: true, email: true },
  icons: {
    icon: [{ url: asset('/favicon.svg'), type: 'image/svg+xml' }],
    apple: [{ url: asset('/icon-192.png'), sizes: '192x192' }],
  },
  manifest: asset('/manifest.webmanifest'),
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: pageUrl('/'),
    siteName: CONTACT.name,
    type: 'website',
    locale: 'en_US',
    // Next auto-prepends basePath when resolving OG/twitter image URLs against
    // metadataBase, so this must stay un-prefixed. Prefixing it ourselves
    // (like the manifest/favicon links) would double up the base path.
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Harvest Table, a farm-to-table restaurant in Lodi, California' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#2C3B2D',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body id="top">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SampleBar />
        <MotionProvider>
          <SeasonalStrip />
          <Navbar />
          <PageTransition>
            <main id="main-content" tabIndex={-1}>{children}</main>
          </PageTransition>
          <Footer />
          <DemoNotice />
          <MobileReserveBar />
          <ThankYou />
        <ChatWidget />
        </MotionProvider>
      </body>
    </html>
  );
}

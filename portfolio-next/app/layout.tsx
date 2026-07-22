import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { meta, site } from '@/data/content';
import './globals.css';

// Poppins is self-hosted by next/font and exposed to CSS as --font-poppins,
// which globals.css reads via the --font variable.
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  // TODO: set this to your real deployed URL so Open Graph images resolve absolutely.
  metadataBase: new URL('https://chhuon-phearak.example'),
  title: meta.title,
  description: meta.description,
  authors: [{ name: site.name }],
  keywords: [
    'Chhuon Phearak',
    'Electrical Engineer',
    'MEP Engineer',
    'DIALux Evo',
    'ELV',
    'Phnom Penh',
    'Cambodia',
  ],
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    images: [{ url: meta.ogImage }],
  },
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <a href="#home" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Kalam, Schibsted_Grotesk } from 'next/font/google';
import './globals.css';

const sans = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-serif' });
const hand = Kalam({ subsets: ['latin'], weight: ['300', '400'], variable: '--font-hand' });

const title = 'Matthew Sharp · Software Engineer';
const description = 'Matthew Sharp is a software engineer in Tampa, FL. He builds products and solves complex problems with AI, from the first client call to launch.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', siteName: 'Matthew Sharp' },
  twitter: { card: 'summary_large_image', title, description }
};

export const viewport: Viewport = { themeColor: '#edf5fc' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}

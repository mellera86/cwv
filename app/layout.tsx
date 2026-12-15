import type { Metadata } from 'next';
import Script from 'next/script';
import Header from '@/components/Header';
import './globals.css';

export const metadata: Metadata = { title: 'Trailhead Coffee · Vitals Lab' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Slow on purpose: render-blocking third-party font CSS, text hidden until the font loads */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700&display=block" />
        {/* Slow on purpose: a parser-blocking "analytics" tag */}
        <script src="/analytics.js" />
      </head>
      <body>
        <Header />
        {children}
        {/* Slow on purpose: a heavy third-party chat widget loaded on every page view */}
        <Script src="/widget.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

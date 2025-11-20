import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

import SmoothScroll from '@/components/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Train Tracker - Live Indian Railways Tracking',
  description: 'Track Indian Railways trains in real-time, view schedules, check delays, and get live updates. Inspired by Where is My Train app.',
  keywords: 'train tracking, Indian Railways, live train status, train schedule, IRCTC, railway tracking',
  authors: [{ name: 'Train Tracker' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1e40af',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />

        {/* App Icons */}
        <link rel="icon" href="/icon-192x192.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Theme Colors */}
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Train Tracker" />
      </head>
      <body suppressHydrationWarning>
        <SmoothScroll />
        <nav className="glass" style={{
          position: 'sticky',
          top: 0,
          zIndex: 'var(--z-sticky)',
          padding: 'var(--spacing-md) 0',
          marginBottom: 'var(--spacing-xl)',
        }}>
          <div className="container" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-md)',
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'var(--gradient-primary)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--font-size-xl)',
              }}>
                🚂
              </div>
              <h1 style={{
                fontSize: 'var(--font-size-xl)',
                fontWeight: 'var(--font-weight-bold)',
                margin: 0,
              }}>
                <span className="gradient-text">Train Tracker</span>
              </h1>
            </div>
          </div>
        </nav>

        <main>
          {children}
        </main>

        <footer style={{
          marginTop: 'var(--spacing-2xl)',
          padding: 'var(--spacing-xl) 0',
          borderTop: '1px solid var(--color-border)',
          textAlign: 'center',
          color: 'var(--color-text-muted)',
        }}>
          <div className="container">
            <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
              Train Tracker - Inspired by Where is My Train
            </p>
            <p style={{ margin: '0.5rem 0 0', fontSize: 'var(--font-size-xs)' }}>
              Data sourced from Indian Railways via RapidAPI
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

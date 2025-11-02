import './globals.css';
import type { Metadata } from 'next';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Nicole — Actor • Musical Theatre • Dance',
  description: 'Nicole is a New York–based actor and dancer—charismatic, reliable, and ready to work. Professional portfolio for agents, casting directors, and producers.',
  keywords: ['actor', 'actress', 'musical theatre', 'dance', 'New York', 'theatre', 'performance'],
  authors: [{ name: 'Nicole' }],
  openGraph: {
    title: 'Nicole — Actor • Musical Theatre • Dance',
    description: 'Professional actor portfolio - charismatic, reliable, and ready to work.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Nicole Portfolio',
    images: [
      {
        url: '/social-image.png',
        width: 1200,
        height: 630,
        alt: 'Nicole - Professional Actor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nicole — Actor • Musical Theatre • Dance',
    description: 'Professional actor portfolio - charismatic, reliable, and ready to work.',
    images: ['/social-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#CF5729" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
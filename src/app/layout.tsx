import type { Metadata } from 'next';
import Image from 'next/image';
import './globals.css';
import { env } from '@/config/env';
import Preloader from '@/components/Preloader';
import ScrollAnimator from '@/components/ScrollAnimator';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(env.schoolWebsiteUrl),
  title: 'Flower Valley – International School',
  description:
    'Flower Valley International School – Where Education Meets Inspiration. Holistic education, 4Cs pedagogy, and world-class infrastructure in Surat.',
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Flower Valley – International School',
    description:
      'Flower Valley International School – Where Education Meets Inspiration. Holistic education, 4Cs pedagogy, and world-class infrastructure in Surat.',
    type: 'website',
    siteName: 'Flower Valley International School',
    images: [{ url: '/images/img_1_Hero_Campus.jpg' }],
  },
  icons: {
    icon: '/images/logo-round.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/img_0_Preloader.png"
        />
        <link rel="preconnect" href={env.googleFontsOrigin} />
        <link
          rel="preconnect"
          href={env.googleFontsStaticUrl}
          crossOrigin="anonymous"
        />
        <link
          href={env.googleFontsUrl}
          rel="stylesheet"
        />
      </head>
      <body>
        <Preloader />
        <ScrollAnimator />
        <Navbar />
        {children}
        <Footer />

        {/* Floating WhatsApp Action Button */}
        <a
          href={env.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on WhatsApp"
          className="whatsapp-floating-btn"
        >
          <span className="whatsapp-floating-icon" aria-hidden="true">
            <Image
              src="/images/whatsapp_logo.svg"
              alt="WhatsApp Logo"
              width={26}
              height={26}
              style={{ width: '26px', height: '26px' }}
            />
          </span>
          <span className="whatsapp-floating-label">
            Need Help? <strong>Chat with us</strong>
          </span>
        </a>
      </body>
    </html>
  );
}

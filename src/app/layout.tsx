import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  DM_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import Script from 'next/script';
import { SITE_CONFIG } from '@/config/site';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Preloader } from '@/components/layout/Preloader';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EditorialMotionBar } from '@/components/motion/EditorialMotionBar';
import { CmsLiveSync } from '@/components/realtime/CmsLiveSync';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.seo.homeTitle,
    template: '%s',
  },
  description: SITE_CONFIG.seo.homeDescription,
  applicationName: SITE_CONFIG.brandName,
  authors: [{ name: SITE_CONFIG.fullName, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.fullName,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title: SITE_CONFIG.seo.homeOgTitle,
    description: SITE_CONFIG.seo.homeOgDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.seo.homeOgTitle,
    description: SITE_CONFIG.seo.homeOgDescription,
  },
};

export const viewport: Viewport = {
  themeColor: '#1E1A16',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;

  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${dmMono.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#1E1A16] text-white antialiased selection:bg-[#9C7A54]/35 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-[#DFC8A8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#1E1A16]"
        >
          Skip to main content
        </a>

        <Preloader />
        <EditorialMotionBar />
        <CmsLiveSync />
        <CustomCursor />
        <Navbar />

        <main id="main-content" className="flex-1 pt-16 sm:pt-20">
          {children}
        </main>

        <Footer />

        {umamiId && umamiSrc && (
          <Script
            src={umamiSrc}
            data-website-id={umamiId}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}

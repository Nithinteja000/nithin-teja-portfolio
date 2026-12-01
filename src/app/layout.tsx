import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import { SITE_CONFIG } from '@/config/site';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Preloader } from '@/components/layout/Preloader';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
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
  themeColor: '#0A0A0D',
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#0A0A0D] text-[#E8E8EB] antialiased selection:bg-[#754CFF]/35">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-[#00D9FF] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0A0A0D]"
        >
          Skip to main content
        </a>

        <Preloader />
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

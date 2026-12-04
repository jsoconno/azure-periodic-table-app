/* src/app/layout.tsx */

import { ThemeProvider } from '@/components/theme-provider';
import './globals.css';
import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { siteConfig } from '@/config';
import TableWrapper from '@/components/table-wrapper';

declare global {
  interface Window {
    // @ts-ignore
    gtag: any;
  }
}

const sans = DM_Sans({ subsets: ['latin'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-code' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" style={{ width: '100%' }}>
      <body className={`${sans.className} ${mono.variable}`} style={{ width: '100%' }}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TableWrapper>
            <>{children}</>
          </TableWrapper>
        </ThemeProvider>
        <Analytics />
        {process.env.GA_TRACKING_ID && /^G-[A-Z0-9]+$/.test(process.env.GA_TRACKING_ID) && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.GA_TRACKING_ID}`} />
            <Script id="google-analytics">{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${process.env.GA_TRACKING_ID}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}

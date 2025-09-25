import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'QuickGig - Real-Time Micro-Job Notifications',
  description: 'Your hyperlocal micro-job notification board for Base Wallet MiniApps',
  keywords: ['gig economy', 'micro jobs', 'base wallet', 'farcaster', 'crypto'],
  openGraph: {
    title: 'QuickGig',
    description: 'Real-time micro-job notifications for your area',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}

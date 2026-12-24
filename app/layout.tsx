import './globals.css';
import type { Metadata } from 'next';
import { DM_Sans, Newsreader } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';

// const dmSans = DM_Sans({
//   subsets: ['latin'],
//   variable: '--font-dm-sans',
//   display: 'swap',
// });

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "600"], // loads 400 & 600
});

const newSpirit = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Estate Planning Platform India | Secure Your Family's Future",
  description: 'Expert estate planning platform in India. Create wills, trusts & succession plans online. Speak to specialists who understand Indian families. ',
  keywords: ['estate planning', 'will', 'trust', 'AI assistant', 'India', 'legal planning'],
  openGraph: {
    title: `'Estate Planning Platform India | Secure Your Family's Future`,
    description: 'Expert estate planning platform in India. Create wills, trusts & succession plans online. Speak to specialists who understand Indian families',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
    // optional png/ico fallbacks:
    // shortcut: '/favicon.ico'
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${newsreader.variable}`}>
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}

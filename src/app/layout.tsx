import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Providers from './providers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'FocusOS - ADHD 자가진단 및 관리 서비스',
    template: '%s | FocusOS',
  },
  description:
    'ADHD 자가진단부터 정보 습득, 커뮤니티 소통까지. 집중력 향상을 위한 첫 걸음을 시작하세요.',
  keywords: [
    'ADHD',
    '자가진단',
    '주의력결핍',
    '과잉행동장애',
    'ADHD 검사',
    '집중력',
    '행동치료',
    '커뮤니티',
  ],
  authors: [{ name: 'FocusOS Team' }],
  creator: 'FocusOS',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://focusos.com',
    title: 'FocusOS - ADHD 자가진단 및 관리 서비스',
    description:
      'ADHD 자가진단부터 정보 습득, 커뮤니티 소통까지. 집중력 향상을 위한 첫 걸음을 시작하세요.',
    siteName: 'FocusOS',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

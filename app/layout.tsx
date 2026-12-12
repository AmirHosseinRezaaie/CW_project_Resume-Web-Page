import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SiteShell } from '@/components/site-shell';

const dana = localFont({ src: [
  { path: './fonts/dana-light.ttf', weight: '300' },
  { path: './fonts/dana-medium.ttf', weight: '400' },
  { path: './fonts/dana-demibold.ttf', weight: '500' },
  { path: './fonts/dana-bold.ttf', weight: '700' },
  { path: './fonts/dana-extrabold.ttf', weight: '800' },
  { path: './fonts/dana-black.ttf', weight: '900' },
], variable: '--font-dana', display: 'swap' });
const morabba = localFont({ src: './fonts/morabba-bold.ttf', variable: '--font-morabba', display: 'swap' });

export const metadata: Metadata = {
  title: 'Amir Hossein Rezaaie — Software Engineer',
  description: 'رزومه و نمونه‌کارهای امیرحسین رضایی؛ دانشجوی مهندسی کامپیوتر دانشگاه علم و صنعت ایران، توسعه‌دهنده نرم‌افزار با تمرکز بر بک‌اند، مهندسی داده، هوش مصنوعی و اتوماسیون.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body className={`${dana.variable} ${morabba.variable}`}><SiteShell>{children}</SiteShell></body></html>;
}

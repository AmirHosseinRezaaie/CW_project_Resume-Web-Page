import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SiteShell } from '@/components/site-shell';

const dana = localFont({ src: [{ path: './fonts/dana-medium.ttf', weight: '400' }, { path: './fonts/dana-bold.ttf', weight: '700' }], variable: '--font-dana', display: 'swap' });
const morabba = localFont({ src: './fonts/morabba-bold.ttf', variable: '--font-morabba', display: 'swap' });

export const metadata: Metadata = {
  title: 'Amir Hossein Rezaaie — Software Engineer',
  description: 'Personal portfolio of Amir Hossein Rezaaie. Software engineering, web development, AI and data.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body className={`${dana.variable} ${morabba.variable}`}><SiteShell>{children}</SiteShell></body></html>;
}

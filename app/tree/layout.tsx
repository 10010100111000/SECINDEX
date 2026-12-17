import type { ReactNode } from 'react';
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export default function TreeLayout({ children }: { children: ReactNode }) {
  return <div className={`${inter.variable} ${jetbrainsMono.variable}`}>{children}</div>;
}

import './globals.css';
import type { Metadata } from 'next';
import { Inter, Oswald } from 'next/font/google';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
});

const oswald = Oswald({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-oswald',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'BRUTAL CUT | Премиум барбершоп',
  description: 'Мы не просто стрижём — мы создаём образ. Премиум барбершоп с опытными мастерами.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.variable} ${oswald.variable} font-body`}>
        {children}
      </body>
    </html>
  );
}

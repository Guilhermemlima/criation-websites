import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Koda Site Builder',
    template: '%s | Koda Site Builder',
  },
  description:
    'Fábrica de sites: escolha um template, insira os dados do cliente e gere uma demonstração personalizada.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#16161a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

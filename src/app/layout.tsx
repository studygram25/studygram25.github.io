import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Studygram - Bimbingan Belajar Online Terpercaya (Privat & Grup)',
  description:
    'Layanan bimbingan belajar online privat individu dan grup untuk SD, SMP, SMA, dan UTBK dengan Kurikulum Nasional & Internasional (Cambridge / IB).',
  keywords: [
    'bimbel online',
    'privat online',
    'les privat sma',
    'tutor cambridge',
    'les utbk',
    'bimbel internasional',
    'Studygram',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

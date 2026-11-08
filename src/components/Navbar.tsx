import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/siteData';

interface NavbarProps {
  currentPath?: string;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const waUrl = `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(SITE_CONFIG.defaultWAMessage)}`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-400 text-slate-900">
              Pendaftaran Baru
            </span>
            <span className="font-medium">
              Kelas Semester Baru & Persiapan UTBK / Cambridge 2026 Telah Dibuka!
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="hidden md:inline text-blue-200">
              🕒 {SITE_CONFIG.operationalHours}
            </span>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-white underline font-semibold transition"
            >
              Konsultasi WhatsApp Langsung
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition">
              <span className="font-black text-2xl tracking-tighter">S</span>
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-blue-600 transition">
                Study<span className="text-blue-600">gram</span>
              </span>
              <span className="block text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                Bimbel Online Terpercaya
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Beranda
            </Link>
            <Link
              href="/tentang-kami"
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Tentang Kami
            </Link>
            <Link
              href="/biaya"
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Paket & Biaya
            </Link>
            <Link
              href="/testimoni"
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Testimoni
            </Link>
            <Link
              href="/kontak"
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Kontak & FAQ
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition"
            >
              Tanya Harga
            </a>
            <a
              href={SITE_CONFIG.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/30 hover:shadow-lg transition transform hover:-translate-y-0.5"
            >
              Daftar Sekarang
            </a>
          </div>
        </div>

        {/* Mobile Submenu Navigation */}
        <div className="lg:hidden border-t border-slate-100 py-2.5 flex items-center justify-between overflow-x-auto gap-2 no-scrollbar text-xs font-semibold text-slate-600">
          <Link href="/" className="px-2.5 py-1 rounded-md hover:bg-slate-100 whitespace-nowrap">
            Beranda
          </Link>
          <Link href="/tentang-kami" className="px-2.5 py-1 rounded-md hover:bg-slate-100 whitespace-nowrap">
            Tentang
          </Link>
          <Link href="/biaya" className="px-2.5 py-1 rounded-md hover:bg-slate-100 whitespace-nowrap text-blue-600 font-bold">
            Paket & Biaya
          </Link>
          <Link href="/testimoni" className="px-2.5 py-1 rounded-md hover:bg-slate-100 whitespace-nowrap">
            Testimoni
          </Link>
          <Link href="/kontak" className="px-2.5 py-1 rounded-md hover:bg-slate-100 whitespace-nowrap">
            Kontak
          </Link>
        </div>
      </div>
    </header>
  );
};


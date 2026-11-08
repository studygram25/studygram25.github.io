import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/siteData';
import { Mail, MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const waUrl = `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(SITE_CONFIG.defaultWAMessage)}`;

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 py-12 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Siap Raih Nilai Maksimal & Tembus Kampus Impian?
            </h3>
            <p className="text-blue-100 text-sm sm:text-base max-w-2xl">
              Konsultasikan kebutuhan belajar putra-putri Anda. Dapatkan rekomendasi paket belajar personal dan tutor terbaik dari Studygram.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/20 transition transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Tanya Harga via WhatsApp
            </a>
            <a
              href={SITE_CONFIG.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition"
            >
              Daftar Google Form
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-md">
                S
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Study<span className="text-blue-400">gram</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pr-6">
              {SITE_CONFIG.description}
            </p>
            <div className="pt-2 flex flex-col gap-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{SITE_CONFIG.operationalHours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-blue-400 transition">
                  Tentang Kami (About Me)
                </Link>
              </li>
              <li>
                <Link href="/biaya" className="hover:text-blue-400 transition">
                  Paket & Pricelist Biaya
                </Link>
              </li>
              <li>
                <Link href="/testimoni" className="hover:text-blue-400 transition">
                  Testimoni & Kisah Sukses
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-blue-400 transition">
                  Kontak & Form Pendaftaran
                </Link>
              </li>
            </ul>
          </div>

          {/* Program Jenjang */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Jenjang & Program
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/biaya?level=SD" className="hover:text-blue-400 transition">
                  SD (Kurikulum Nasional & Cambridge)
                </Link>
              </li>
              <li>
                <Link href="/biaya?level=SMP" className="hover:text-blue-400 transition">
                  SMP (Persiapan Ujian & Checkpoint)
                </Link>
              </li>
              <li>
                <Link href="/biaya?level=SMA" className="hover:text-blue-400 transition">
                  SMA (IPA, IPS, & IGCSE / A-Level)
                </Link>
              </li>
              <li>
                <Link href="/biaya?level=UTBK" className="hover:text-blue-400 transition">
                  Intensif UTBK / SNBT & SIMAK UI
                </Link>
              </li>
              <li>
                <Link href="/biaya" className="hover:text-blue-400 transition">
                  International University Prep (SAT / IUP)
                </Link>
              </li>
            </ul>
          </div>

          {/* Format Belajar */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Format Kelas
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                <span className="font-bold text-white block mb-1">Privat Individu</span>
                <span>1 Siswa 1 Tutor. Belajar fokus, kecepatan adaptif, dan jadwal fleksibel.</span>
              </div>
              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                <span className="font-bold text-white block mb-1">Privat Grup</span>
                <span>Kelompok mini 3-5 siswa se-level. Interaktif, seru, dan biaya hemat.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} {SITE_CONFIG.brandName}. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6">
            <span>Privat Individu & Grup</span>
            <span>Kurikulum Nasional & Internasional</span>
            <span>Online Interactive Learning</span>
          </div>
        </div>
      </div>
    </footer>
  );
};


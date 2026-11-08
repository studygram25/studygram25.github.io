import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG, PRICING_DATA, TESTIMONIALS_DATA } from '@/data/siteData';
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  Star,
  MessageCircle,
  GraduationCap,
  CalendarCheck,
  User,
} from 'lucide-react';

export default function HomePage() {
  const waUrl = `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(SITE_CONFIG.defaultWAMessage)}`;

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-indigo-50/40 to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-700 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Bimbingan Belajar Daring Terarah & Terpercaya</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
                Wujudkan Prestasi Belajar Bersama{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800">
                  Studygram
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Bimbel online adaptif dengan pilihan kelas <strong>Privat Individu</strong> dan <strong>Privat Grup</strong>. Menjangkau jenjang SD, SMP, SMA, hingga persiapan UTBK/SNBT, baik <strong>Kurikulum Nasional</strong> maupun <strong>Kurikulum Internasional</strong> (Cambridge & IB).
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start pt-2">
                <a
                  href={SITE_CONFIG.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-600/30 hover:shadow-2xl transition transform hover:-translate-y-0.5"
                >
                  Daftar Lewat Google Form
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm hover:shadow transition"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                  Konsultasi Harga via WA
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Tutor Lulusan PTN Favorit & LN
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Jadwal Super Fleksibel
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Garansi Cocok Tutor
                </span>
              </div>
            </div>

            {/* Right Column: Visual Card Highlight */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Pilihan Program Unggulan
                    </span>
                    <h2 className="text-xl font-bold text-slate-900">
                      Fleksibel & Disesuaikan
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-700">
                    Online 100%
                  </span>
                </div>

                {/* Grid 2 types */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/60 text-left">
                    <span className="text-xs font-bold text-blue-700 uppercase">Tipe 1</span>
                    <h3 className="font-extrabold text-slate-900 text-sm mt-0.5">Privat Individu</h3>
                    <p className="text-xs text-slate-600 mt-1">1 Tutor 1 Siswa, materi & tempo belajar 100% personal.</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/60 text-left">
                    <span className="text-xs font-bold text-amber-700 uppercase">Tipe 2</span>
                    <h3 className="font-extrabold text-slate-900 text-sm mt-0.5">Privat Grup</h3>
                    <p className="text-xs text-slate-600 mt-1">Kelompok 3-5 siswa se-level. Seru, kolaboratif & hemat.</p>
                  </div>
                </div>

                {/* Coverage list */}
                <div className="space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                    <span className="font-semibold text-slate-700">Jenjang:</span>
                    <span className="font-bold text-slate-900">SD • SMP • SMA • UTBK / SNBT</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                    <span className="font-semibold text-slate-700">Kurikulum:</span>
                    <span className="font-bold text-slate-900">Nasional (Merdeka) & Internasional (Cambridge/IB)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                    <span className="font-semibold text-slate-700">Media Belajar:</span>
                    <span className="font-bold text-slate-900">Zoom / GMeet + Whiteboard + Video HD</span>
                  </div>
                </div>

                <Link
                  href="/biaya"
                  className="block text-center w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition shadow-md"
                >
                  Lihat Struktur Pricelist Lengkap →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-blue-900 text-white rounded-2xl p-8 shadow-xl">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-black text-amber-400 block tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-blue-200 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Why Studygram / Value Proposition */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100/70 px-3 py-1 rounded-full">
            Keunggulan Studygram
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Mengapa Ratusan Siswa Memilih Belajar di Sini?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Kami memadukan kualitas tutor terbaik, kurikulum berstandar tinggi, dan sistem pembelajaran digital yang menyenangkan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Tutor Terverifikasi & Kompeten
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pengajar kami disaring ketat dari alumni dan mahasiswa berprestasi universitas ternama (ITB, UI, UGM, dan kampus internasional) dengan keahlian mengajar yang interaktif.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Dukungan Kurikulum Lengkap
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mendukung Kurikulum Nasional (Merdeka/K-13) serta Kurikulum Internasional (Cambridge Primary, Checkpoint, IGCSE, A-Level, dan IB Diploma) dalam bahasa Inggris/Bilingual.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Jadwal & Pendekatan Fleksibel
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Waktu belajar bisa disesuaikan dengan agenda sekolah. Setiap sesi direkam (video rekaman kelas) agar siswa dapat mereview kapan pun dibutuhkan sebelum ujian.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Pricelist Preview */}
      <section className="bg-slate-100/70 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Pricelist Terstruktur
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Paket Belajar Sesuai Kebutuhan Anda
              </h2>
              <p className="text-slate-600 text-sm">
                Tersedia paket Privat Individu maupun Privat Grup untuk semua jenjang.
              </p>
            </div>
            <Link
              href="/biaya"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 bg-white px-5 py-2.5 rounded-lg border border-slate-200 shadow-sm hover:shadow transition"
            >
              Lihat Seluruh Daftar Paket & Biaya
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_DATA.filter((p) => p.recommended).slice(0, 3).map((plan) => (
              <div
                key={plan.id}
                className="bg-white rounded-2xl border-2 border-blue-600/30 shadow-md p-6 flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-bl-lg">
                  {plan.level} • {plan.curriculum}
                </div>

                <div className="space-y-3 pt-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {plan.type === 'individu' ? 'Privat Individu (1-on-1)' : 'Privat Grup (3-5 Siswa)'}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {plan.description}
                  </p>
                  <div className="pt-2 text-xs font-semibold text-blue-700 bg-blue-50 p-2.5 rounded-lg flex justify-between">
                    <span>{plan.sessionsPerMonth}</span>
                    <span>{plan.duration}</span>
                  </div>
                  <ul className="pt-2 space-y-2 text-xs text-slate-600">
                    {plan.highlights.slice(0, 4).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs text-center transition shadow-sm"
                >
                  Tanya Harga via WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Kisah Sukses
            </span>
            <h2 className="text-3xl font-black">Apa Kata Siswa & Orang Tua?</h2>
            <p className="text-slate-400 text-sm">
              Pengalaman nyata mereka yang telah merasakan peningkatan belajar di Studygram.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                    &quot;{item.quote}&quot;
                  </p>
                </div>
                <div className="border-t border-slate-700/80 pt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 border border-blue-400 flex items-center justify-center text-blue-300">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.studentName}</h4>
                    <p className="text-xs text-blue-400 font-medium">{item.schoolOrPTN}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/testimoni"
              className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-amber-300 transition"
            >
              Baca Seluruh Testimoni & Prestasi Alumni →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

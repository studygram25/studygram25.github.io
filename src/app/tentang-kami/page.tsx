import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/siteData';
import { Target, Compass, Sparkles, HeartHandshake, CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tentang Kami - Studygram Bimbel Online',
  description:
    'Profil, visi misi, dan metode pembelajaran bimbingan belajar online Studygram untuk Kurikulum Nasional dan Internasional.',
};

export default function AboutPage() {
  const waUrl = `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(SITE_CONFIG.defaultWAMessage)}`;

  return (
    <div className="space-y-16 py-12">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white rounded-3xl p-8 sm:p-14 shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-amber-400 text-slate-900">
              Tentang Studygram
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Membangun Kepercayaan Diri & Prestasi Akademik Tanpa Batas
            </h1>
            <p className="text-blue-200 text-base sm:text-lg leading-relaxed">
              Studygram lahir dari kepedulian mendalam terhadap kebutuhan siswa yang sering kali kesulitan mengikuti tempo kelas sekolah reguler, maupun siswa sekolah internasional yang memerlukan tutor bilingual berstandar Cambridge/IB.
            </p>
          </div>
        </div>
      </section>

      {/* Profil Singkat & Filosofi Belajar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Filosofi Kami
              </span>
              <h2 className="text-3xl font-black text-slate-900">
                Setiap Siswa Memiliki Cara & Kecepatan Belajar yang Unik
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Kami percaya bahwa tidak ada anak yang &quot;kurang pintar&quot;. Yang sering terjadi adalah metode pengajaran yang kurang tepat atau tempo belajar di kelas yang terlalu cepat sehingga konsep dasarnya terlewatkan.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Melalui sistem bimbingan belajar daring <strong>Studygram</strong>, kami menghadirkan tutor-tutor terbaik yang tidak sekadar mengajar, melainkan menjadi mitra belajar (*learning mentor*) yang sabar, membimbing dari pemahaman paling mendasar (*first-principles thinking*) hingga mampu memecahkan soal kompleks seperti UTBK dan ujian internasional.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Personalisasi 100%</h4>
                  <p className="text-xs text-slate-600">Materi dan ritme belajar disesuaikan dengan kebutuhan nyata siswa.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Tutor Terseleksi & Berpengalaman</h4>
                  <p className="text-xs text-slate-600">Disaring dari universitas terbaik dengan rekam jejak akademik teruji.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Dua Opsi Format: Privat Individu & Privat Grup</h4>
                  <p className="text-xs text-slate-600">Fleksibilitas memilih sesuai gaya belajar dan anggaran orang tua.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Visi</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Menjadi lembaga bimbingan belajar online nomor satu di Indonesia yang mendemokratisasi akses pendidikan berstandar tinggi bagi seluruh jenjang sekolah.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Misi</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Membantu siswa menumbuhkan nalar kritis, meraih nilai rapor optimal, dan sukses menembus PTN impian serta universitas mancanegara.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Metode Aktif</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pendekatan interaktif dua arah dengan whiteboard digital, kuis real-time, dan bedah soal mandiri terarah.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Komitmen</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Transparansi perkembangan belajar siswa kepada orang tua secara berkala setiap bulan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Ingin Tahu Lebih Lanjut Seputar Program Studygram?</h3>
            <p className="text-blue-100 text-sm">Konsultan kami siap menjawab pertanyaan mengenai pilihan kurikulum dan tutor pengajar.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Konsultasi WhatsApp
            </a>
            <Link
              href="/biaya"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-blue-700 hover:bg-blue-800 transition"
            >
              Cek Pricelist Paket
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


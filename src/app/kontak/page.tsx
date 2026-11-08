'use client';

import React, { useState } from 'react';
import { SITE_CONFIG, FAQS_DATA } from '@/data/siteData';
import {
  MessageCircle,
  FileText,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  Send,
  Sparkles,
} from 'lucide-react';

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waUrl = `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(SITE_CONFIG.defaultWAMessage)}`;

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="space-y-16 py-12">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-amber-400 text-slate-900">
            Hubungi Kami & Pendaftaran
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Mulai Belajar Bersama Studygram Hari Ini
          </h1>
          <p className="text-blue-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Daftarkan diri melalui Google Form resmi atau hubungi kami langsung melalui WhatsApp untuk konsultasi pemilihan paket belajar dan tanya harga.
          </p>
        </div>
      </section>

      {/* Main Registration & Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Google Form Priority Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-blue-600/30 shadow-xl p-8 sm:p-10 flex flex-col justify-between space-y-8 relative overflow-hidden">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                Registrasi Siswa Baru Resmi
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  Formulir Pendaftaran Siswa Baru (Google Form)
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Silakan mengisi formulir registrasi online untuk mendata profil siswa, jenjang kelas, target kurikulum (Nasional/Internasional), preferensi hari belajar, dan mata pelajaran yang diinginkan.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3 text-xs text-slate-700">
                <h3 className="font-bold text-slate-900 text-sm">Alur Singkat Pendaftaran:</h3>
                <ol className="list-decimal list-inside space-y-2 text-slate-600">
                  <li>Klik tombol di bawah untuk membuka Google Form resmi Studygram.</li>
                  <li>Lengkapi data siswa, kontak orang tua, dan pilihan program.</li>
                  <li>Tim konsultan akademik Studygram akan menghubungi Anda via WhatsApp dalam waktu 1x24 jam untuk konfirmasi jadwal dan pencocokan tutor terbaik.</li>
                </ol>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <a
                href={SITE_CONFIG.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-base transition shadow-lg shadow-blue-600/30 transform hover:-translate-y-0.5"
              >
                <FileText className="w-5 h-5" />
                Buka & Isi Google Form Pendaftaran
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-center text-slate-400">
                Data Anda aman dan hanya digunakan untuk keperluan akademik bimbingan belajar Studygram.
              </p>
            </div>
          </div>

          {/* Right: Direct WhatsApp & Channel Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* WhatsApp Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-8 shadow-xl space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black">Konsultasi & Tanya Harga</h3>
                <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
                  Ingin bertanya detail biaya untuk jenjang tertentu atau butuh penyesuaian jadwal? Chat langsung dengan admin kami via WhatsApp.
                </p>
              </div>

              <div className="bg-white/10 p-4 rounded-xl text-xs space-y-1 border border-white/20">
                <span className="font-semibold block text-emerald-200">Template Pesan Otomatis:</span>
                <p className="italic text-white">
                  &quot;{SITE_CONFIG.defaultWAMessage}&quot;
                </p>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-sm transition shadow-md"
              >
                <Send className="w-4 h-4 text-emerald-600" />
                Chat WhatsApp Admin Sekarang
              </a>
            </div>

            {/* Support Info */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-sm text-xs text-slate-600">
              <h4 className="font-bold text-slate-900 text-sm">Informasi Layanan</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800 block">Jam Operasional Konsultasi</span>
                    <span>{SITE_CONFIG.operationalHours}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800 block">Email Resmi</span>
                    <span>{SITE_CONFIG.email}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800 block">Cakupan Wilayah</span>
                    <span>{SITE_CONFIG.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Pertanyaan Umum (FAQ)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Hal yang Sering Ditanyakan
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Temukan jawaban cepat seputar sistem belajar, fleksibilitas, dan kurikulum di Studygram.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-800 hover:text-blue-600 transition"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-black shrink-0">
                      {idx + 1}
                    </span>
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-blue-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pl-14">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}


'use client';

import React, { useState } from 'react';
import { SITE_CONFIG, TESTIMONIALS_DATA } from '@/data/siteData';
import { Star, Trophy, MessageCircle, ArrowRight, User } from 'lucide-react';

export default function TestimonialsPage() {
  const [filterLevel, setFilterLevel] = useState<string>('ALL');

  const waUrl = `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(SITE_CONFIG.defaultWAMessage)}`;

  const filteredTestimonials = TESTIMONIALS_DATA.filter((item) => {
    if (filterLevel === 'ALL') return true;
    return item.level === filterLevel;
  });

  return (
    <div className="space-y-16 py-12">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-amber-400 text-slate-900">
            Kisah Sukses & Testimoni
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Bukti Nyata Keberhasilan Siswa Studygram
          </h1>
          <p className="text-blue-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Dengarkan langsung cerita para siswa dan orang tua yang telah mempercayakan perjalanan akademik mereka bersama Studygram.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['ALL', 'SD', 'SMP', 'SMA', 'UTBK'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterLevel(lvl)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                filterLevel === lvl
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lvl === 'ALL' ? 'Semua Kisah Sukses' : `Jenjang ${lvl}`}
            </button>
          ))}
        </div>
      </section>

      {/* Testimonials Masonry / Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Rating & Level Badges */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-blue-50 text-blue-700">
                    {item.level} • {item.curriculum}
                  </span>
                </div>

                {/* Achievement Highlight */}
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                  <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{item.achievement}</span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              {/* Student / Parent Profile */}
              <div className="border-t border-slate-100 pt-4 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-blue-50 border-2 border-blue-500 shadow-sm flex items-center justify-center text-blue-600 shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.studentName}</h4>
                  <p className="text-xs text-blue-600 font-semibold">{item.schoolOrPTN}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.program}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Jadilah Bagian dari Kisah Sukses Selanjutnya!
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Daftarkan diri Anda hari ini melalui Google Form resmi atau hubungi admin WhatsApp kami untuk berkonsultasi mengenai pilihan paket dan estimasi biaya.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={SITE_CONFIG.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
            >
              Isi Google Form Pendaftaran
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Tanya Harga via WA
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}


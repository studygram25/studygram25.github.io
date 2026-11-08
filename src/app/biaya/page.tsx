'use client';

import React, { useState } from 'react';
import { SITE_CONFIG, PRICING_DATA } from '@/data/siteData';
import {
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Filter,
  Users,
  User,
  HelpCircle,
} from 'lucide-react';

export default function PricingPage() {
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | 'SD' | 'SMP' | 'SMA' | 'UTBK'>('ALL');
  const [selectedCurriculum, setSelectedCurriculum] = useState<'ALL' | 'Nasional' | 'Internasional'>('ALL');
  const [selectedType, setSelectedType] = useState<'ALL' | 'individu' | 'grup'>('ALL');

  const waUrl = `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(SITE_CONFIG.defaultWAMessage)}`;

  const filteredPlans = PRICING_DATA.filter((plan) => {
    if (selectedLevel !== 'ALL' && plan.level !== selectedLevel) return false;
    if (selectedCurriculum !== 'ALL' && plan.curriculum !== selectedCurriculum) return false;
    if (selectedType !== 'ALL' && plan.type !== selectedType) return false;
    return true;
  });

  return (
    <div className="space-y-12 py-12">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-amber-400 text-slate-900">
            Daftar Paket & Biaya Belajar
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Pricelist Fleksibel Sesuai Jenjang & Kurikulum
          </h1>
          <p className="text-blue-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Biaya paket belajar di Studygram menyesuaikan dengan jenjang pendidikan (SD, SMP, SMA, UTBK), tipe kurikulum (Nasional / Internasional), dan format kelas (Privat Individu / Privat Grup).
          </p>

          {/* Quick Notice CTA */}
          <div className="pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-sm transition shadow-lg shadow-amber-400/20 transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              Tanya Harga via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Filter className="w-4 h-4 text-blue-600" />
            <span>Filter Kategori Paket Belajar</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Filter Jenjang */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Pilih Jenjang
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'SD', 'SMP', 'SMA', 'UTBK'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSelectedLevel(lvl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedLevel === lvl
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lvl === 'ALL' ? 'Semua Jenjang' : lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Kurikulum */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Pilih Kurikulum
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'Nasional', 'Internasional'] as const).map((cur) => (
                  <button
                    key={cur}
                    onClick={() => setSelectedCurriculum(cur)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedCurriculum === cur
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cur === 'ALL' ? 'Semua Kurikulum' : cur}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Format Kelas */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                3. Format Kelas
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'individu', 'grup'] as const).map((typ) => (
                  <button
                    key={typ}
                    onClick={() => setSelectedType(typ)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedType === typ
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {typ === 'ALL' ? 'Semua Format' : typ === 'individu' ? 'Privat Individu' : 'Privat Grup'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
            <span>Menampilkan {filteredPlans.length} paket belajar</span>
            <span className="text-blue-600 font-bold">*Harga disesuaikan dengan paket yang dipilih</span>
          </div>

          {filteredPlans.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
              <HelpCircle className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-700">Tidak ada paket yang sesuai filter</h3>
              <p className="text-xs text-slate-500">Silakan ubah pilihan filter di atas untuk melihat paket lainnya.</p>
              <button
                onClick={() => {
                  setSelectedLevel('ALL');
                  setSelectedCurriculum('ALL');
                  setSelectedType('ALL');
                }}
                className="px-4 py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`bg-white rounded-2xl border ${
                    plan.recommended ? 'border-2 border-blue-600 shadow-lg' : 'border-slate-200 shadow-sm'
                  } p-6 flex flex-col justify-between space-y-6 relative overflow-hidden`}
                >
                  {plan.recommended && (
                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-bl-lg">
                      Paling Populer
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Header tags */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-md ${
                          plan.type === 'individu'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {plan.type === 'individu' ? <User className="w-3 h-3" /> : <Users className="w-3 h-3" />}
                        {plan.type === 'individu' ? 'Privat Individu (1-on-1)' : 'Privat Grup (3-5 Siswa)'}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                        {plan.level}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                        {plan.curriculum}
                      </span>
                    </div>

                    {/* Plan Title & Desc */}
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                        {plan.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    {/* Schedule specs */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase font-bold">Frekuensi</span>
                        <span className="text-slate-800">{plan.sessionsPerMonth}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase font-bold">Durasi</span>
                        <span className="text-slate-800">{plan.duration}</span>
                      </div>
                    </div>

                    {/* Facility highlights */}
                    <div className="space-y-2 pt-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        Fasilitas & Keunggulan
                      </span>
                      <ul className="space-y-2 text-xs text-slate-600">
                        {plan.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition shadow-md shadow-blue-600/20"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Tanya Harga Paket Ini via WhatsApp
                    </a>
                    <a
                      href={SITE_CONFIG.googleFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
                    >
                      Daftar Sekarang (Google Form)
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pricing Clarification Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-lg font-bold text-slate-900">
              Mengapa Harga Menyesuaikan Jenjang & Kurikulum?
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 max-w-3xl leading-relaxed">
              Tingkat kompleksitas materi, spesifikasi modul, serta kualifikasi tutor (misalnya tutor bilingual dengan sertifikasi kurikulum Cambridge A-Level atau IB Diploma) berbeda untuk setiap jenjang. Hubungi admin kami untuk mendapatkan rincian penawaran biaya resmi dan opsi promo berkala.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3.5 rounded-xl font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 transition shadow-md shadow-amber-400/20 text-xs sm:text-sm"
          >
            Hubungi Admin Studygram
          </a>
        </div>
      </section>
    </div>
  );
}


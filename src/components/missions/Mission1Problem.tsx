import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, HelpCircle, Lightbulb } from 'lucide-react';
import { Mission1Answers } from '../../types';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission1ProblemProps {
  answers: Mission1Answers;
  onChange: (next: Mission1Answers) => void;
  onBack: () => void;
  onComplete: () => void;
  onHintUsed: () => void;
}

export const Mission1Problem: React.FC<Mission1ProblemProps> = ({
  answers,
  onChange,
  onBack,
  onComplete,
  onHintUsed,
}) => {
  const [hintLevel, setHintLevel] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleShowHint = () => {
    onHintUsed();
    setHintLevel((prev) => Math.min(2, prev + 1));
  };

  const handleNext = () => {
    if (answers.pertanyaanSiswa.trim().length < 10 || answers.dugaanAwal.trim().length < 10) {
      setErrorMsg(
        'Tuliskan minimal 1 kalimat pertanyaan dan dugaan awalmu (minimal 10 karakter pada tiap kolom) sebelum melanjutkan.'
      );
      return;
    }
    setErrorMsg(null);
    onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#D97706]">
          Misi 1 · Mengamati Fenomena Kontekstual
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2938]">
          Misteri Ikan Cepat Stres di Sudut Sekolah
        </h2>

        {/* Ilustrasi Kasus Kontekstual */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3 text-[#0F2938] text-sm sm:text-base leading-relaxed">
            <p>
              Di sudut lahan belakang sekolah yang ukurannya hanya{' '}
              <strong className="font-semibold">1,5 m × 1,5 m</strong>, kelas VII-A mencoba
              memelihara ikan dalam sebuah ember plastik bervolume air <strong>60 liter</strong>.
              Karena ingin panen banyak sekaligus, mereka langsung memasukkan{' '}
              <strong>150 ekor benih ikan nila</strong> dan menabur <strong>pelet</strong> (pakan
              ikan buatan berbentuk butiran kecil kering yang kaya nutrisi) banyak-banyak pagi dan
              sore tanpa memasang aerator.
            </p>
            <p>
              Baru tiga hari berjalan, air ember berubah keruh kehijauan dan berbau menyengat.
              Ikan-ikan tampak sering muncul ke permukaan sambil megap-megap, sebagian lemas, dan
              beberapa ekor mulai mati.
            </p>
            <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-3.5 text-xs sm:text-sm text-[#476577]">
              <strong className="text-[#0F2938]">Info Istilah · Apa itu Pelet?</strong>{' '}
              Pelet adalah pakan ikan buatan pabrik berbentuk butiran kering padat yang mengandung
              protein, karbohidrat, lemak, serta vitamin untuk pertumbuhan ikan. Jika ditabur
              berlebihan, sisa pelet yang tidak habis dimakan akan tenggelam dan membusuk di dasar
              wadah sehingga menghasilkan racun amonia.
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-sm font-semibold text-amber-900">
                Pertanyaan Pemantik:
              </p>
              <p className="text-sm text-amber-950 mt-1">
                Mengapa niat ingin panen banyak dengan benih padat dan pakan berlebih justru
                membuat ikan cepat stres? Faktor apa saja di dalam air yang berubah?
              </p>
            </div>
          </div>

          {/* Ilustrasi SVG Masalah Kolam */}
          <div className="lg:col-span-5 bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-4">
            <svg
              viewBox="0 0 300 210"
              className="w-full h-auto"
              role="img"
              aria-label="Ilustrasi ember kecil penuh ikan yang megap-megap di permukaan air keruh"
            >
              <rect x="0" y="0" width="300" height="210" rx="12" fill="#F0F9FF" />
              {/* Ember */}
              <polygon
                points="65,65 235,65 218,185 82,185"
                fill="#E2E8F0"
                stroke="#64748B"
                strokeWidth="3"
              />
              {/* Air keruh */}
              <polygon points="71,86 229,86 215,180 85,180" fill="#A3B18A" opacity="0.82" />
              {/* Pelet sisa di dasar */}
              <circle cx="115" cy="173" r="3.5" fill="#78350F" />
              <circle cx="132" cy="175" r="3" fill="#78350F" />
              <circle cx="155" cy="172" r="4" fill="#78350F" />
              <circle cx="180" cy="174" r="3.5" fill="#78350F" />
              <circle cx="195" cy="171" r="3" fill="#78350F" />
              {/* Ikan berdesakan dekat permukaan */}
              {[
                { x: 105, y: 96 },
                { x: 145, y: 94 },
                { x: 185, y: 97 },
                { x: 122, y: 112 },
                { x: 165, y: 110 },
                { x: 140, y: 128 },
              ].map((f, idx) => (
                <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
                  <ellipse cx="0" cy="0" rx="12" ry="6" fill="#475569" />
                  <polygon points="11,0 18,-5 18,5" fill="#334155" />
                  <circle cx="-6" cy="-1.5" r="1.5" fill="#FFFFFF" />
                </g>
              ))}
              {/* Label */}
              <text
                x="150"
                y="32"
                textAnchor="middle"
                fill="#0F2938"
                fontSize="12"
                fontWeight="bold"
              >
                60 Liter · 150 Benih · Tanpa Aerator
              </text>
              <text x="150" y="50" textAnchor="middle" fill="#B45309" fontSize="11">
                Air keruh, berbau &amp; ikan megap-megap
              </text>
            </svg>
          </div>
        </div>
      </div>

      <BangNilaMascot
        mood="thinking"
        message="Jangan takut salah saat membuat dugaan awal! Dalam sains, dugaan awal (hipotesis) adalah tebakan ilmiah yang nanti akan kita uji kebenarannya di Lab Maya."
      />

      {/* Isian Pertanyaan & Hipotesis */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <label
            htmlFor="m1-pertanyaan"
            className="block text-sm font-semibold text-[#0F2938] mb-1.5"
          >
            1. Pertanyaan Penyelidikanmu <span className="text-red-600">*</span>
          </label>
          <p className="text-xs text-[#476577] mb-2">
            Tuliskan satu pertanyaan yang ingin kamu selidiki tentang hubungan volume air, jumlah
            benih, pakan, dan kesehatan ikan.
          </p>
          <textarea
            id="m1-pertanyaan"
            rows={3}
            value={answers.pertanyaanSiswa}
            onChange={(e) => onChange({ ...answers, pertanyaanSiswa: e.target.value })}
            placeholder="Contoh: Bagaimana pengaruh jumlah benih ikan dalam ember 60 liter terhadap kadar oksigen dan kesehatan ikan?"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-[#0F2938] focus:outline-2 focus:outline-[#0284C7]"
          />
        </div>

        <div>
          <label
            htmlFor="m1-dugaan"
            className="block text-sm font-semibold text-[#0F2938] mb-1.5"
          >
            2. Dugaan Awal (Hipotesis) <span className="text-red-600">*</span>
          </label>
          <p className="text-xs text-[#476577] mb-2">
            Menurut dugaan sementara kamu, apa penyebab utama ikan di cerita tadi cepat stres?
          </p>
          <textarea
            id="m1-dugaan"
            rows={3}
            value={answers.dugaanAwal}
            onChange={(e) => onChange({ ...answers, dugaanAwal: e.target.value })}
            placeholder="Contoh: Saya menduga ikan terlalu padat sehingga kehabisan oksigen dan sisa pakan membuat air beracun."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-[#0F2938] focus:outline-2 focus:outline-[#0284C7]"
          />
        </div>

        {/* Petunjuk Bertingkat */}
        <div className="pt-1">
          <button
            type="button"
            onClick={handleShowHint}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] min-h-[40px]"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>
              {hintLevel === 0
                ? 'Butuh petunjuk? Klik untuk Petunjuk 1'
                : hintLevel === 1
                  ? 'Masih bingung? Klik untuk Petunjuk 2'
                  : 'Petunjuk maksimal sudah terbuka'}
            </span>
          </button>

          {hintLevel >= 1 && (
            <div className="mt-2 bg-sky-50 border border-sky-200 rounded-xl p-3.5 text-sm text-[#0F2938] flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Petunjuk 1:</strong> Perhatikan 3 hal di cerita: volume air (60 L) vs
                jumlah ikan (150 ekor), pakan berlebih, dan tidak ada aerator.
              </p>
            </div>
          )}

          {hintLevel >= 2 && (
            <div className="mt-2 bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-sm text-[#0F2938] flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Petunjuk 2:</strong> Kamu bisa menuliskan dugaan tentang persaingan gas
                oksigen di air dan kotoran/sisa pakan yang meracuni air (amonia).
              </p>
            </div>
          )}
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
          >
            {errorMsg}
          </p>
        )}

        <div className="pt-2 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CBE0E8] bg-white hover:bg-[#F4F9FB] text-[#0F2938] font-medium min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold min-h-[44px]"
          >
            <span>Lanjut ke Misi 2</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

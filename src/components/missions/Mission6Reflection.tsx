import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Mission6Answers } from '../../types';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission6ReflectionProps {
  initialHypothesis: string;
  answers: Mission6Answers;
  onChange: (next: Mission6Answers) => void;
  onBack: () => void;
  onComplete: () => void;
}

export const Mission6Reflection: React.FC<Mission6ReflectionProps> = ({
  initialHypothesis,
  answers,
  onChange,
  onBack,
  onComplete,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleNext = () => {
    if (
      answers.kesimpulanHipotesis.trim().length < 15 ||
      answers.kaitanSehariHari.trim().length < 10 ||
      answers.refleksiDiri.trim().length < 10
    ) {
      setErrorMsg(
        'Lengkapi ketiga kolom kesimpulan dan refleksi terlebih dahulu (minimal 10–15 karakter tiap kolom).'
      );
      return;
    }
    setErrorMsg(null);
    onComplete();
  };

  return (
    <div className="space-y-6">
      <BangNilaMascot
        mood="happy"
        message="Sekarang saatnya melihat kembali dugaan awalmu di Misi 1 dan membandingkannya dengan bukti percobaan di Lab Maya!"
      />

      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#0284C7]">
            Misi 6 · Menyimpulkan &amp; Refleksi Diri
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2938]">
            Apakah Dugaan Awalmu Terbukti?
          </h2>
        </div>

        {/* Kutipan Hipotesis Awal Siswa */}
        <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-4">
          <p className="text-xs font-semibold text-[#476577]">
            Dugaan Awalmu di Misi 1:
          </p>
          <p className="mt-1 text-sm text-[#0F2938] italic">
            &ldquo;{initialHypothesis || '(Belum diisi)'}&rdquo;
          </p>
        </div>

        <div>
          <label
            htmlFor="m6-kesimpulan"
            className="block text-sm font-semibold text-[#0F2938] mb-1.5"
          >
            1. Kesimpulan terhadap Dugaan Awal <span className="text-red-600">*</span>
          </label>
          <textarea
            id="m6-kesimpulan"
            rows={3}
            value={answers.kesimpulanHipotesis}
            onChange={(e) =>
              onChange({ ...answers, kesimpulanHipotesis: e.target.value })
            }
            placeholder="Apakah dugaan awalmu terbukti? Jelaskan kesimpulan utama tentang volume air, padat tebar, pakan, dan aerasi..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] text-sm text-[#0F2938]"
          />
        </div>

        <div>
          <label
            htmlFor="m6-kaitan"
            className="block text-sm font-semibold text-[#0F2938] mb-1.5"
          >
            2. Kaitan dengan Kehidupan Sehari-hari <span className="text-red-600">*</span>
          </label>
          <textarea
            id="m6-kaitan"
            rows={3}
            value={answers.kaitanSehariHari}
            onChange={(e) =>
              onChange({ ...answers, kaitanSehariHari: e.target.value })
            }
            placeholder="Contoh: Budi daya ikan di ember atau galon bekas bisa diterapkan di halaman rumah yang sempit untuk menyediakan sumber protein ikan dan sayur kangkung bagi keluarga."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] text-sm text-[#0F2938]"
          />
        </div>

        <div>
          <label
            htmlFor="m6-refleksi"
            className="block text-sm font-semibold text-[#0F2938] mb-1.5"
          >
            3. Refleksi Diri: Hal Baru Apa yang Kamu Pelajari? <span className="text-red-600">*</span>
          </label>
          <textarea
            id="m6-refleksi"
            rows={3}
            value={answers.refleksiDiri}
            onChange={(e) => onChange({ ...answers, refleksiDiri: e.target.value })}
            placeholder="Tuliskan hal yang paling menarik atau menantang yang kamu pelajari hari ini..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] text-sm text-[#0F2938]"
          />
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
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Tantangan Evaluasi (Misi 7)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

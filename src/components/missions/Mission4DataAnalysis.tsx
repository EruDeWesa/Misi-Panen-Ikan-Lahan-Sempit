import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Calculator } from 'lucide-react';
import { LabRecord, Mission4Answers } from '../../types';
import { drawLabChartOnCanvas } from '../../utils/chartCanvas';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission4DataAnalysisProps {
  records: LabRecord[];
  answers: Mission4Answers;
  onChange: (next: Mission4Answers) => void;
  onBack: () => void;
  onComplete: () => void;
  onHintUsed: () => void;
}

export const Mission4DataAnalysis: React.FC<Mission4DataAnalysisProps> = ({
  records,
  answers,
  onChange,
  onBack,
  onComplete,
  onHintUsed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [calcMsg, setCalcMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      drawLabChartOnCanvas(canvasRef.current, records);
    }
  }, [records]);

  const firstRecord = records[0];

  const handleVerifyCalc = () => {
    if (!firstRecord) return;
    const normalized = answers.hitungPadatTebar1.replace(',', '.').trim();
    const val = Number(normalized);
    if (!normalized || Number.isNaN(val)) {
      setCalcMsg({
        ok: false,
        text: 'Masukkan angka desimal yang valid, misalnya 0,50 atau 0.75.',
      });
      return;
    }

    const expected = firstRecord.fishCount / firstRecord.volumeLiter;
    if (Math.abs(val - expected) <= 0.03) {
      onChange({ ...answers, hitungVerified: true });
      setCalcMsg({
        ok: true,
        text: `Tepat sekali! ${firstRecord.fishCount} ekor ÷ ${firstRecord.volumeLiter} liter = ${expected.toFixed(2)} ekor/liter.`,
      });
    } else {
      onHintUsed();
      setCalcMsg({
        ok: false,
        text: `Belum tepat. Ingat rumus Padat Tebar = Jumlah Benih (${firstRecord.fishCount}) ÷ Volume Air (${firstRecord.volumeLiter}). Coba hitung lagi dengan 2 angka di belakang koma!`,
      });
    }
  };

  const handleNext = () => {
    if (!answers.hitungVerified) {
      setErrorMsg(
        'Verifikasi perhitungan Padat Tebar Percobaan #1 terlebih dahulu agar yakin dengan angkanya.'
      );
      return;
    }
    if (answers.polaHasil.trim().length < 15) {
      setErrorMsg(
        'Tuliskan interpretasi pola hasil percobaanmu (minimal 15 karakter) sebelum melanjutkan.'
      );
      return;
    }
    setErrorMsg(null);
    onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#0284C7]">
            Misi 4 · Matematika &amp; Analisis Grafik Data Simulasi
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2938]">
            Olah Data Padat Tebar &amp; Grafik Kualitas Air
          </h2>
        </div>

        {/* Latihan Hitung Matematika */}
        {firstRecord && (
          <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 font-display font-bold text-[#0F2938]">
              <Calculator className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
              <span>Hitung Mandiri Padat Tebar Percobaan #{firstRecord.trialNumber}</span>
            </div>
            <p className="text-sm text-[#0F2938]">
              Pada Percobaan #{firstRecord.trialNumber}, kamu menebar{' '}
              <strong className="font-mono">{firstRecord.fishCount} ekor</strong> benih ke dalam{' '}
              <strong className="font-mono">{firstRecord.volumeLiter} liter</strong> air. Hitung
              padat tebarnya menggunakan rumus:
            </p>
            <p className="font-mono text-xs sm:text-sm bg-white border border-[#CBE0E8] rounded-lg px-3.5 py-2 text-[#0284C7] inline-block">
              Padat Tebar = Jumlah Benih ÷ Volume Air (ekor/liter)
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <label htmlFor="m4-calc" className="sr-only">
                Hasil hitung padat tebar percobaan pertama
              </label>
              <input
                id="m4-calc"
                type="text"
                inputMode="decimal"
                value={answers.hitungPadatTebar1}
                onChange={(e) =>
                  onChange({
                    ...answers,
                    hitungPadatTebar1: e.target.value,
                    hitungVerified: false,
                  })
                }
                placeholder="Contoh: 0,50"
                className="w-40 px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-white font-mono text-sm text-[#0F2938]"
              />
              <span className="text-sm text-[#476577]">ekor/liter</span>
              <button
                type="button"
                onClick={handleVerifyCalc}
                className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold min-h-[44px]"
              >
                Cek Hitungan
              </button>
            </div>

            {calcMsg && (
              <div
                role="status"
                className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                  calcMsg.ok
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                {calcMsg.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{calcMsg.text}</span>
              </div>
            )}
          </div>
        )}

        {/* Grafik Otomatis dari Data Siswa */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#0F2938]">
              Grafik Otomatis Hasil Percobaan (Data Simulasi)
            </h3>
          </div>
          <div className="border border-[#CBE0E8] rounded-xl p-3 bg-white overflow-x-auto">
            <canvas
              ref={canvasRef}
              width={720}
              height={340}
              className="w-full max-w-[720px] h-auto mx-auto block"
              aria-label="Grafik perbandingan padat tebar, oksigen terlarut, dan skor kesehatan ikan"
            />
          </div>
        </div>
      </div>

      <BangNilaMascot
        mood="thinking"
        message="Amati grafik batang biru/kuning/merah dan garis hijau Oksigen (DO) di atas! Apa yang terjadi pada DO dan kesehatan ikan ketika padat tebar meningkat atau saat aerator dihidupkan?"
      />

      {/* Interpretasi Pola */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-4">
        <div>
          <label
            htmlFor="m4-pola"
            className="block text-sm font-semibold text-[#0F2938] mb-1.5"
          >
            Interpretasi Pola Hasil Percobaan <span className="text-red-600">*</span>
          </label>
          <p className="text-xs text-[#476577] mb-2">
            Jelaskan hubungan antara padat tebar, kadar oksigen (DO), amonia, dan kesehatan ikan
            berdasarkan grafik datamu sendiri.
          </p>
          <textarea
            id="m4-pola"
            rows={4}
            value={answers.polaHasil}
            onChange={(e) => onChange({ ...answers, polaHasil: e.target.value })}
            placeholder="Contoh: Dari grafik terlihat bahwa saat padat tebar naik di atas 1,0 ekor/L tanpa aerator, oksigen (DO) turun drastis dan kesehatan ikan memburuk. Saat volume ditambah atau aerator dinyalakan, skor kesehatan meningkat."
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
            <span>Rancang Solusi (Misi 5)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

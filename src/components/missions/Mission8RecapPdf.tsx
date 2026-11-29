import React, { useEffect, useRef, useState } from 'react';
import { Award, Download, FileCode, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { AppState } from '../../types';
import { drawLabChartOnCanvas } from '../../utils/chartCanvas';
import { exportStudentReportPdf } from '../../utils/pdfExport';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission8RecapPdfProps {
  state: AppState;
  onBack: () => void;
}

export const Mission8RecapPdf: React.FC<Mission8RecapPdfProps> = ({
  state,
  onBack,
}) => {
  const chartPreviewRef = useRef<HTMLCanvasElement | null>(null);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  useEffect(() => {
    if (chartPreviewRef.current && state.mission3Records.length > 0) {
      drawLabChartOnCanvas(chartPreviewRef.current, state.mission3Records);
    }
  }, [state.mission3Records]);

  const quizCorrect = APP_CONFIG.quizQuestions.filter(
    (q) => state.mission7.selectedOptions[q.id] === q.correctIndex
  ).length;
  const quizScore = Math.round((quizCorrect / APP_CONFIG.quizQuestions.length) * 100);

  const currentLevel =
    [...APP_CONFIG.levels]
      .reverse()
      .find((lvl) => state.points >= lvl.minPoints) || APP_CONFIG.levels[0];

  const handleDownloadPdf = () => {
    exportStudentReportPdf(state);
    setPdfSuccess(true);
  };

  return (
    <div className="space-y-6 relative overflow-hidden">
      {/* Dekorasi Konfeti Ringan (dinonaktifkan otomatis bila prefers-reduced-motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden flex justify-around"
      >
        {['#0284C7', '#059669', '#F59E0B', '#38BDF8', '#10B981', '#FBBF24'].map(
          (color, i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-sm animate-confetti"
              style={{
                backgroundColor: color,
                animationDelay: `${i * 0.14}s`,
              }}
            />
          )
        )}
      </div>

      <BangNilaMascot
        mood="excited"
        message={`Selamat, ${state.identity.nama}! Kamu telah menuntaskan seluruh Misi Budidaya Ikan Lahan Sempit dengan capaian level "${currentLevel.title}". Unduh LKPD PDF-mu untuk dikumpulkan ke guru!`}
      />

      {/* Ringkasan Capaian & Lencana */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#059669]">
              Misi Selesai · Rekap Hasil Pembelajaran
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2938]">
              Rapor Misi &amp; Lencana Capaian
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold min-h-[46px] shadow-xs"
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              <span>Unduh LKPD PDF</span>
            </button>

            <a
              href="/misi-panen-ikan-mandiri.html"
              download="Misi_Panen_Ikan_Lahan_Sempit_Mandiri.html"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#CBE0E8] bg-[#F4F9FB] hover:bg-[#E6F2F6] text-[#0F2938] text-sm font-semibold min-h-[46px]"
            >
              <FileCode className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span>Unduh Versi HTML Mandiri</span>
            </a>
          </div>
        </div>

        {pdfSuccess && (
          <div
            role="status"
            className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl px-4 py-3 text-sm font-medium"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>
              File PDF berhasil dibuat dan diunduh dengan nama{' '}
              <strong className="font-mono">
                LKPD_BudiDayaIkan_{(state.identity.nama || 'Siswa').trim().replace(/[^a-zA-Z0-9_-]+/g, '_')}.pdf
              </strong>
              .
            </span>
          </div>
        )}

        {/* 3 Metrik Utama */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
          <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-4">
            <p className="text-xs text-[#476577]">Total Poin Misi</p>
            <p className="font-mono text-2xl font-bold text-[#0284C7] mt-1">
              {state.points} poin
            </p>
            <p className="text-xs text-[#0F2938] mt-1">Level: {currentLevel.title}</p>
          </div>
          <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-4">
            <p className="text-xs text-[#476577]">Skor Kuis Evaluasi</p>
            <p className="font-mono text-2xl font-bold text-[#059669] mt-1">
              {quizScore} / 100
            </p>
            <p className="text-xs text-[#0F2938] mt-1">
              {quizCorrect} dari {APP_CONFIG.quizQuestions.length} soal benar
            </p>
          </div>
          <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-4">
            <p className="text-xs text-[#476577]">Percobaan Lab Maya</p>
            <p className="font-mono text-2xl font-bold text-[#D97706] mt-1">
              {state.mission3Records.length} data
            </p>
            <p className="text-xs text-[#0F2938] mt-1">Data simulasi terekam</p>
          </div>
        </div>

        {/* Lencana yang Diraih */}
        <div>
          <h3 className="font-display text-base font-bold text-[#0F2938] mb-3">
            Koleksi Lencana Misi ({state.earnedBadges.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {APP_CONFIG.missions
              .filter((m) => m.id < 8)
              .map((m) => {
                const earned = state.earnedBadges.includes(m.badge);
                return (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-3 flex items-center gap-2.5 ${
                      earned
                        ? 'bg-amber-50 border-amber-300 text-[#0F2938]'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    <Award
                      className={`w-5 h-5 shrink-0 ${
                        earned ? 'text-[#D97706]' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{m.badge}</p>
                      <p className="text-[11px] truncate">{m.shortLabel}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Pratinjau Grafik yang Masuk ke PDF */}
        {state.mission3Records.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-[#0F2938]">
              Pratinjau Grafik Data Simulasi (Tercetak di PDF)
            </h3>
            <div className="border border-[#CBE0E8] rounded-xl p-3 bg-white overflow-x-auto">
              <canvas
                ref={chartPreviewRef}
                width={720}
                height={340}
                className="w-full max-w-[660px] h-auto mx-auto block"
              />
            </div>
          </div>
        )}

        {/* Identitas & Ringkasan Jawaban */}
        <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-5 space-y-2 text-sm text-[#0F2938]">
          <p className="font-bold">
            Identitas: {state.identity.nama} · Kelas {state.identity.kelas} · Absen{' '}
            {state.identity.absen} ·{' '}
            {state.identity.sekolah || APP_CONFIG.defaultSchoolName}
          </p>
          <p>
            <strong>Hipotesis Awal:</strong> {state.mission1.dugaanAwal}
          </p>
          <p>
            <strong>Interpretasi Data:</strong> {state.mission4.polaHasil}
          </p>
          <p>
            <strong>Kesimpulan Akhir:</strong> {state.mission6.kesimpulanHipotesis}
          </p>
        </div>

        <div className="pt-2 flex justify-start">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CBE0E8] bg-white hover:bg-[#F4F9FB] text-[#0F2938] font-medium min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Misi 7</span>
          </button>
        </div>
      </div>
    </div>
  );
};

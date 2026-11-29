import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, Wrench } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { Mission5Answers } from '../../types';
import { runAquacultureSimulation } from '../../utils/simulation';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission5DesignSolutionProps {
  answers: Mission5Answers;
  onChange: (next: Mission5Answers) => void;
  onBack: () => void;
  onComplete: () => void;
}

export const Mission5DesignSolution: React.FC<Mission5DesignSolutionProps> = ({
  answers,
  onChange,
  onBack,
  onComplete,
}) => {
  const dc = APP_CONFIG.designChallenge;
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedContainer =
    dc.containers.find((c) => c.id === answers.wadahId) || dc.containers[0];
  const selectedSpecies =
    dc.speciesOptions.find((s) => s.id === answers.ikanId) || dc.speciesOptions[0];
  const selectedFeed =
    dc.feedPackages.find((f) => f.id === answers.paketPakanId) || dc.feedPackages[0];
  const selectedAddons = dc.addons.filter((a) =>
    answers.komponenTambahan.includes(a.id)
  );

  const designEval = useMemo(() => {
    const fishCost = selectedSpecies.pricePerFish * answers.jumlahBenih;
    const addonsCost = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    const totalCost = selectedContainer.price + fishCost + selectedFeed.price + addonsCost;
    const withinBudget = totalCost <= dc.budgetMax;
    const hasAerator = answers.komponenTambahan.includes('aerator');

    const simResult = runAquacultureSimulation({
      species: selectedSpecies.id as 'lele' | 'nila',
      volumeLiter: selectedContainer.volumeLiter,
      fishCount: answers.jumlahBenih,
      feedPercent: 3.0,
      aeratorOn: hasAerator,
    });

    const feedAdequate = answers.jumlahBenih <= selectedFeed.sufficientForFish * 1.25;

    return {
      fishCost,
      addonsCost,
      totalCost,
      withinBudget,
      hasAerator,
      simResult,
      feedAdequate,
    };
  }, [selectedContainer, selectedSpecies, selectedFeed, selectedAddons, answers, dc.budgetMax]);

  const toggleAddon = (id: string) => {
    const exists = answers.komponenTambahan.includes(id);
    const nextAddons = exists
      ? answers.komponenTambahan.filter((item) => item !== id)
      : [...answers.komponenTambahan, id];
    onChange({ ...answers, komponenTambahan: nextAddons });
  };

  const handleNext = () => {
    if (!designEval.withinBudget) {
      setErrorMsg(
        `Total biaya rancangan (Rp${designEval.totalCost.toLocaleString('id-ID')}) melebihi anggaran sekolah Rp${dc.budgetMax.toLocaleString('id-ID')}. Sesuaikan wadah, jumlah benih, atau komponen tambahan.`
      );
      return;
    }
    if (designEval.simResult.status === 'kritis') {
      setErrorMsg(
        'Rancanganmu masih menghasilkan kondisi ikan KRITIS di simulasi. Kurangi jumlah benih, pilih wadah lebih besar, atau tambahkan aerator agar ikan sehat.'
      );
      return;
    }
    if (
      answers.alasanDesain.trim().length < 15 ||
      answers.prediksiKeberhasilan.trim().length < 10
    ) {
      setErrorMsg(
        'Tuliskan alasan teknis pemilihan desain dan prediksi keberhasilan panen terlebih dahulu.'
      );
      return;
    }
    setErrorMsg(null);
    onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#059669]">
              Misi 5 · Rekayasa &amp; Perancangan Sistem Hemat Biaya
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2938]">
              Rancang Sistem Budi Daya Lahan Sempit Sekolah
            </h2>
            <p className="text-sm text-[#476577] mt-1">
              Tantangan: Lahan hanya <strong>{dc.areaLimit}</strong> dengan batas anggaran
              maksimal <strong className="font-mono">Rp{dc.budgetMax.toLocaleString('id-ID')}</strong>.
            </p>
          </div>
          <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl px-4 py-3 text-right tabular-nums">
            <p className="text-xs text-[#476577]">Estimasi Biaya Total</p>
            <p
              className={`font-mono text-xl font-bold ${
                designEval.withinBudget ? 'text-[#059669]' : 'text-red-600'
              }`}
            >
              Rp{designEval.totalCost.toLocaleString('id-ID')}
            </p>
            <p className="text-[11px] font-semibold text-[#476577]">
              {designEval.withinBudget
                ? `Sisa anggaran: Rp${(dc.budgetMax - designEval.totalCost).toLocaleString('id-ID')}`
                : 'Melebihi batas Rp350.000'}
            </p>
          </div>
        </div>

        {/* 1. Pilih Wadah */}
        <div className="space-y-2">
          <h3 className="font-display text-base font-bold text-[#0F2938]">
            1. Pilih Wadah Budi Daya
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {dc.containers.map((c) => {
              const active = answers.wadahId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onChange({ ...answers, wadahId: c.id })}
                  className={`text-left rounded-xl border p-4 transition-colors ${
                    active
                      ? 'bg-sky-50 border-[#0284C7] ring-2 ring-[#0284C7]/20'
                      : 'bg-[#F4F9FB] border-[#CBE0E8] hover:bg-white'
                  }`}
                >
                  <p className="font-semibold text-sm text-[#0F2938]">{c.name}</p>
                  <p className="font-mono text-xs font-bold text-[#0284C7] mt-1">
                    Rp{c.price.toLocaleString('id-ID')} · {c.volumeLiter} L
                  </p>
                  <p className="text-xs text-[#476577] mt-1.5">{c.note}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Pilih Ikan & Jumlah Benih */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-[#0F2938]">
              2. Pilih Jenis Ikan Konsumsi
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {dc.speciesOptions.map((sp) => {
                const active = answers.ikanId === sp.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onChange({ ...answers, ikanId: sp.id })}
                    className={`text-left rounded-xl border p-3.5 transition-colors ${
                      active
                        ? 'bg-sky-50 border-[#0284C7] ring-2 ring-[#0284C7]/20'
                        : 'bg-[#F4F9FB] border-[#CBE0E8] hover:bg-white'
                    }`}
                  >
                    <p className="font-semibold text-sm text-[#0F2938]">{sp.name}</p>
                    <p className="font-mono text-xs text-[#0284C7] mt-1">
                      Rp{sp.pricePerFish.toLocaleString('id-ID')} / ekor
                    </p>
                    <p className="text-[11px] text-[#476577] mt-1">
                      Ideal ≤ {sp.recommendedDensityMax} ekor/L
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label
                htmlFor="m5-benih"
                className="font-display text-base font-bold text-[#0F2938]"
              >
                3. Jumlah Benih yang Ditebar
              </label>
              <span className="font-mono text-sm font-bold text-[#0284C7] tabular-nums">
                {answers.jumlahBenih} ekor (Rp{designEval.fishCost.toLocaleString('id-ID')})
              </span>
            </div>
            <input
              id="m5-benih"
              type="range"
              min={20}
              max={200}
              step={10}
              value={answers.jumlahBenih}
              onChange={(e) =>
                onChange({ ...answers, jumlahBenih: Number(e.target.value) })
              }
              className="w-full accent-[#0284C7] h-2 cursor-pointer mt-2"
            />
            <p className="text-xs text-[#476577] font-mono tabular-nums">
              Padat tebar rancangan: {designEval.simResult.density} ekor/liter (
              {answers.jumlahBenih} ekor ÷ {selectedContainer.volumeLiter} L)
            </p>
          </div>
        </div>

        {/* 4. Paket Pakan & Komponen Tambahan */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-[#0F2938]">
              4. Pilih Paket Pakan
            </h3>
            <div className="space-y-2.5">
              {dc.feedPackages.map((fp) => {
                const active = answers.paketPakanId === fp.id;
                return (
                  <button
                    key={fp.id}
                    type="button"
                    onClick={() => onChange({ ...answers, paketPakanId: fp.id })}
                    className={`w-full text-left rounded-xl border p-3.5 transition-colors ${
                      active
                        ? 'bg-sky-50 border-[#0284C7] ring-2 ring-[#0284C7]/20'
                        : 'bg-[#F4F9FB] border-[#CBE0E8] hover:bg-white'
                    }`}
                  >
                    <div className="flex justify-between gap-2">
                      <span className="font-semibold text-sm text-[#0F2938]">{fp.name}</span>
                      <span className="font-mono text-xs font-bold text-[#0284C7] shrink-0">
                        Rp{fp.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-[#0F2938]">
              5. Komponen Pendukung (Opsional / Pilih Sesuai Kebutuhan)
            </h3>
            <div className="space-y-2">
              {dc.addons.map((addon) => {
                const checked = answers.komponenTambahan.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={checked}
                    className={`w-full text-left rounded-xl border p-3 transition-colors flex items-start gap-3 ${
                      checked
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-[#F4F9FB] border-[#CBE0E8] hover:bg-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      readOnly
                      tabIndex={-1}
                      className="mt-1 accent-[#059669]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <span className="font-semibold text-sm text-[#0F2938]">
                          {addon.name}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#059669] shrink-0">
                          Rp{addon.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                      <p className="text-xs text-[#476577] mt-0.5">{addon.effect}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ringkasan Kelayakan Sistem */}
        <div
          className={`rounded-xl border p-4 flex items-start gap-3 ${
            designEval.withinBudget && designEval.simResult.status === 'sehat'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          {designEval.withinBudget && designEval.simResult.status === 'sehat' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="text-sm space-y-1">
            <p className="font-bold">
              Uji Kelayakan Rancangan: {designEval.simResult.statusLabel} (Skor{' '}
              {designEval.simResult.healthScore}%) · DO Prediksi: {designEval.simResult.oxygenMgL} mg/L
            </p>
            <p>{designEval.simResult.advice}</p>
            {!designEval.feedAdequate && (
              <p className="font-medium text-amber-900">
                Catatan Pakan: Jumlah benih cukup banyak untuk paket pakan 2 kg; pertimbangkan
                paket 4 kg atau kurangi jumlah benih agar pakan cukup hingga panen.
              </p>
            )}
          </div>
        </div>
      </div>

      <BangNilaMascot
        mood={
          designEval.withinBudget && designEval.simResult.status === 'sehat'
            ? 'excited'
            : 'thinking'
        }
        message="Rancangan yang hebat menyeimbangkan tiga hal: anggaran sekolah hemat (≤ Rp350.000), padat tebar sehat, dan kecukupan pakan serta oksigen!"
      />

      {/* Isian Alasan & Prediksi */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold text-[#0F2938]">
            Justifikasi Teknis Desainmu
          </h3>
        </div>

        <div>
          <label
            htmlFor="m5-alasan"
            className="block text-sm font-semibold text-[#0F2938] mb-1"
          >
            Alasan Pemilihan Wadah, Jenis Ikan &amp; Komponen <span className="text-red-600">*</span>
          </label>
          <textarea
            id="m5-alasan"
            rows={3}
            value={answers.alasanDesain}
            onChange={(e) => onChange({ ...answers, alasanDesain: e.target.value })}
            placeholder="Jelaskan mengapa desainmu cocok untuk lahan sempit 1,5 m × 1,5 m dan hemat biaya..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] text-sm text-[#0F2938]"
          />
        </div>

        <div>
          <label
            htmlFor="m5-prediksi"
            className="block text-sm font-semibold text-[#0F2938] mb-1"
          >
            Prediksi Keberhasilan &amp; Rencana Perawatan <span className="text-red-600">*</span>
          </label>
          <textarea
            id="m5-prediksi"
            rows={3}
            value={answers.prediksiKeberhasilan}
            onChange={(e) =>
              onChange({ ...answers, prediksiKeberhasilan: e.target.value })
            }
            placeholder="Contoh: Dengan padat tebar sehat dan ganti air 25% seminggu sekali, ikan diprediksi tumbuh baik dan siap panen bersama."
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
            <span>Simpulkan (Misi 6)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

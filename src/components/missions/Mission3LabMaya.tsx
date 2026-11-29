import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XOctagon,
  PlusCircle,
  Trash2,
  Wind,
  Info,
} from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { LabRecord, Mission3Answers, SimulationInputs } from '../../types';
import { runAquacultureSimulation } from '../../utils/simulation';
import { BangNilaMascot } from '../BangNilaMascot';
import { WaterQualityTrendChart } from '../WaterQualityTrendChart';

interface Mission3LabMayaProps {
  records: LabRecord[];
  answers: Mission3Answers;
  onAddRecord: (record: LabRecord) => void;
  onDeleteRecord: (id: string) => void;
  onChangeAnswers: (next: Mission3Answers) => void;
  onBack: () => void;
  onComplete: () => void;
}

export const Mission3LabMaya: React.FC<Mission3LabMayaProps> = ({
  records,
  answers,
  onAddRecord,
  onDeleteRecord,
  onChangeAnswers,
  onBack,
  onComplete,
}) => {
  const params = APP_CONFIG.simulationParams;
  const [inputs, setInputs] = useState<SimulationInputs>({
    species: 'lele',
    volumeLiter: params.volumeDefault,
    fishCount: params.fishDefault,
    feedPercent: params.feedDefault,
    aeratorOn: false,
  });
  const [recordFlash, setRecordFlash] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const outputs = useMemo(() => runAquacultureSimulation(inputs), [inputs]);

  const handleRecordData = () => {
    const nextTrial =
      records.length > 0
        ? Math.max(...records.map((r) => r.trialNumber)) + 1
        : 1;
    const newRec: LabRecord = {
      id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      trialNumber: nextTrial,
      ...inputs,
      density: outputs.density,
      oxygenMgL: outputs.oxygenMgL,
      ammoniaMgL: outputs.ammoniaMgL,
      healthScore: outputs.healthScore,
      status: outputs.status,
      statusLabel: outputs.statusLabel,
    };
    onAddRecord(newRec);
    setRecordFlash(true);
    setTimeout(() => setRecordFlash(false), 600);
    setErrorMsg(null);
  };

  const handleNext = () => {
    if (records.length < params.minRecordsRequired) {
      setErrorMsg(
        `Rekam minimal ${params.minRecordsRequired} percobaan yang berbeda terlebih dahulu (saat ini baru ${records.length} data).`
      );
      return;
    }
    if (
      !answers.variabelBebas.trim() ||
      !answers.variabelTerikat.trim() ||
      !answers.variabelKontrol.trim() ||
      answers.catatanPengamatan.trim().length < 10
    ) {
      setErrorMsg(
        'Lengkapi identifikasi Variabel Bebas, Terikat, Kontrol, dan Catatan Pengamatan minimal 10 karakter.'
      );
      return;
    }
    setErrorMsg(null);
    onComplete();
  };

  // Hitung warna air & posisi ikan di SVG kolam virtual
  const waterColor =
    outputs.ammoniaMgL > 0.25
      ? '#8FA67B' // keruh kehijauan kecokelatan
      : outputs.ammoniaMgL > 0.1
        ? '#7EC4CF' // agak keruh
        : '#38BDF8'; // biru jernih sehat

  const waterHeightPercent = 32 + ((inputs.volumeLiter - params.volumeMin) / (params.volumeMax - params.volumeMin)) * 52;
  const waterTopY = 230 - (waterHeightPercent / 100) * 190;

  // Ukuran visual tiap ikan menyesuaikan kepadatan agar 10–250 ekor tetap terbaca rapi di kolam
  const fishScale =
    inputs.fishCount <= 40
      ? 0.96
      : inputs.fishCount <= 100
        ? 0.76
        : inputs.fishCount <= 175
          ? 0.6
          : 0.48;

  const fishList = useMemo(() => {
    const n = inputs.fishCount;
    const waterDepth = Math.max(36, 222 - waterTopY);
    const areaLeft = 44;
    const areaRight = 336;
    const areaW = areaRight - areaLeft;

    let minY = waterTopY + Math.max(12, waterDepth * 0.14);
    let maxY = 216;
    if (outputs.status === 'kritis') {
      minY = waterTopY + 10;
      maxY = Math.min(214, waterTopY + Math.max(24, waterDepth * 0.36));
    } else if (outputs.status === 'waspada') {
      minY = waterTopY + 12;
      maxY = Math.min(215, waterTopY + Math.max(32, waterDepth * 0.66));
    } else {
      minY = waterTopY + Math.max(14, waterDepth * 0.14);
      maxY = Math.min(218, waterTopY + waterDepth * 0.88);
    }
    const areaH = Math.max(14, maxY - minY);

    // Kisi terstratifikasi agar ikan tersebar rata di seluruh kolam tanpa menumpuk
    const aspect = areaW / areaH;
    const cols = Math.max(2, Math.round(Math.sqrt(n * aspect)));
    const rows = Math.max(1, Math.ceil(n / cols));
    const cellW = areaW / cols;
    const cellH = areaH / rows;

    return Array.from({ length: n }).map((_, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      // Jitter deterministik halus (±22% ukuran sel) agar tetap tersebar rata tetapi tampak alami
      const jx = ((((idx * 37) % 100) / 100) - 0.5) * 0.44 * cellW;
      const jy = ((((idx * 59) % 100) / 100) - 0.5) * 0.44 * cellH;
      const x = Math.max(areaLeft, Math.min(areaRight, areaLeft + (col + 0.5) * cellW + jx));
      const y = Math.max(minY, Math.min(maxY, minY + (row + 0.5) * cellH + jy));

      // Perspektif kedalaman 3D: ikan lebih depan tampak sedikit lebih besar
      const depthRatio = (y - minY) / areaH;
      const depthScale = 0.88 + depthRatio * 0.24;
      const flip = (col + row) % 2 === 0;
      const tiltDeg = (((idx * 17) % 9) - 4) * 1.1;

      return {
        idx,
        x: Number(x.toFixed(1)),
        y: Number(y.toFixed(1)),
        depthScale: Number(depthScale.toFixed(2)),
        flip,
        tiltDeg,
      };
    });
  }, [inputs.fishCount, waterTopY, outputs.status]);

  const statusStyle =
    outputs.status === 'sehat'
      ? {
          box: 'bg-emerald-50 border-emerald-300 text-emerald-900',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />,
        }
      : outputs.status === 'waspada'
        ? {
            box: 'bg-amber-50 border-amber-300 text-amber-950',
            icon: <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />,
          }
        : {
            box: 'bg-red-50 border-red-300 text-red-900',
            icon: <XOctagon className="w-5 h-5 text-red-700 shrink-0" aria-hidden="true" />,
          };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <p className="text-xs font-semibold text-[#0284C7]">
              Misi 3 · Lab Maya Simulasi Wadah Budi Daya Virtual
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F2938]">
              Uji Coba Kolam Virtual (Data Simulasi)
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#E6F2F6] text-[#0F2938] tabular-nums">
            Terekam: {records.length} / min. {params.minRecordsRequired} percobaan
          </span>
        </div>

        {/* Two-Zone Sandbox Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT ZONE (60%): Visual Stage & Live Metrics */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-2xl p-4">
              <svg
                viewBox="0 0 380 250"
                className="w-full h-auto rounded-xl bg-white border border-[#E2E8F0]"
                role="img"
                aria-label={`Simulasi wadah berisi ${inputs.volumeLiter} liter air dengan ${inputs.fishCount} benih ${inputs.species}. Status ${outputs.statusLabel}.`}
              >
                <defs>
                  <clipPath id="pond-water-clip">
                    <rect
                      x="28"
                      y={waterTopY}
                      width="324"
                      height={Math.max(10, 230 - waterTopY)}
                      rx="6"
                    />
                  </clipPath>

                  {/* Gradien kedalaman 3D air kolam */}
                  <linearGradient id="water-depth-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={waterColor} stopOpacity="0.62" />
                    <stop offset="55%" stopColor={waterColor} stopOpacity="0.78" />
                    <stop offset="100%" stopColor="#0F4C75" stopOpacity="0.45" />
                  </linearGradient>

                  {/* Gradien 3D tubuh Ikan Lele (punggung gelap -> perut perak pucat) */}
                  <linearGradient id="lele-3d-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#64748B" />
                    <stop offset="45%" stopColor="#334155" />
                    <stop offset="85%" stopColor="#94A3B8" />
                    <stop offset="100%" stopColor="#CBD5E1" />
                  </linearGradient>

                  {/* Gradien 3D tubuh Ikan Nila (punggung biru-teal -> perut keperakan) */}
                  <linearGradient id="nila-3d-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0284C7" />
                    <stop offset="40%" stopColor="#38BDF8" />
                    <stop offset="78%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#F0F9FF" />
                  </linearGradient>
                </defs>

                {/* Rangka / Dinding Wadah */}
                <rect
                  x="24"
                  y="32"
                  width="332"
                  height="200"
                  rx="10"
                  fill="#F8FAFC"
                  stroke="#475569"
                  strokeWidth="4"
                />

                {/* Volume Air Dinamis dengan shading kedalaman 3D */}
                <rect
                  x="26"
                  y={waterTopY}
                  width="328"
                  height={230 - waterTopY}
                  rx="6"
                  fill="url(#water-depth-grad)"
                />
                {/* Kilau permukaan air 3D */}
                <rect
                  x="28"
                  y={waterTopY}
                  width="324"
                  height="5"
                  fill="#FFFFFF"
                  opacity="0.32"
                />

                {/* Garis Permukaan Air */}
                <line
                  x1="26"
                  y1={waterTopY}
                  x2="354"
                  y2={waterTopY}
                  stroke="#0284C7"
                  strokeWidth="2.5"
                />

                {/* Skala Volume di sisi kiri & Jumlah Benih di sisi kanan */}
                <text x="34" y={waterTopY - 6} fontSize="11" fontWeight="bold" fill="#0F2938">
                  Permukaan Air: {inputs.volumeLiter} L
                </text>
                <text x="346" y={waterTopY - 6} textAnchor="end" fontSize="11" fontWeight="bold" fill="#0284C7">
                  Benih: {inputs.fishCount} ekor
                </text>

                <g clipPath="url(#pond-water-clip)">
                  {/* Endapan sisa pakan bila pakan > 4% */}
                  {inputs.feedPercent > 4 && (
                    <g>
                      <circle cx="95" cy="224" r="3" fill="#78350F" />
                      <circle cx="135" cy="225" r="3.5" fill="#78350F" />
                      <circle cx="185" cy="223" r="3" fill="#78350F" />
                      <circle cx="240" cy="225" r="3.5" fill="#78350F" />
                      <circle cx="285" cy="224" r="3" fill="#78350F" />
                    </g>
                  )}

                  {/* Aerator & Gelembung Udara */}
                  {inputs.aeratorOn && (
                    <g>
                      <rect x="310" y="212" width="26" height="12" rx="4" fill="#334155" />
                      <line
                        x1="323"
                        y1="212"
                        x2="323"
                        y2="24"
                        stroke="#64748B"
                        strokeWidth="2"
                      />
                      {[0, 1, 2, 3, 4].map((b) => (
                        <circle
                          key={b}
                          cx={315 + ((b * 7) % 16)}
                          cy={205 - b * 14}
                          r={2.5 + (b % 2)}
                          fill="#FFFFFF"
                          opacity="0.85"
                          className="animate-bubble"
                        />
                      ))}
                    </g>
                  )}

                  {/* Ikan Lele atau Nila 3D tersebar rata 1:1 sesuai jumlah benih */}
                  {[0, 1].map((groupParity) => (
                    <g
                      key={groupParity}
                      className={
                        outputs.status === 'kritis' ? 'animate-swim-slow' : 'animate-swim'
                      }
                      style={groupParity === 1 ? { animationDelay: '-1.8s' } : undefined}
                    >
                      {fishList
                        .filter((f) => f.idx % 2 === groupParity)
                        .map((f) => {
                          const s = fishScale * f.depthScale;
                          return (
                            <g
                              key={f.idx}
                              transform={`translate(${f.x}, ${f.y}) rotate(${f.tiltDeg}) scale(${f.flip ? -s : s}, ${s})`}
                            >
                              {inputs.species === 'lele' ? (
                                <g>
                                  {/* Bayangan 3D di bawah tubuh */}
                                  <ellipse cx="1" cy="5.5" rx="11" ry="2.2" fill="#0F172A" opacity="0.18" />
                                  {/* Sirip ekor 3D */}
                                  <path d="M11,0 L19,-5 Q17,0 19,5 Z" fill="#1E293B" />
                                  {/* Sirip punggung memanjang */}
                                  <path d="M-4,-3.5 Q4,-7.5 11,-2.2 Z" fill="#475569" opacity="0.85" />
                                  {/* Tubuh volumetrik bergradien 3D */}
                                  <ellipse cx="0" cy="0" rx="13.5" ry="4.8" fill="url(#lele-3d-grad)" />
                                  {/* Kilau cahaya (specular highlight) */}
                                  <path d="M-8,-2.2 Q0,-3.8 8,-1.8" fill="none" stroke="#E2E8F0" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
                                  {/* Sirip dada 3D */}
                                  <ellipse cx="-3" cy="2.6" rx="3.2" ry="1.4" transform="rotate(20 -3 2.6)" fill="#475569" opacity="0.85" />
                                  {/* Sungut lele */}
                                  <path d="M-12,-0.5 Q-16,-3.5 -18,-2.5" fill="none" stroke="#1E293B" strokeWidth="1" strokeLinecap="round" />
                                  <path d="M-12,1 Q-16,3.5 -18,4.2" fill="none" stroke="#1E293B" strokeWidth="1" strokeLinecap="round" />
                                  {/* Mata 3D mengkilap */}
                                  <circle cx="-8.5" cy="-1.2" r="1.4" fill="#FFFFFF" />
                                  <circle cx="-8.8" cy="-1.2" r="0.8" fill="#0F172A" />
                                  <circle cx="-9.1" cy="-1.5" r="0.35" fill="#FFFFFF" />
                                </g>
                              ) : (
                                <g>
                                  {/* Bayangan 3D di bawah tubuh */}
                                  <ellipse cx="1" cy="7.5" rx="9.5" ry="2.2" fill="#0F172A" opacity="0.18" />
                                  {/* Sirip ekor kipas 3D */}
                                  <path d="M9.5,0 L17.5,-6 Q15.5,0 17.5,6 Z" fill="#0369A1" opacity="0.9" />
                                  {/* Sirip punggung berduri */}
                                  <path d="M-5,-5.5 Q1,-10.5 8,-4.5 Z" fill="#0EA5E9" opacity="0.88" />
                                  {/* Sirip perut */}
                                  <path d="M-1,5.5 L4,8.5 L5,4.8 Z" fill="#0284C7" opacity="0.85" />
                                  {/* Tubuh volumetrik bergradien 3D */}
                                  <ellipse cx="0" cy="0" rx="11.5" ry="6.8" fill="url(#nila-3d-grad)" />
                                  {/* Garis samar khas ikan nila */}
                                  <path d="M-3,-4.8 L-3,4.2 M1,-5.5 L1,4.8 M5,-4.5 L5,3.8" stroke="#0369A1" strokeWidth="0.9" opacity="0.22" />
                                  {/* Kilau cahaya 3D di sisi atas */}
                                  <path d="M-6,-3.2 Q0,-5.4 7,-2.6" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
                                  {/* Sirip dada tembus pandang */}
                                  <ellipse cx="-2.5" cy="2" rx="3.4" ry="1.8" transform="rotate(-18 -2.5 2)" fill="#E0F2FE" opacity="0.85" />
                                  {/* Mata 3D dengan iris emas & pantulan cahaya */}
                                  <circle cx="-6.5" cy="-1.4" r="1.8" fill="#FEF08A" />
                                  <circle cx="-6.8" cy="-1.4" r="1.0" fill="#0F172A" />
                                  <circle cx="-7.1" cy="-1.8" r="0.45" fill="#FFFFFF" />
                                </g>
                              )}
                            </g>
                          );
                        })}
                    </g>
                  ))}
                </g>
              </svg>

              {/* Status Banner Dual-Coded */}
              <div
                className={`mt-4 rounded-xl border p-3.5 flex items-start gap-3 ${statusStyle.box}`}
              >
                {statusStyle.icon}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm">
                      Status Ikan: {outputs.statusLabel}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums">
                      Skor Kesehatan: {outputs.healthScore}% · Estimasi Hidup: {outputs.survivalEstimatePercent}%
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm mt-1 leading-snug">{outputs.advice}</p>
                </div>
              </div>

              {/* 4 Live Readout Metrics */}
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-white border border-[#CBE0E8] rounded-xl p-3">
                  <p className="text-[11px] text-[#476577]">Padat Tebar</p>
                  <p className="font-mono text-base font-bold text-[#0F2938] tabular-nums mt-0.5">
                    {outputs.density} <span className="text-xs font-normal">ekor/L</span>
                  </p>
                </div>
                <div className="bg-white border border-[#CBE0E8] rounded-xl p-3">
                  <p className="text-[11px] text-[#476577]">Oksigen (DO)</p>
                  <p className="font-mono text-base font-bold text-[#0284C7] tabular-nums mt-0.5">
                    {outputs.oxygenMgL} <span className="text-xs font-normal">mg/L</span>
                  </p>
                </div>
                <div className="bg-white border border-[#CBE0E8] rounded-xl p-3">
                  <p className="text-[11px] text-[#476577]">Amonia (NH₃)</p>
                  <p className="font-mono text-base font-bold text-[#D97706] tabular-nums mt-0.5">
                    {outputs.ammoniaMgL} <span className="text-xs font-normal">mg/L</span>
                  </p>
                </div>
                <div className="bg-white border border-[#CBE0E8] rounded-xl p-3">
                  <p className="text-[11px] text-[#476577]">Suhu &amp; pH Kontrol</p>
                  <p className="font-mono text-sm font-semibold text-[#0F2938] tabular-nums mt-0.5">
                    27 °C · pH 7,2
                  </p>
                </div>
              </div>
            </div>

            <WaterQualityTrendChart
              targetOxygen={outputs.oxygenMgL}
              targetAmmonia={outputs.ammoniaMgL}
              species={inputs.species}
            />
          </div>

          {/* RIGHT ZONE (40%): Parameter Sliders & Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-2xl p-5 space-y-4">
              {/* Pilihan Ikan */}
              <div>
                <span className="block text-sm font-semibold text-[#0F2938] mb-2">
                  Jenis Ikan Konsumsi
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#E6F2F6] rounded-xl">
                  {(['lele', 'nila'] as const).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, species: sp }))}
                      className={`py-2 px-3 rounded-lg text-sm font-semibold min-h-[40px] transition-colors ${
                        inputs.species === sp
                          ? 'bg-white text-[#0F2938] shadow-xs'
                          : 'text-[#476577] hover:text-[#0F2938]'
                      }`}
                    >
                      {sp === 'lele' ? 'Ikan Lele' : 'Ikan Nila'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider Volume Air */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label htmlFor="sl-volume" className="font-semibold text-[#0F2938]">
                    Volume Air Wadah
                  </label>
                  <span className="font-mono font-bold text-[#0284C7] tabular-nums">
                    {inputs.volumeLiter} liter
                  </span>
                </div>
                <input
                  id="sl-volume"
                  type="range"
                  min={params.volumeMin}
                  max={params.volumeMax}
                  step={params.volumeStep}
                  value={inputs.volumeLiter}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, volumeLiter: Number(e.target.value) }))
                  }
                  className="w-full accent-[#0284C7] h-2 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#476577] font-mono">
                  <span>{params.volumeMin} L (Ember)</span>
                  <span>150 L</span>
                  <span>{params.volumeMax} L (Kolam Terpal)</span>
                </div>
              </div>

              {/* Slider Jumlah Benih */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label htmlFor="sl-fish" className="font-semibold text-[#0F2938]">
                    Jumlah Benih Ikan
                  </label>
                  <span className="font-mono font-bold text-[#0284C7] tabular-nums">
                    {inputs.fishCount} ekor
                  </span>
                </div>
                <input
                  id="sl-fish"
                  type="range"
                  min={params.fishMin}
                  max={params.fishMax}
                  step={params.fishStep}
                  value={inputs.fishCount}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, fishCount: Number(e.target.value) }))
                  }
                  className="w-full accent-[#0284C7] h-2 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#476577] font-mono">
                  <span>{params.fishMin} ekor</span>
                  <span>125 ekor</span>
                  <span>{params.fishMax} ekor</span>
                </div>
              </div>

              {/* Slider Takaran Pakan */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label htmlFor="sl-feed" className="font-semibold text-[#0F2938]">
                    Takaran Pakan Harian
                  </label>
                  <span className="font-mono font-bold text-[#0284C7] tabular-nums">
                    {inputs.feedPercent}% bobot/hari
                  </span>
                </div>
                <input
                  id="sl-feed"
                  type="range"
                  min={params.feedMin}
                  max={params.feedMax}
                  step={params.feedStep}
                  value={inputs.feedPercent}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, feedPercent: Number(e.target.value) }))
                  }
                  className="w-full accent-[#0284C7] h-2 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#476577] font-mono">
                  <span>1% (Kurang)</span>
                  <span>3–4% (Ideal)</span>
                  <span>7% (Berlebih)</span>
                </div>
                <p className="text-xs text-[#476577] mt-1">{outputs.feedNote}</p>
              </div>

              {/* Toggle Aerator */}
              <div className="flex items-center justify-between gap-3 bg-white border border-[#CBE0E8] rounded-xl p-3">
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F2938]">Aerator Udara</p>
                    <p className="text-xs text-[#476577]">
                      {inputs.aeratorOn ? 'Aktif (Menyuplai O₂)' : 'Mati (Difusi alami)'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={inputs.aeratorOn}
                  onClick={() =>
                    setInputs((prev) => ({ ...prev, aeratorOn: !prev.aeratorOn }))
                  }
                  className={`px-4 py-2 rounded-lg text-xs font-bold min-h-[40px] transition-colors ${
                    inputs.aeratorOn
                      ? 'bg-[#059669] text-white'
                      : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                  }`}
                >
                  {inputs.aeratorOn ? 'AKTIF' : 'MATI'}
                </button>
              </div>

              {/* Tombol Rekam Data */}
              <button
                type="button"
                onClick={handleRecordData}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white transition-all min-h-[46px] ${
                  recordFlash
                    ? 'bg-[#059669] scale-[0.99]'
                    : 'bg-[#0284C7] hover:bg-[#0369A1]'
                }`}
              >
                <PlusCircle className="w-5 h-5" aria-hidden="true" />
                <span>
                  {recordFlash ? 'Data Berhasil Direkam!' : 'Rekam Data Percobaan ke Tabel'}
                </span>
              </button>
            </div>

            {/* Asumsi Simulasi */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 mb-1.5">
                <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Asumsi &amp; Keterbatasan Simulasi</span>
              </div>
              <ul className="space-y-1 text-xs text-amber-950 list-disc list-inside leading-relaxed">
                {params.assumptions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Rekam Data Simulasi */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F2938]">
              Tabel Rekam Data Percobaan (Data Simulasi)
            </h3>
            <p className="text-xs text-[#476577]">
              Lakukan minimal {params.minRecordsRequired} variasi percobaan (misalnya: padat
              berlebih tanpa aerator, volume diperbesar, dan pakai aerator) untuk dianalisis.
            </p>
          </div>
        </div>

        {records.length === 0 ? (
          <div className="bg-[#F4F9FB] border border-dashed border-[#CBE0E8] rounded-xl p-6 text-center text-sm text-[#476577]">
            Belum ada data terekam. Ubah slider di atas lalu klik{' '}
            <strong>Rekam Data Percobaan ke Tabel</strong>.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
              <thead>
                <tr className="border-b border-[#CBE0E8] text-[#476577]">
                  <th className="py-2.5 px-2 font-semibold">Uji</th>
                  <th className="py-2.5 px-2 font-semibold">Ikan</th>
                  <th className="py-2.5 px-2 font-semibold">Volume</th>
                  <th className="py-2.5 px-2 font-semibold">Benih</th>
                  <th className="py-2.5 px-2 font-semibold">Pakan</th>
                  <th className="py-2.5 px-2 font-semibold">Aerator</th>
                  <th className="py-2.5 px-2 font-semibold">Padat Tebar</th>
                  <th className="py-2.5 px-2 font-semibold">DO</th>
                  <th className="py-2.5 px-2 font-semibold">Amonia</th>
                  <th className="py-2.5 px-2 font-semibold">Status</th>
                  <th className="py-2.5 px-2 font-semibold text-right">Hapus</th>
                </tr>
              </thead>
              <tbody>
                {records.map((rec) => (
                  <tr key={rec.id} className="border-b border-slate-100 hover:bg-[#F4F9FB]">
                    <td className="py-2.5 px-2 font-mono font-bold">#{rec.trialNumber}</td>
                    <td className="py-2.5 px-2">{rec.species === 'lele' ? 'Lele' : 'Nila'}</td>
                    <td className="py-2.5 px-2 font-mono">{rec.volumeLiter} L</td>
                    <td className="py-2.5 px-2 font-mono">{rec.fishCount} ekor</td>
                    <td className="py-2.5 px-2 font-mono">{rec.feedPercent}%</td>
                    <td className="py-2.5 px-2">{rec.aeratorOn ? 'Aktif' : 'Mati'}</td>
                    <td className="py-2.5 px-2 font-mono">{rec.density} ekor/L</td>
                    <td className="py-2.5 px-2 font-mono">{rec.oxygenMgL} mg/L</td>
                    <td className="py-2.5 px-2 font-mono">{rec.ammoniaMgL} mg/L</td>
                    <td className="py-2.5 px-2 font-semibold">
                      {rec.status === 'sehat'
                        ? 'SEHAT'
                        : rec.status === 'waspada'
                          ? 'WASPADA'
                          : 'KRITIS'}
                    </td>
                    <td className="py-2.5 px-2 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(rec.id)}
                        aria-label={`Hapus percobaan nomor ${rec.trialNumber}`}
                        className="p-1.5 text-slate-500 hover:text-red-600 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <BangNilaMascot
        mood={records.length >= params.minRecordsRequired ? 'excited' : 'thinking'}
        message={
          records.length >= params.minRecordsRequired
            ? 'Mantap! Data simulasi kamu sudah cukup. Sekarang tuliskan variabel percobaan dan pengamatanmu sebelum kita olah datanya di Misi 4!'
            : 'Coba bandingkan kondisi ember kecil penuh ikan vs kolam lebih lega atau memakai aerator. Rekam minimal 3 percobaan ya!'
        }
      />

      {/* Isian Variabel & Pengamatan */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-4">
        <h3 className="font-display text-lg font-bold text-[#0F2938]">
          Identifikasi Variabel &amp; Catatan Pengamatan
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="m3-bebas"
              className="block text-sm font-semibold text-[#0F2938] mb-1"
            >
              Variabel Bebas (yang kamu ubah) <span className="text-red-600">*</span>
            </label>
            <input
              id="m3-bebas"
              type="text"
              value={answers.variabelBebas}
              onChange={(e) =>
                onChangeAnswers({ ...answers, variabelBebas: e.target.value })
              }
              placeholder="Contoh: Volume air, jumlah benih, aerator"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] text-sm text-[#0F2938]"
            />
          </div>

          <div>
            <label
              htmlFor="m3-terikat"
              className="block text-sm font-semibold text-[#0F2938] mb-1"
            >
              Variabel Terikat (yang diamati) <span className="text-red-600">*</span>
            </label>
            <input
              id="m3-terikat"
              type="text"
              value={answers.variabelTerikat}
              onChange={(e) =>
                onChangeAnswers({ ...answers, variabelTerikat: e.target.value })
              }
              placeholder="Contoh: Kadar DO, amonia, kesehatan ikan"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] text-sm text-[#0F2938]"
            />
          </div>

          <div>
            <label
              htmlFor="m3-kontrol"
              className="block text-sm font-semibold text-[#0F2938] mb-1"
            >
              Variabel Kontrol (dijaga tetap) <span className="text-red-600">*</span>
            </label>
            <input
              id="m3-kontrol"
              type="text"
              value={answers.variabelKontrol}
              onChange={(e) =>
                onChangeAnswers({ ...answers, variabelKontrol: e.target.value })
              }
              placeholder="Contoh: Suhu air 27 °C dan pH 7,2"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] text-sm text-[#0F2938]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="m3-catatan"
            className="block text-sm font-semibold text-[#0F2938] mb-1"
          >
            Catatan Pengamatan Singkat <span className="text-red-600">*</span>
          </label>
          <textarea
            id="m3-catatan"
            rows={3}
            value={answers.catatanPengamatan}
            onChange={(e) =>
              onChangeAnswers({ ...answers, catatanPengamatan: e.target.value })
            }
            placeholder="Tuliskan perubahan yang kamu lihat saat padat tebar dinaikkan, pakan ditambah, atau aerator dinyalakan..."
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
            <span>Lanjut ke Olah Data (Misi 4)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

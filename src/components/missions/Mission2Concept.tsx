import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, HelpCircle, Fish, Box } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { Mission2Answers } from '../../types';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission2ConceptProps {
  answers: Mission2Answers;
  onChange: (next: Mission2Answers) => void;
  onBack: () => void;
  onComplete: () => void;
  onHintUsed: () => void;
}

type ConceptTab = 'ikan' | 'wadah' | 'air';

export const Mission2Concept: React.FC<Mission2ConceptProps> = ({
  answers,
  onChange,
  onBack,
  onComplete,
  onHintUsed,
}) => {
  const [activeTab, setActiveTab] = useState<ConceptTab>('ikan');
  const [feedbackMsg, setFeedbackMsg] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleSelectOption = (itemId: string, optionKey: string) => {
    onChange({
      ...answers,
      matching: { ...answers.matching, [itemId]: optionKey },
      completedCheck: false,
    });
    setFeedbackMsg(null);
  };

  const handleCheckMatching = () => {
    const items = APP_CONFIG.matchingActivity.items;
    const allFilled = items.every((item) => Boolean(answers.matching[item.id]));
    if (!allFilled) {
      setFeedbackMsg({
        ok: false,
        text: 'Pilih pasangan konsep untuk keempat pernyataan terlebih dahulu.',
      });
      return;
    }

    const wrongItems = items.filter(
      (item) => answers.matching[item.id] !== item.correctKey
    );

    if (wrongItems.length === 0) {
      onChange({ ...answers, completedCheck: true });
      setFeedbackMsg({
        ok: true,
        text: 'Hebat! Keempat kasus kolam berhasil kamu pasangkan dengan konsep ilmiah yang tepat.',
      });
    } else {
      onHintUsed();
      setFeedbackMsg({
        ok: false,
        text: `Ada ${wrongItems.length} pasangan yang masih kurang tepat. Periksa kembali tab Ikan & Faktor Kualitas Air di atas atau buka petunjuk.`,
      });
    }
  };

  const handleNext = () => {
    if (!answers.completedCheck) {
      setFeedbackMsg({
        ok: false,
        text: 'Klik "Periksa Jawaban" dan pastikan semua pasangan konsep sudah benar sebelum masuk ke Lab Maya.',
      });
      return;
    }
    onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#0284C7]">
          Misi 2 · Bekal Pengetahuan Sebelum Eksperimen
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2938]">
          Kenali Ikan Konsumsi, Wadah Lahan Sempit, dan Kualitas Air
        </h2>

        {/* Tab Segmented Controls */}
        <div
          role="tablist"
          aria-label="Materi Konsep Budi Daya"
          className="mt-5 inline-flex flex-wrap gap-1.5 p-1.5 bg-[#E6F2F6] rounded-xl"
        >
          {[
            { id: 'ikan' as const, label: '1. Jenis Ikan Air Tawar' },
            { id: 'wadah' as const, label: '2. Wadah Lahan Sempit' },
            { id: 'air' as const, label: '3. Faktor Kualitas Air' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px] transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-[#0F2938] shadow-xs'
                  : 'text-[#476577] hover:text-[#0F2938]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Jenis Ikan */}
        {activeTab === 'ikan' && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {APP_CONFIG.fishCards.map((fish) => (
              <article
                key={fish.id}
                className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 aspect-4/3 w-full overflow-hidden rounded-lg border border-[#CBE0E8] bg-linear-to-br from-sky-100 via-cyan-50 to-emerald-50">
                    {!failedImages[fish.id] ? (
                      <img
                        src={fish.imageSrc}
                        alt={`Foto ${fish.name}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [fish.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center text-[#0369A1]">
                        <Fish className="w-8 h-8" aria-hidden="true" />
                        <span className="text-xs font-semibold">{fish.name}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F2938]">
                    {fish.name}
                  </h3>
                  <p className="text-xs font-medium text-[#0284C7] mt-0.5">
                    {fish.tagline}
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs text-[#476577]">
                    <p>
                      <strong className="text-[#0F2938]">Kebutuhan O₂:</strong>{' '}
                      {fish.oxygenNeed}
                    </p>
                    <p>
                      <strong className="text-[#0F2938]">Padat Tebar Ideal:</strong>{' '}
                      {fish.idealDensity}
                    </p>
                    <p>
                      <strong className="text-[#0F2938]">Masa Panen:</strong>{' '}
                      {fish.harvestTime}
                    </p>
                    <p>
                      <strong className="text-[#0F2938]">Kebiasaan Makan:</strong>{' '}
                      {fish.feedType}
                    </p>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#0F2938] list-disc list-inside">
                    {fish.facts.map((fact, idx) => (
                      <li key={idx} className="leading-snug">
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tab 2: Jenis Wadah */}
        {activeTab === 'wadah' && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {APP_CONFIG.containerCards.map((container) => (
              <article
                key={container.id}
                className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-5 space-y-2.5"
              >
                <div className="mb-3 aspect-4/3 w-full overflow-hidden rounded-lg border border-[#CBE0E8] bg-linear-to-br from-sky-100 via-cyan-50 to-emerald-50">
                  {!failedImages[container.id] ? (
                    <img
                      src={container.imageSrc}
                      alt={`Foto wadah ${container.name}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [container.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center text-[#0369A1]">
                      <Box className="w-8 h-8" aria-hidden="true" />
                      <span className="text-xs font-semibold">{container.name}</span>
                    </div>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F2938]">
                  {container.name}
                </h3>
                <p className="text-xs font-medium text-[#059669]">
                  Kapasitas: {container.capacity} · {container.costTier}
                </p>
                <p className="text-sm text-[#0F2938]">
                  <strong>Cocok untuk:</strong> {container.bestFor}
                </p>
                <p className="text-sm text-[#0F2938]">
                  <strong>Kelebihan:</strong> {container.pros}
                </p>
                <p className="text-sm text-[#476577]">
                  <strong>Perhatian:</strong> {container.cons}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Tab 3: Kualitas Air */}
        {activeTab === 'air' && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {APP_CONFIG.waterFactors.map((factor, idx) => (
              <article
                key={idx}
                className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-5 space-y-2"
              >
                <h3 className="font-display text-base font-bold text-[#0F2938]">
                  {factor.title}
                </h3>
                <p className="font-mono text-xs bg-white border border-[#CBE0E8] rounded-lg px-3 py-1.5 text-[#0284C7]">
                  {factor.formula}
                </p>
                <p className="text-sm text-[#0F2938] leading-relaxed">
                  {factor.summary}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>

      <BangNilaMascot
        mood="happy"
        message="Sudah membaca ketiga tab di atas? Yuk uji pemahamanmu dengan menjodohkan 4 kasus kolam berikut sebelum kita masuk ke Lab Maya!"
      />

      {/* Aktivitas Menjodohkan */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <h3 className="font-display text-xl font-bold text-[#0F2938]">
            Aktivitas Cek Konsep (Menjodohkan)
          </h3>
          <p className="text-sm text-[#476577] mt-1">
            {APP_CONFIG.matchingActivity.instruction}
          </p>
        </div>

        <div className="space-y-4">
          {APP_CONFIG.matchingActivity.items.map((item, idx) => {
            const selected = answers.matching[item.id] || '';
            const isCorrect =
              answers.completedCheck && selected === item.correctKey;
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-4 transition-colors ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-[#F4F9FB] border-[#CBE0E8]'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <label
                    htmlFor={`match-${item.id}`}
                    className="text-sm font-medium text-[#0F2938] md:max-w-lg"
                  >
                    {idx + 1}. {item.prompt}
                  </label>

                  <select
                    id={`match-${item.id}`}
                    value={selected}
                    onChange={(e) => handleSelectOption(item.id, e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-sm text-[#0F2938] min-h-[44px] focus:outline-2 focus:outline-[#0284C7]"
                  >
                    <option value="">-- Pilih konsep yang sesuai --</option>
                    {APP_CONFIG.matchingActivity.options.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheckMatching}
            className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm min-h-[44px]"
          >
            Periksa Jawaban
          </button>

          <button
            type="button"
            onClick={() => {
              onHintUsed();
              setShowHint((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] min-h-[44px] px-2"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>{showHint ? 'Sembunyikan Petunjuk' : 'Buka Petunjuk'}</span>
          </button>
        </div>

        {showHint && (
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 text-sm text-[#0F2938] space-y-1">
            <p>
              <strong>Petunjuk:</strong> Sisa pakan busuk berkaitan dengan zat beracun{' '}
              <em>amonia</em>; ikan megap-megap di permukaan menandakan kurang{' '}
              <em>oksigen terlarut</em>; 120 benih dalam 60 L berarti{' '}
              <em>padat tebar 2,0 ekor/L</em>; dan keunikan lele adalah organ{' '}
              <em>arborescent</em>.
            </p>
          </div>
        )}

        {feedbackMsg && (
          <div
            role="status"
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
              feedbackMsg.ok
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            {feedbackMsg.ok ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{feedbackMsg.text}</span>
          </div>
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
            <span>Masuk ke Lab Maya (Misi 3)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

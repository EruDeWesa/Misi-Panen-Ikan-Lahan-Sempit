import { useEffect, useState } from 'react';
import { Award, BookOpen, GraduationCap, X } from 'lucide-react';
import { APP_CONFIG } from './config/appConfig';
import { AppState, FontScale, LabRecord } from './types';
import { playTone } from './utils/sound';
import { TopBar } from './components/TopBar';
import { MissionStepper } from './components/MissionStepper';
import { Mission0Intro } from './components/missions/Mission0Intro';
import { Mission1Problem } from './components/missions/Mission1Problem';
import { Mission2Concept } from './components/missions/Mission2Concept';
import { Mission3LabMaya } from './components/missions/Mission3LabMaya';
import { Mission4DataAnalysis } from './components/missions/Mission4DataAnalysis';
import { Mission5DesignSolution } from './components/missions/Mission5DesignSolution';
import { Mission6Reflection } from './components/missions/Mission6Reflection';
import { Mission7Evaluation } from './components/missions/Mission7Evaluation';
import { Mission8RecapPdf } from './components/missions/Mission8RecapPdf';
import { GlossaryModal } from './components/GlossaryModal';

const STORAGE_KEY = 'misi_panen_ikan_lahan_sempit_v1';

function getTodayFormatted(): string {
  return new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function createInitialState(): AppState {
  return {
    currentStep: 0,
    unlockedStep: 0,
    points: 0,
    earnedBadges: [],
    fontScale: 'normal',
    muted: false,
    identity: {
      nama: '',
      kelas: '',
      absen: '',
      sekolah: APP_CONFIG.defaultSchoolName,
      tanggal: getTodayFormatted(),
    },
    mission1: {
      pertanyaanSiswa: '',
      dugaanAwal: '',
    },
    mission2: {
      matching: {},
      completedCheck: false,
    },
    mission3Records: [],
    mission3: {
      variabelBebas: '',
      variabelTerikat: '',
      variabelKontrol: '',
      catatanPengamatan: '',
    },
    mission4: {
      hitungPadatTebar1: '',
      hitungVerified: false,
      polaHasil: '',
    },
    mission5: {
      wadahId: 'terpal_mini',
      ikanId: 'lele',
      jumlahBenih: 100,
      paketPakanId: 'pelet_4kg',
      komponenTambahan: ['kangkung'],
      alasanDesain: '',
      prediksiKeberhasilan: '',
    },
    mission6: {
      kesimpulanHipotesis: '',
      kaitanSehariHari: '',
      refleksiDiri: '',
    },
    mission7: {
      selectedOptions: {},
      submitted: false,
    },
    lastSavedAt: null,
  };
}

function loadSavedState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      identity: { ...base.identity, ...(parsed.identity || {}) },
      mission1: { ...base.mission1, ...(parsed.mission1 || {}) },
      mission2: { ...base.mission2, ...(parsed.mission2 || {}) },
      mission3: { ...base.mission3, ...(parsed.mission3 || {}) },
      mission4: { ...base.mission4, ...(parsed.mission4 || {}) },
      mission5: { ...base.mission5, ...(parsed.mission5 || {}) },
      mission6: { ...base.mission6, ...(parsed.mission6 || {}) },
      mission7: { ...base.mission7, ...(parsed.mission7 || {}) },
      mission3Records: Array.isArray(parsed.mission3Records)
        ? parsed.mission3Records
        : [],
      earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : [],
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadSavedState());
  const [showGlossary, setShowGlossary] = useState(false);
  const [showReferences, setShowReferences] = useState(false);
  const [showDeveloper, setShowDeveloper] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [badgeToast, setBadgeToast] = useState<string | null>(null);

  // Simpan otomatis ke localStorage
  useEffect(() => {
    try {
      const payload: AppState = {
        ...state,
        lastSavedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Abaikan apabila mode privat memblokir localStorage
    }
  }, [state]);

  // Sinkronkan skala huruf ke elemen <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-scale-large', 'font-scale-xl');
    if (state.fontScale === 'large') root.classList.add('font-scale-large');
    if (state.fontScale === 'xl') root.classList.add('font-scale-xl');
  }, [state.fontScale]);

  const cycleFontScale = () => {
    playTone('click', state.muted);
    const order: FontScale[] = ['normal', 'large', 'xl'];
    const nextIdx = (order.indexOf(state.fontScale) + 1) % order.length;
    setState((prev) => ({ ...prev, fontScale: order[nextIdx] }));
  };

  const toggleMute = () => {
    setState((prev) => ({ ...prev, muted: !prev.muted }));
  };

  const completeMission = (missionId: number) => {
    const missionMeta = APP_CONFIG.missions.find((m) => m.id === missionId);
    playTone('success', state.muted);

    setState((prev) => {
      const alreadyEarned = missionMeta
        ? prev.earnedBadges.includes(missionMeta.badge)
        : true;
      const nextBadges =
        missionMeta && !alreadyEarned
          ? [...prev.earnedBadges, missionMeta.badge]
          : prev.earnedBadges;
      const addedPoints =
        missionMeta && !alreadyEarned ? missionMeta.points : 0;
      const nextStep = Math.min(APP_CONFIG.missions.length - 1, missionId + 1);
      const nextUnlocked = Math.max(prev.unlockedStep, nextStep);

      if (missionMeta && !alreadyEarned) {
        setBadgeToast(`Lencana "${missionMeta.badge}" diraih (+${missionMeta.points} poin)!`);
        setTimeout(() => setBadgeToast(null), 3500);
      }

      return {
        ...prev,
        currentStep: nextStep,
        unlockedStep: nextUnlocked,
        points: prev.points + addedPoints,
        earnedBadges: nextBadges,
      };
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStep = (stepId: number) => {
    playTone('click', state.muted);
    setState((prev) => ({ ...prev, currentStep: stepId }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddRecord = (record: LabRecord) => {
    playTone('record', state.muted);
    setState((prev) => ({
      ...prev,
      mission3Records: [...prev.mission3Records, record],
    }));
  };

  const handleDeleteRecord = (id: string) => {
    playTone('click', state.muted);
    setState((prev) => ({
      ...prev,
      mission3Records: prev.mission3Records.filter((r) => r.id !== id),
    }));
  };

  const handleConfirmReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan error storage
    }
    setState(createInitialState());
    setShowResetModal(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F9FB] text-[#0F2938]">
      <TopBar
        fontScale={state.fontScale}
        onCycleFontScale={cycleFontScale}
        muted={state.muted}
        onToggleMute={toggleMute}
        onOpenGlossary={() => setShowGlossary(true)}
        onOpenReferences={() => setShowReferences(true)}
        onRequestReset={() => setShowResetModal(true)}
      />

      {/* Notifikasi Lencana */}
      {badgeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 bg-[#0F2938] text-white px-4 py-3 rounded-xl shadow-lg text-sm font-semibold"
        >
          <Award className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
          <span>{badgeToast}</span>
        </div>
      )}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        <MissionStepper
          currentStep={state.currentStep}
          unlockedStep={state.unlockedStep}
          points={state.points}
          earnedBadgesCount={state.earnedBadges.length}
          onSelectStep={handleSelectStep}
        />

        {state.currentStep === 0 && (
          <Mission0Intro
            identity={state.identity}
            onChangeIdentity={(identity) => setState((p) => ({ ...p, identity }))}
            onComplete={() => completeMission(0)}
          />
        )}

        {state.currentStep === 1 && (
          <Mission1Problem
            answers={state.mission1}
            onChange={(mission1) => setState((p) => ({ ...p, mission1 }))}
            onBack={() => handleSelectStep(0)}
            onComplete={() => completeMission(1)}
            onHintUsed={() => playTone('hint', state.muted)}
          />
        )}

        {state.currentStep === 2 && (
          <Mission2Concept
            answers={state.mission2}
            onChange={(mission2) => setState((p) => ({ ...p, mission2 }))}
            onBack={() => handleSelectStep(1)}
            onComplete={() => completeMission(2)}
            onHintUsed={() => playTone('hint', state.muted)}
          />
        )}

        {state.currentStep === 3 && (
          <Mission3LabMaya
            records={state.mission3Records}
            answers={state.mission3}
            onAddRecord={handleAddRecord}
            onDeleteRecord={handleDeleteRecord}
            onChangeAnswers={(mission3) => setState((p) => ({ ...p, mission3 }))}
            onBack={() => handleSelectStep(2)}
            onComplete={() => completeMission(3)}
          />
        )}

        {state.currentStep === 4 && (
          <Mission4DataAnalysis
            records={state.mission3Records}
            answers={state.mission4}
            onChange={(mission4) => setState((p) => ({ ...p, mission4 }))}
            onBack={() => handleSelectStep(3)}
            onComplete={() => completeMission(4)}
            onHintUsed={() => playTone('hint', state.muted)}
          />
        )}

        {state.currentStep === 5 && (
          <Mission5DesignSolution
            answers={state.mission5}
            onChange={(mission5) => setState((p) => ({ ...p, mission5 }))}
            onBack={() => handleSelectStep(4)}
            onComplete={() => completeMission(5)}
          />
        )}

        {state.currentStep === 6 && (
          <Mission6Reflection
            initialHypothesis={state.mission1.dugaanAwal}
            answers={state.mission6}
            onChange={(mission6) => setState((p) => ({ ...p, mission6 }))}
            onBack={() => handleSelectStep(5)}
            onComplete={() => completeMission(6)}
          />
        )}

        {state.currentStep === 7 && (
          <Mission7Evaluation
            answers={state.mission7}
            onChange={(mission7) => setState((p) => ({ ...p, mission7 }))}
            onBack={() => handleSelectStep(6)}
            onComplete={() => completeMission(7)}
          />
        )}

        {state.currentStep === 8 && (
          <Mission8RecapPdf state={state} onBack={() => handleSelectStep(7)} />
        )}
      </main>

      <footer className="border-t border-[#CBE0E8] bg-white py-4 px-4 sm:px-6 text-xs text-[#476577]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="space-y-0.5">
            <p className="font-medium text-[#0F2938]">
              {APP_CONFIG.appTitle} · {APP_CONFIG.subject} ({APP_CONFIG.gradeLevel})
            </p>
            <p>
              Pengembang: {APP_CONFIG.developer.name} · {APP_CONFIG.developer.school}, Kec.{' '}
              {APP_CONFIG.developer.district}, Kab. {APP_CONFIG.developer.regency}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowGlossary(true)}
              className="hover:text-[#0284C7] underline"
            >
              Kamus Istilah
            </button>
            <button
              type="button"
              onClick={() => setShowReferences(true)}
              className="hover:text-[#0284C7] underline"
            >
              Fakta Sains &amp; Sumber Rujukan
            </button>
            <button
              type="button"
              onClick={() => setShowDeveloper(true)}
              className="hover:text-[#0284C7] underline"
            >
              Profil Pengembang
            </button>
            <a
              href="/misi-panen-ikan-mandiri.html"
              download="Misi_Budidaya_Ikan_Lahan_Sempit_Mandiri.html"
              className="hover:text-[#0284C7] underline"
            >
              Unduh Versi HTML Mandiri
            </a>
          </div>
        </div>
      </footer>

      {/* Modal Kamus Istilah (Glosarium) */}
      <GlossaryModal
        open={showGlossary}
        onClose={() => setShowGlossary(false)}
      />

      {/* Modal Fakta Sains & Sumber Rujukan */}
      {showReferences && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ref-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#CBE0E8] rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                <h2 id="ref-modal-title" className="font-display text-lg font-bold text-[#0F2938]">
                  Fakta Sains &amp; Sumber Rujukan
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowReferences(false)}
                aria-label="Tutup jendela rujukan"
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[#0F2938]">
              <p className="text-[#476577]">
                Seluruh konsep budi daya ikan konsumsi air tawar pada media ini disusun merujuk
                pada sumber resmi berikut:
              </p>
              <ul className="space-y-2 list-disc list-inside">
                {APP_CONFIG.scienceReferences.map((ref, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {ref}
                  </li>
                ))}
              </ul>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950">
                <strong>Catatan Simulasi:</strong> Nilai DO, kadar amonia, dan skor kesehatan di
                Lab Maya merupakan model edukatif yang disederhanakan untuk jenjang SMP Kelas VII
                agar siswa mudah melihat hubungan sebab-akibat antarvariabel.
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowReferences(false)}
                className="px-5 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold min-h-[42px]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Profil Pengembang */}
      {showDeveloper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#CBE0E8] rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                <h2 id="dev-modal-title" className="font-display text-lg font-bold text-[#0F2938]">
                  Identitas Pengembang Media
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowDeveloper(false)}
                aria-label="Tutup jendela profil pengembang"
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-4 space-y-2.5 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                <dt className="text-[#476577]">Nama Pengembang</dt>
                <dd className="font-semibold text-[#0F2938] sm:text-right">
                  {APP_CONFIG.developer.name}
                </dd>
              </div>
              <div className="border-t border-[#CBE0E8]/70 pt-2 flex flex-col sm:flex-row sm:justify-between gap-0.5">
                <dt className="text-[#476577]">Asal Sekolah</dt>
                <dd className="font-semibold text-[#0F2938] sm:text-right">
                  {APP_CONFIG.developer.school}
                </dd>
              </div>
              <div className="border-t border-[#CBE0E8]/70 pt-2 flex flex-col sm:flex-row sm:justify-between gap-0.5">
                <dt className="text-[#476577]">Kecamatan</dt>
                <dd className="font-semibold text-[#0F2938] sm:text-right">
                  {APP_CONFIG.developer.district}
                </dd>
              </div>
              <div className="border-t border-[#CBE0E8]/70 pt-2 flex flex-col sm:flex-row sm:justify-between gap-0.5">
                <dt className="text-[#476577]">Kabupaten</dt>
                <dd className="font-semibold text-[#0F2938] sm:text-right">
                  {APP_CONFIG.developer.regency}
                </dd>
              </div>
            </dl>

            <p className="text-xs text-[#476577] leading-relaxed">
              Media pembelajaran interaktif STEM &amp; Lab Maya untuk mata pelajaran{' '}
              {APP_CONFIG.subject} ({APP_CONFIG.gradeLevel}).
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowDeveloper(false)}
                className="px-5 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold min-h-[42px]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Mulai Ulang */}
      {showResetModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#CBE0E8] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h2 id="reset-modal-title" className="font-display text-lg font-bold text-[#0F2938]">
              Mulai Ulang Misi?
            </h2>
            <p className="text-sm text-[#476577] leading-relaxed">
              Semua jawaban, data rekaman Lab Maya, dan lencana yang sudah kamu kumpulkan di
              perangkat ini akan dihapus dan kembali ke awal (Misi 0).
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2.5 rounded-xl border border-[#CBE0E8] bg-white hover:bg-[#F4F9FB] text-sm font-semibold text-[#0F2938] min-h-[42px]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold min-h-[42px]"
              >
                Ya, Hapus &amp; Mulai Ulang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

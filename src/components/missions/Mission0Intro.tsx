import React, { useState } from 'react';
import { ArrowRight, Target, UserCheck } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { StudentIdentity } from '../../types';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission0IntroProps {
  identity: StudentIdentity;
  onChangeIdentity: (next: StudentIdentity) => void;
  onComplete: () => void;
}

const HERO_IMG_SRC = '/assets/aistudio/Aquaponics_STEM_Garden_Adventure_a4db4a0f.png';

export const Mission0Intro: React.FC<Mission0IntroProps> = ({
  identity,
  onChangeIdentity,
  onComplete,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const handleNext = () => {
    if (!identity.nama.trim() || !identity.kelas.trim() || !identity.absen.trim()) {
      setErrorMsg(
        'Mohon isi Nama Lengkap, Kelas, dan Nomor Absen terlebih dahulu agar hasil belajarmu terekam di LKPD PDF.'
      );
      return;
    }
    setErrorMsg(null);
    onComplete();
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Hero Banner with Opening Visual */}
      <section
        id="mission-0-hero-container"
        aria-labelledby="hero-mission-title"
        className="relative overflow-hidden bg-white bg-[radial-gradient(ellipse_at_top_right,_rgba(14,165,233,0.09),_transparent_60%)] border border-[#CBE0E8] rounded-2xl p-4 sm:p-6 lg:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#0284C7]">
              {APP_CONFIG.subject} · {APP_CONFIG.gradeLevel} · {APP_CONFIG.duration}
            </p>
            <h1
              id="hero-mission-title"
              className="mt-2 font-display font-['Bricolage_Grotesque',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2938] leading-[1.08] tracking-tight text-balance drop-shadow-[0_1px_2px_rgba(15,41,56,0.14)]"
            >
              Misi Panen Ikan{' '}
              <span className="text-[#0284C7]">Lahan Sempit</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#476577] leading-relaxed">
              Selamat datang di petualangan STEM! Lahan belakang sekolah kita sempit dan anggarannya
              terbatas, tetapi kelasmu bertekad membudidayakan ikan konsumsi air tawar hingga siap
              panen bersama. Ayo teliti masalahnya, uji di Lab Maya, olah datanya, dan rancang kolam
              terbaik!
            </p>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#CBE0E8] bg-gradient-to-br from-sky-100 via-cyan-50 to-emerald-50 shadow-xs">
              {!heroImgError ? (
                <img
                  src={HERO_IMG_SRC}
                  alt="Ilustrasi pembuka petualangan STEM budi daya ikan kolam terpal mini dan ember akuaponik di halaman sekolah bersama Kapten Bio"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                />
              ) : (
                <svg
                  viewBox="0 0 640 360"
                  role="img"
                  aria-label="Ilustrasi akuatik budi daya ikan lahan sempit dengan kolam terpal mini dan ember akuaponik"
                  className="w-full h-full"
                >
                  <defs>
                    <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E0F2FE" />
                      <stop offset="100%" stopColor="#F0FDF4" />
                    </linearGradient>
                    <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#0284C7" />
                    </linearGradient>
                  </defs>
                  <rect width="640" height="360" fill="url(#hero-sky)" />
                  <ellipse cx="320" cy="305" rx="250" ry="26" fill="#CBD5E1" opacity="0.4" />
                  {/* Kolam terpal mini */}
                  <rect x="86" y="155" width="290" height="142" rx="14" fill="#0369A1" stroke="#0F2938" strokeWidth="3" />
                  <rect x="98" y="166" width="266" height="118" rx="8" fill="url(#hero-water)" />
                  <path d="M104 196 Q165 186 226 196 T358 196" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                  {/* Ikan 1 & 2 */}
                  <g transform="translate(155, 222)">
                    <ellipse cx="26" cy="14" rx="24" ry="12" fill="#0F172A" />
                    <polygon points="48,14 64,4 64,24" fill="#334155" />
                    <circle cx="12" cy="12" r="2.5" fill="#FFFFFF" />
                  </g>
                  <g transform="translate(245, 240)">
                    <ellipse cx="24" cy="13" rx="22" ry="11" fill="#F97316" />
                    <polygon points="44,13 58,4 58,22" fill="#EA580C" />
                    <circle cx="12" cy="11" r="2.3" fill="#FFFFFF" />
                  </g>
                  {/* Gelembung DO */}
                  <circle cx="326" cy="212" r="5" fill="#FFFFFF" opacity="0.75" />
                  <circle cx="334" cy="194" r="4" fill="#FFFFFF" opacity="0.65" />
                  <circle cx="322" cy="178" r="3" fill="#FFFFFF" opacity="0.6" />
                  {/* Ember Akuaponik */}
                  <rect x="424" y="168" width="124" height="130" rx="12" fill="#0284C7" stroke="#0F2938" strokeWidth="3" />
                  <rect x="418" y="156" width="136" height="18" rx="6" fill="#0EA5E9" stroke="#0F2938" strokeWidth="2.5" />
                  {/* Tanaman kangkung di atas ember */}
                  <path d="M460 156 C446 122 436 105 456 92 C474 108 476 130 472 156 Z" fill="#10B981" stroke="#065F46" strokeWidth="2" />
                  <path d="M486 156 C482 112 490 86 508 82 C516 108 504 134 498 156 Z" fill="#059669" stroke="#065F46" strokeWidth="2" />
                  <path d="M508 156 C524 128 538 112 522 98 C504 108 498 130 500 156 Z" fill="#34D399" stroke="#065F46" strokeWidth="2" />
                </svg>
              )}
            </div>
          </div>
        </div>

        {/* 3 Tujuan Pembelajaran */}
        <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-[#CBE0E8]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0F2938] mb-3.5">
            <Target className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
            <span className="font-display text-base">Tujuan Pembelajaran yang Akan Kamu Capai</span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
            {APP_CONFIG.learningObjectives.map((obj, idx) => (
              <li
                key={idx}
                className="bg-[#F4F9FB] rounded-xl p-3.5 sm:p-4 text-sm text-[#0F2938] leading-relaxed"
              >
                <span className="font-display font-extrabold text-sm text-[#0284C7] block mb-1">
                  0{idx + 1}.
                </span>
                {obj}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BangNilaMascot
        mood="happy"
        message="Halo! Aku Kapten Bio, pembudi daya muda yang suka bereksperimen. Sebelum kita mulai menyelidiki kolam virtual, kenalkan dirimu dulu ya supaya catatan dan lencana misimu tersimpan!"
      />

      {/* Identitas Siswa */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-4 sm:p-6 lg:p-8">
        <div className="flex items-center gap-2 mb-4">
          <UserCheck className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2938]">
            Identitas Peserta Didik
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="id-nama"
              className="block text-sm font-semibold text-[#0F2938] mb-1.5"
            >
              Nama Lengkap <span className="text-red-600">*</span>
            </label>
            <input
              id="id-nama"
              type="text"
              value={identity.nama}
              onChange={(e) => onChangeIdentity({ ...identity, nama: e.target.value })}
              placeholder="Contoh: Raka Pratama"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-[#0F2938] focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="id-kelas"
                className="block text-sm font-semibold text-[#0F2938] mb-1.5"
              >
                Kelas <span className="text-red-600">*</span>
              </label>
              <input
                id="id-kelas"
                type="text"
                value={identity.kelas}
                onChange={(e) => onChangeIdentity({ ...identity, kelas: e.target.value })}
                placeholder="Contoh: VII-B"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-[#0F2938] focus:outline-2 focus:outline-[#0284C7]"
              />
            </div>

            <div>
              <label
                htmlFor="id-absen"
                className="block text-sm font-semibold text-[#0F2938] mb-1.5"
              >
                No. Absen <span className="text-red-600">*</span>
              </label>
              <input
                id="id-absen"
                type="text"
                value={identity.absen}
                onChange={(e) => onChangeIdentity({ ...identity, absen: e.target.value })}
                placeholder="Contoh: 14"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-[#0F2938] focus:outline-2 focus:outline-[#0284C7]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="id-sekolah"
              className="block text-sm font-semibold text-[#0F2938] mb-1.5"
            >
              Nama Sekolah
            </label>
            <input
              id="id-sekolah"
              type="text"
              value={identity.sekolah}
              onChange={(e) => onChangeIdentity({ ...identity, sekolah: e.target.value })}
              placeholder={APP_CONFIG.defaultSchoolName}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-[#0F2938] focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>

          <div>
            <label
              htmlFor="id-tanggal"
              className="block text-sm font-semibold text-[#0F2938] mb-1.5"
            >
              Tanggal Pengerjaan
            </label>
            <input
              id="id-tanggal"
              type="text"
              value={identity.tanggal}
              readOnly
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBE0E8] bg-[#F4F9FB] text-[#476577] cursor-default"
            />
          </div>
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="mt-4 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
          >
            {errorMsg}
          </p>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            <span>Mulai Misi 1</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

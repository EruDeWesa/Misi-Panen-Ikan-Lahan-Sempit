import React, { useState } from 'react';
import { ArrowRight, Fish, Target, UserCheck } from 'lucide-react';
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
    <div className="space-y-6">
      {/* Hero Banner with Opening Visual */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#0284C7]">
              {APP_CONFIG.subject} · {APP_CONFIG.gradeLevel} · {APP_CONFIG.duration}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#0F2938] leading-[1.1] tracking-tight text-balance">
              Misi Panen Ikan{' '}
              <span className="text-[#0284C7]">Lahan Sempit</span>
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-[#476577] leading-relaxed">
              Selamat datang di petualangan STEM! Lahan belakang sekolah kita sempit dan anggarannya
              terbatas, tetapi kelasmu bertekad membudidayakan ikan konsumsi air tawar hingga siap
              panen bersama. Ayo teliti masalahnya, uji di Lab Maya, olah datanya, dan rancang kolam
              terbaik!
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#CBE0E8] bg-gradient-to-br from-sky-100 via-cyan-50 to-emerald-50">
              {!heroImgError ? (
                <img
                  src={HERO_IMG_SRC}
                  alt="Ilustrasi pembuka petualangan STEM budi daya ikan kolam terpal mini dan ember akuaponik di halaman sekolah bersama Kapten Bio"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#0F2938]">
                  <Fish className="w-12 h-12 text-[#0284C7]" aria-hidden="true" />
                  <p className="mt-2 font-display text-lg font-bold">
                    {APP_CONFIG.appTitle}
                  </p>
                  <p className="text-xs text-[#476577]">
                    Simulasi Lab Maya Budi Daya Ikan Air Tawar
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3 Tujuan Pembelajaran */}
        <div className="mt-6 pt-6 border-t border-[#CBE0E8]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0F2938] mb-3.5">
            <Target className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
            <span className="font-display text-base">Tujuan Pembelajaran yang Akan Kamu Capai</span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {APP_CONFIG.learningObjectives.map((obj, idx) => (
              <li
                key={idx}
                className="bg-[#F4F9FB] rounded-xl p-4 text-sm text-[#0F2938] leading-relaxed"
              >
                <span className="font-display font-extrabold text-sm text-[#0284C7] block mb-1">
                  0{idx + 1}.
                </span>
                {obj}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <BangNilaMascot
        mood="happy"
        message="Halo! Aku Kapten Bio, pembudi daya muda yang suka bereksperimen. Sebelum kita mulai menyelidiki kolam virtual, kenalkan dirimu dulu ya supaya catatan dan lencana misimu tersimpan!"
      />

      {/* Identitas Siswa */}
      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-4">
          <UserCheck className="w-5 h-5 text-[#059669]" aria-hidden="true" />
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
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            <span>Mulai Misi 1</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

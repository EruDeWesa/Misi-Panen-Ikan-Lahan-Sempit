import React, { useState } from 'react';
import { Fish } from 'lucide-react';

export type MascotMood = 'happy' | 'thinking' | 'excited' | 'warning';

interface BangNilaMascotProps {
  mood?: MascotMood;
  message: string;
  title?: string;
}

const MASCOT_IMG_SRC = '/assets/aistudio/Aquaculture_Learning_Mascot_with_Tablet_71bf8004.png';

export const BangNilaMascot: React.FC<BangNilaMascotProps> = ({
  mood = 'happy',
  message,
  title = 'Kapten Bio',
}) => {
  const [imgError, setImgError] = useState(false);

  const accentBg =
    mood === 'warning'
      ? 'bg-amber-50 border-amber-300'
      : mood === 'excited'
        ? 'bg-emerald-50 border-emerald-300'
        : 'bg-sky-50 border-sky-200';

  const frameBorder =
    mood === 'warning'
      ? 'border-amber-200'
      : mood === 'excited'
        ? 'border-emerald-200'
        : 'border-sky-200';

  return (
    <div
      className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border p-4 ${accentBg} transition-colors`}
      role="region"
      aria-label={`Pesan dari ${title}`}
    >
      <div
        className={`shrink-0 flex items-center justify-center w-22 h-24 sm:w-24 sm:h-26 rounded-xl bg-white border ${frameBorder} overflow-hidden p-1`}
      >
        {!imgError ? (
          <img
            src={MASCOT_IMG_SRC}
            alt="Maskot Kapten Bio membawa tablet pembelajaran budi daya ikan"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-sky-50 text-[#0284C7] rounded-lg">
            <Fish className="w-8 h-8" aria-hidden="true" />
            <span className="text-[11px] font-bold mt-1">Kapten Bio</span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-display text-xs sm:text-sm font-bold text-sky-900 tracking-tight">
          {title} · Pembudi Daya Muda
        </p>
        <p className="mt-1 text-sm sm:text-base text-[#0F2938] leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
};

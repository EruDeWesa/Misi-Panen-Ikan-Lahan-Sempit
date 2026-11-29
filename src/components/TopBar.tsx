import React from 'react';
import { FontScale } from '../types';
import {
  Icon3DFontSize,
  Icon3DGlossary,
  Icon3DReset,
  Icon3DScience,
  Icon3DSound,
} from './Game3DIcons';

interface TopBarProps {
  fontScale: FontScale;
  onCycleFontScale: () => void;
  muted: boolean;
  onToggleMute: () => void;
  onOpenGlossary: () => void;
  onOpenReferences: () => void;
  onRequestReset: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  fontScale,
  onCycleFontScale,
  muted,
  onToggleMute,
  onOpenGlossary,
  onOpenReferences,
  onRequestReset,
}) => {
  const fontLabel =
    fontScale === 'normal'
      ? 'Huruf: Normal'
      : fontScale === 'large'
        ? 'Huruf: Besar'
        : 'Huruf: Ekstra';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#CBE0E8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0F2938] whitespace-nowrap shrink-0">
          Misi Budidaya Ikan
        </span>

        {/* Zone 2: Clean Text Links / Controls with 3D Game Icons */}
        <nav
          aria-label="Pengaturan aksesibilitas dan rujukan"
          className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-[#476577] overflow-x-auto"
        >
          <button
            type="button"
            onClick={onOpenGlossary}
            className="inline-flex items-center gap-1.5 hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded px-1"
          >
            <Icon3DGlossary className="w-6 h-6 shrink-0" />
            <span>Kamus Istilah</span>
          </button>

          <button
            type="button"
            onClick={onOpenReferences}
            className="inline-flex items-center gap-1.5 hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded px-1"
          >
            <Icon3DScience className="w-6 h-6 shrink-0" />
            <span>Fakta Sains</span>
          </button>

          <button
            type="button"
            onClick={onCycleFontScale}
            className="inline-flex items-center gap-1.5 hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded px-1"
            aria-label={`Ubah ukuran huruf, saat ini ${fontLabel}`}
          >
            <Icon3DFontSize className="w-6 h-6 shrink-0" />
            <span className="hidden sm:inline">{fontLabel}</span>
            <span className="sm:hidden">A+</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex items-center gap-1.5 hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded px-1"
            aria-label={muted ? 'Aktifkan suara efek' : 'Bisukan suara efek'}
          >
            <Icon3DSound className="w-6 h-6 shrink-0" muted={muted} />
            <span className="hidden sm:inline">{muted ? 'Suara Mati' : 'Suara Aktif'}</span>
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F2938] bg-[#E6F2F6] hover:bg-[#d5eaf2] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            <Icon3DReset className="w-5 h-5 shrink-0" />
            <span>Mulai Ulang</span>
          </button>
        </div>
      </div>
    </header>
  );
};

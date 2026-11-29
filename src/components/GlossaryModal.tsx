import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

interface GlossaryModalProps {
  open: boolean;
  onClose: () => void;
}

type CategoryFilter = 'Semua' | 'Kualitas Air' | 'Alat & Sistem' | 'Biologi & Lab';

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Semua');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APP_CONFIG.glossaryTerms.filter((item) => {
      const matchCat = category === 'Semua' || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
    >
      <div className="bg-white border border-[#CBE0E8] rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#CBE0E8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BookMarked className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
            <div>
              <h2
                id="glossary-modal-title"
                className="font-display text-lg font-bold text-[#0F2938]"
              >
                Kamus Istilah &amp; Singkatan
              </h2>
              <p className="text-xs text-[#476577]">
                Panduan arti istilah ilmiah selama mengerjakan misi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup kamus istilah"
            className="p-2 rounded-lg hover:bg-slate-100 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Pencarian & Filter Kategori */}
        <div className="px-6 py-3 bg-[#F4F9FB] border-b border-[#CBE0E8] space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#476577] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="glossary-search" className="sr-only">
              Cari istilah atau singkatan
            </label>
            <input
              id="glossary-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari istilah (contoh: DO, pH, amonia, aerator)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#CBE0E8] bg-white text-sm text-[#0F2938] focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori istilah"
            className="flex flex-wrap gap-1.5"
          >
            {(['Semua', 'Kualitas Air', 'Alat & Sistem', 'Biologi & Lab'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap min-h-[36px] transition-colors ${
                    category === cat
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-white border border-[#CBE0E8] text-[#476577] hover:text-[#0F2938]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* Daftar Istilah */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {filteredTerms.length === 0 ? (
            <p className="text-sm text-[#476577] text-center py-8">
              Istilah &ldquo;{query}&rdquo; tidak ditemukan. Coba kata kunci lain seperti{' '}
              <strong>DO</strong>, <strong>pH</strong>, atau <strong>amonia</strong>.
            </p>
          ) : (
            filteredTerms.map((item) => (
              <article
                key={item.term}
                className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#0F2938]">
                    {item.term}
                  </h3>
                  <span className="text-xs text-[#476577]">
                    {item.category} · {item.fullName}
                  </span>
                </div>
                <p className="text-sm text-[#0F2938] leading-relaxed">{item.meaning}</p>
                {item.idealRange && (
                  <p className="font-mono text-xs text-[#0284C7] pt-0.5 tabular-nums">
                    Acuan: {item.idealRange}
                  </p>
                )}
              </article>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#CBE0E8] bg-white flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold min-h-[42px]"
          >
            Tutup Kamus
          </button>
        </div>
      </div>
    </div>
  );
};

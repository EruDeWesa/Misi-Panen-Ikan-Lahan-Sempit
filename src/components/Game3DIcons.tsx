import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Kumpulan ikon bergaya 3D game kasual/edukasi dengan gradasi volumetrik,
 * efek bevel kedalaman, kilau spekular, dan bayangan halus.
 */
export const Icon3DGlossary: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    aria-hidden="true"
    style={{ filter: 'drop-shadow(0 2px 3px rgba(15, 41, 56, 0.22))' }}
  >
    <defs>
      <linearGradient id="g3d-book-spine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#075985" />
      </linearGradient>
      <linearGradient id="g3d-book-cover" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="55%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
      <linearGradient id="g3d-book-pages" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
      <linearGradient id="g3d-book-ribbon" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Bayangan alas buku */}
    <ellipse cx="18.5" cy="31.5" rx="11" ry="2.2" fill="#0F2938" opacity="0.16" />
    {/* Blok halaman bawah (kedalaman 3D) */}
    <path d="M7 25.5 L27 25.5 L29.5 28.5 C29.5 29.8 28.5 30.8 27 30.8 L9 30.8 C7.3 30.8 6 29.5 6 27.8 Z" fill="url(#g3d-book-pages)" stroke="#0369A1" strokeWidth="1" />
    {/* Punggung buku */}
    <path d="M6 8.5 C6 6.5 7.5 5 9.5 5 L12 5 L12 30.8 L9 30.8 C7.3 30.8 6 29.5 6 27.8 Z" fill="url(#g3d-book-spine)" />
    {/* Sampul depan 3D mengilap */}
    <rect x="9.5" y="4.5" width="20" height="22" rx="3.5" fill="url(#g3d-book-cover)" stroke="#075985" strokeWidth="1" />
    {/* Kilau spekular sampul */}
    <path d="M12 7 L26.5 7 C27.3 7 28 7.7 28 8.5 L28 11 C22 10.5 16 12.5 11.5 15 L11.5 8.5 C11.5 7.7 11.7 7 12 7 Z" fill="#FFFFFF" opacity="0.32" />
    {/* Pita pembatas emas 3D */}
    <path d="M22.5 5 L26.5 5 L26.5 17.5 L24.5 15.3 L22.5 17.5 Z" fill="url(#g3d-book-ribbon)" stroke="#B45309" strokeWidth="0.7" />
    {/* Huruf A-Z timbul di sampul */}
    <rect x="13" y="13" width="7.5" height="2" rx="1" fill="#FFFFFF" opacity="0.92" />
    <rect x="13" y="17" width="11" height="2" rx="1" fill="#E0F2FE" opacity="0.88" />
    <rect x="13" y="21" width="8.5" height="1.8" rx="0.9" fill="#BAE6FD" opacity="0.82" />
  </svg>
);

export const Icon3DScience: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    aria-hidden="true"
    style={{ filter: 'drop-shadow(0 2px 3px rgba(15, 41, 56, 0.22))' }}
  >
    <defs>
      <linearGradient id="g3d-flask-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F0F9FF" />
        <stop offset="60%" stopColor="#BAE6FD" />
        <stop offset="100%" stopColor="#7DD3FC" />
      </linearGradient>
      <linearGradient id="g3d-flask-liquid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#34D399" />
        <stop offset="55%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="g3d-flask-rim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#E0F2FE" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    {/* Bayangan labu */}
    <ellipse cx="18" cy="32" rx="10" ry="2.2" fill="#0F2938" opacity="0.16" />
    {/* Badan kaca Erlenmeyer */}
    <path
      d="M14 7.5 L22 7.5 L22 13.8 L29 26.2 C30.1 28.1 28.7 30.5 26.5 30.5 L9.5 30.5 C7.3 30.5 5.9 28.1 7 26.2 L14 13.8 Z"
      fill="url(#g3d-flask-glass)"
      stroke="#0284C7"
      strokeWidth="1.1"
    />
    {/* Cairan sains 3D hijau zamrud */}
    <path
      d="M11.6 19.6 Q18 17.8 24.4 19.6 L28.1 26.1 C28.8 27.4 27.9 29.2 26.3 29.2 L9.7 29.2 C8.1 29.2 7.2 27.4 7.9 26.1 Z"
      fill="url(#g3d-flask-liquid)"
    />
    {/* Permukaan elips cairan 3D */}
    <ellipse cx="18" cy="19.5" rx="6.5" ry="1.8" fill="#6EE7B7" opacity="0.9" />
    {/* Bibir corong atas 3D */}
    <rect x="12.5" y="5" width="11" height="3.2" rx="1.6" fill="url(#g3d-flask-rim)" stroke="#0369A1" strokeWidth="0.9" />
    {/* Gelembung 3D berkilau */}
    <circle cx="15" cy="24.5" r="1.8" fill="#A7F3D0" />
    <circle cx="21" cy="25.8" r="1.3" fill="#D1FAE5" />
    <circle cx="18.2" cy="14.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
    {/* Kilau kaca kiri */}
    <path d="M15.4 9.5 L15.4 14 L10.2 24.5" fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" opacity="0.72" />
  </svg>
);

export const Icon3DFontSize: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    aria-hidden="true"
    style={{ filter: 'drop-shadow(0 2px 3px rgba(15, 41, 56, 0.22))' }}
  >
    <defs>
      <linearGradient id="g3d-tile-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#818CF8" />
        <stop offset="55%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#3730A3" />
      </linearGradient>
      <linearGradient id="g3d-tile-base" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#312E81" />
        <stop offset="100%" stopColor="#1E1B4B" />
      </linearGradient>
    </defs>
    {/* Bayangan ubin */}
    <ellipse cx="18" cy="32" rx="11.5" ry="2.2" fill="#0F2938" opacity="0.18" />
    {/* Ketebalan blok 3D bawah */}
    <rect x="5" y="9" width="26" height="22" rx="6" fill="url(#g3d-tile-base)" />
    {/* Permukaan ubin depan 3D */}
    <rect x="5" y="5" width="26" height="23" rx="6" fill="url(#g3d-tile-top)" stroke="#312E81" strokeWidth="0.9" />
    {/* Kilau bevel atas */}
    <path d="M9 6.5 L27 6.5 C28.5 6.5 29.5 7.5 29.5 9 L29.5 11.5 C23 11 14 12.5 6.5 15 L6.5 9 C6.5 7.5 7.5 6.5 9 6.5 Z" fill="#FFFFFF" opacity="0.26" />
    {/* Huruf A+ timbul 3D */}
    <text
      x="14.5"
      y="21.5"
      textAnchor="middle"
      fill="#1E1B4B"
      fontSize="14.5"
      fontWeight="900"
      fontFamily="system-ui, sans-serif"
      opacity="0.4"
    >
      A
    </text>
    <text
      x="14.2"
      y="20.6"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="14.5"
      fontWeight="900"
      fontFamily="system-ui, sans-serif"
    >
      A
    </text>
    <path d="M24.2 12.2 L24.2 17.8 M21.4 15 L27 15" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const Icon3DSound: React.FC<IconProps & { muted?: boolean }> = ({
  className = 'w-6 h-6',
  muted = false,
}) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    aria-hidden="true"
    style={{ filter: 'drop-shadow(0 2px 3px rgba(15, 41, 56, 0.22))' }}
  >
    <defs>
      <linearGradient id="g3d-spk-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="60%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#075985" />
      </linearGradient>
      <linearGradient id="g3d-spk-muted" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
    </defs>
    <ellipse cx="16" cy="31.5" rx="9" ry="2" fill="#0F2938" opacity="0.16" />
    {/* Badan speaker 3D */}
    <path
      d="M6 14.5 C6 13.4 6.9 12.5 8 12.5 L12.5 12.5 L20.5 6.8 C21.6 6 23 6.8 23 8.1 L23 27.9 C23 29.2 21.6 30 20.5 29.2 L12.5 23.5 L8 23.5 C6.9 23.5 6 22.6 6 21.5 Z"
      fill={muted ? 'url(#g3d-spk-muted)' : 'url(#g3d-spk-body)'}
      stroke={muted ? '#334155' : '#075985'}
      strokeWidth="1"
    />
    <path d="M7.5 14 L12.5 14 L19.5 9.2 L19.5 13 C15 14 11 16 7.5 18 Z" fill="#FFFFFF" opacity="0.28" />
    {muted ? (
      <g>
        <circle cx="27" cy="24" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />
        <path d="M24.8 21.8 L29.2 26.2 M29.2 21.8 L24.8 26.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </g>
    ) : (
      <g fill="none" strokeLinecap="round">
        <path d="M25.5 13.5 C27.2 15.5 27.2 20.5 25.5 22.5" stroke="#10B981" strokeWidth="2.4" />
        <path d="M28.5 10.5 C31.5 14 31.5 22 28.5 25.5" stroke="#34D399" strokeWidth="2.4" />
      </g>
    )}
  </svg>
);

export const Icon3DReset: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    aria-hidden="true"
    style={{ filter: 'drop-shadow(0 1.5px 2px rgba(15, 41, 56, 0.18))' }}
  >
    <defs>
      <linearGradient id="g3d-reset-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    <circle cx="18" cy="19.5" r="13" fill="#B45309" />
    <circle cx="18" cy="17.5" r="13" fill="url(#g3d-reset-bg)" stroke="#92400E" strokeWidth="0.9" />
    <path d="M9 12 C11.5 8 15.5 6.5 20 6.8 C15 8.5 11.5 11.5 9.5 15.5 Z" fill="#FFFFFF" opacity="0.3" />
    <path
      d="M23.5 13.5 C21.8 11.3 19 10.2 16 10.8 C12.4 11.5 10.2 15 11 18.6 C11.8 22.2 15.4 24.4 19 23.6 C21.8 23 23.8 20.8 24.3 18.2"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <polygon points="24.5,9.5 25.8,15.5 19.8,14.8" fill="#FFFFFF" />
  </svg>
);

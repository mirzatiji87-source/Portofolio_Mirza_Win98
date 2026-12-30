import React from 'react';

// Ikon SVG gaya Windows 98 buatan sendiri — tanpa file gambar eksternal.
// Nama yang dipakai: fast-cv, projects, skills, terminal, about, contact,
// media-player, win98-flag, avatar, clippy.

interface RetroIconProps {
  name: string;
  size?: number;
  animate?: boolean;
  className?: string;
}

function Frame({ size, className, children }: { size: number; className?: string; children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      style={{ imageRendering: 'pixelated', flexShrink: 0 }}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function renderIcon(name: string): React.ReactNode {
  switch (name) {
    case 'win98-flag':
      return (
        <>
          <path d="M3 5 L14 3.5 L14 13 L3 14.5 Z" fill="#ff0000" stroke="#000" strokeWidth="0.7" />
          <path d="M16 3.3 L29 1.8 L29 12.3 L16 13.2 Z" fill="#00a000" stroke="#000" strokeWidth="0.7" />
          <path d="M3 17 L14 15.8 L14 25.5 L3 27 Z" fill="#0000ff" stroke="#000" strokeWidth="0.7" />
          <path d="M16 15.7 L29 14.8 L29 25 L16 25.8 Z" fill="#ffff00" stroke="#000" strokeWidth="0.7" />
        </>
      );
    case 'fast-cv':
      return (
        <>
          <path d="M8 2 h11 l6 6 v22 H8 Z" fill="#ffffff" stroke="#000" />
          <path d="M19 2 v6 h6" fill="#c0c0c0" stroke="#000" />
          <rect x="11" y="12" width="11" height="2" fill="#000080" />
          <rect x="11" y="16" width="11" height="1.6" fill="#808080" />
          <rect x="11" y="19.5" width="11" height="1.6" fill="#808080" />
          <rect x="11" y="23" width="7" height="1.6" fill="#808080" />
        </>
      );
    case 'projects':
      return (
        <>
          <path d="M2 8 a2 2 0 0 1 2-2 h8 l3 3 h13 a2 2 0 0 1 2 2 v3 H2 Z" fill="#ffe680" stroke="#000" />
          <path d="M2 14 h28 l-2.5 14 H4.5 Z" fill="#ffcf40" stroke="#000" />
          <rect x="6" y="18" width="20" height="2" fill="#fff2b0" />
        </>
      );
    case 'skills':
      return (
        <>
          <rect x="3" y="4" width="26" height="19" fill="#c0c0c0" stroke="#000" />
          <rect x="6" y="7" width="20" height="13" fill="#000080" />
          <rect x="8" y="9" width="7" height="2" fill="#00ff80" />
          <rect x="8" y="13" width="11" height="2" fill="#ffff00" />
          <rect x="8" y="17" width="5" height="2" fill="#00c0ff" />
          <path d="M12 23 h8 l2 4 H10 Z" fill="#c0c0c0" stroke="#000" />
          <rect x="7" y="27" width="18" height="2.5" fill="#c0c0c0" stroke="#000" />
        </>
      );
    case 'terminal':
      return (
        <>
          <rect x="2" y="4" width="28" height="24" fill="#000" stroke="#c0c0c0" strokeWidth="1.5" />
          <path d="M6 10 l6 4 -6 4" fill="none" stroke="#00ff00" strokeWidth="2.4" />
          <rect x="15" y="17" width="9" height="2.6" fill="#00ff00" />
        </>
      );
    case 'about':
      return (
        <>
          <rect x="7" y="2" width="18" height="28" fill="#ffffe1" stroke="#000" />
          <rect x="7" y="2" width="18" height="5" fill="#000080" />
          <rect x="10" y="11" width="12" height="1.8" fill="#404040" />
          <rect x="10" y="15" width="12" height="1.8" fill="#808080" />
          <rect x="10" y="19" width="9" height="1.8" fill="#808080" />
          <rect x="10" y="23" width="11" height="1.8" fill="#808080" />
        </>
      );
    case 'contact':
      return (
        <>
          <rect x="2" y="7" width="28" height="18" fill="#ffffff" stroke="#000" />
          <path d="M2 8 L16 19 L30 8" fill="none" stroke="#000080" strokeWidth="2" />
          <rect x="22" y="3" width="8" height="7" fill="#ffff00" stroke="#000" strokeWidth="0.7" />
        </>
      );
    case 'media-player':
      return (
        <>
          <circle cx="16" cy="16" r="13" fill="#202020" stroke="#000" />
          <circle cx="16" cy="16" r="9" fill="none" stroke="#404040" strokeWidth="1.4" />
          <circle cx="16" cy="16" r="5" fill="#c00000" stroke="#000" strokeWidth="0.7" />
          <circle cx="16" cy="16" r="1.6" fill="#fff" />
          <path d="M22 6 a13 13 0 0 1 5 7" fill="none" stroke="#a0e0ff" strokeWidth="2" />
        </>
      );
    case 'avatar':
      return (
        <>
          <rect x="3" y="3" width="26" height="26" fill="#008080" stroke="#000" />
          <circle cx="16" cy="12" r="5.5" fill="#ffcf9e" stroke="#000" strokeWidth="0.7" />
          <path d="M10.5 11 a5.5 5.5 0 0 1 11 0 l0 -1.5 a5.5 4 0 0 0 -11 0 Z" fill="#202020" />
          <path d="M6 29 a10 8 0 0 1 20 0 Z" fill="#000080" stroke="#000" strokeWidth="0.7" />
        </>
      );
    case 'clippy':
      return (
        <>
          <path
            d="M21 4 a6 6 0 0 1 6 6 v12 a7 7 0 0 1 -14 0 V10 a4.5 4.5 0 0 1 9 0 v11"
            fill="none"
            stroke="#808080"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="17" cy="9" r="3.4" fill="#fff" stroke="#000" strokeWidth="0.8" />
          <circle cx="24" cy="9" r="3.4" fill="#fff" stroke="#000" strokeWidth="0.8" />
          <circle cx="17.8" cy="9.6" r="1.4" fill="#000" />
          <circle cx="24.8" cy="9.6" r="1.4" fill="#000" />
        </>
      );
    default:
      return (
        <>
          <rect x="5" y="5" width="22" height="22" fill="#c0c0c0" stroke="#000" />
          <rect x="5" y="5" width="22" height="5" fill="#000080" />
          <rect x="9" y="14" width="14" height="2" fill="#404040" />
          <rect x="9" y="18" width="10" height="2" fill="#808080" />
        </>
      );
  }
}

export const RetroIcon: React.FC<RetroIconProps> = ({ name, size = 32, animate = false, className }) => (
  <span
    className={className}
    style={{
      display: 'inline-flex',
      animation: animate ? 'clippy-bob 0.9s ease-in-out infinite alternate' : undefined,
    }}
  >
    <Frame size={size}>{renderIcon(name)}</Frame>
    <style>{`@keyframes clippy-bob { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-2px) rotate(2deg); } }`}</style>
  </span>
);

export default RetroIcon;

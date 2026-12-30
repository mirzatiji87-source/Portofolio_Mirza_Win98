import React, { useState } from 'react';
import { Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { RetroIcon } from './RetroIcon';
import { soundFx } from '../utils/soundEffects';

interface LogoModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
}

const PALETTE = [
  { hex: '#008080', label: 'Teal Desktop' },
  { hex: '#000080', label: 'Navy Title Bar' },
  { hex: '#c0c0c0', label: 'Window Gray' },
  { hex: '#ffffe1', label: 'Tooltip Cream' },
  { hex: '#ff0000', label: 'Flag Red' },
  { hex: '#00a000', label: 'Flag Green' },
  { hex: '#0000ff', label: 'Flag Blue' },
  { hex: '#ffff00', label: 'Flag Yellow' },
];

export const LogoModal: React.FC<LogoModalProps> = ({ currentLang, isOpen, onClose }) => {
  const [copied, setCopied] = useState<string | null>(null);
  if (!isOpen) return null;
  const id = currentLang === 'id';

  const copyHex = async (hex: string) => {
    soundFx.playClick();
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-3"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={id ? 'Galeri Logo & Identitas' : 'Logo & Identity Gallery'}
    >
      <div className="window w-full max-w-[460px]" onClick={(e) => e.stopPropagation()}>
        <div className="title-bar">
          <div className="title-bar-text flex items-center gap-1.5">
            <RetroIcon name="win98-flag" size={14} />
            {id ? 'Galeri Logo & Identitas' : 'Logo & Identity Gallery'}
          </div>
          <div className="title-bar-controls">
            <button type="button" aria-label="Close" onClick={onClose}>×</button>
          </div>
        </div>
        <div className="window-body text-[12px] text-black">
          <p className="mb-3">
            {id
              ? `Identitas visual portofolio ${TRANSLATIONS[currentLang].personal.name}: bendera empat warna, avatar, dan Clippy — semua ikon SVG buatan sendiri, tanpa file gambar.`
              : `Visual identity of ${TRANSLATIONS[currentLang].personal.name}'s portfolio: the four-color flag, avatar, and Clippy — all hand-made SVG icons, no image files.`}
          </p>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { icon: 'win98-flag', label: id ? 'Bendera' : 'Flag' },
              { icon: 'avatar', label: 'Avatar' },
              { icon: 'clippy', label: 'Clippy' },
            ].map((tile) => (
              <div
                key={tile.icon}
                className="bg-white border border-t-[#808080] border-l-[#808080] border-r-white border-b-white p-3 flex flex-col items-center gap-1.5"
              >
                <RetroIcon name={tile.icon} size={44} />
                <span className="font-bold">{tile.label}</span>
              </div>
            ))}
          </div>
          <fieldset className="border border-gray-500 p-2">
            <legend className="px-1 font-bold">{id ? 'Palet Warna Sistem' : 'System Color Palette'}</legend>
            <p className="text-[11px] text-gray-700 mb-2">
              {id ? 'Klik warna untuk menyalin kode hex-nya.' : 'Click a color to copy its hex code.'}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {PALETTE.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => copyHex(c.hex)}
                  className="flex flex-col items-stretch gap-1 text-left"
                  title={`${c.label} ${c.hex}`}
                >
                  <span className="block h-8 border border-black" style={{ backgroundColor: c.hex }} />
                  <span className="text-[10px] font-mono leading-tight">
                    {copied === c.hex ? (id ? 'Disalin!' : 'Copied!') : c.hex}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex justify-end mt-3">
            <button type="button" className="px-6" onClick={onClose}>OK</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoModal;

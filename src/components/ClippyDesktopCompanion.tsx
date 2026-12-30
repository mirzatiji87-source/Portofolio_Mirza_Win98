import React, { useEffect, useState } from 'react';
import { Language } from '../types/portfolio';
import { RetroIcon } from './RetroIcon';
import { soundFx } from '../utils/soundEffects';

interface ClippyDesktopCompanionProps {
  currentLang: Language;
  onToggleClippy: () => void;
  isChatOpen: boolean;
}

const BUBBLES: Record<string, string[]> = {
  id: [
    'Halo! Klik aku kalau mau tanya-tanya soal Mirza.',
    'Coba buka CV_Ringkas.pdf, itu ringkasan 1 halaman.',
    'Ayom masuk Top 20 nasional, lho.',
    'Klik kanan desktop buat menu rahasia.',
  ],
  en: [
    'Hi! Click me to ask about Mirza.',
    'Try opening Fast_CV.pdf, the 1-page summary.',
    'Ayom made the national Top 20.',
    'Right-click the desktop for a secret menu.',
  ],
};

export const ClippyDesktopCompanion: React.FC<ClippyDesktopCompanionProps> = ({
  currentLang,
  onToggleClippy,
  isChatOpen,
}) => {
  const [bubbleIndex, setBubbleIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const bubbles = BUBBLES[currentLang] ?? BUBBLES.en;

  useEffect(() => {
    if (isChatOpen) {
      setShowBubble(false);
      return;
    }
    const show = window.setTimeout(() => setShowBubble(true), 2200);
    const hide = window.setTimeout(() => setShowBubble(false), 9000);
    const rotate = window.setInterval(() => {
      setBubbleIndex((i) => (i + 1) % bubbles.length);
      setShowBubble(true);
      window.setTimeout(() => setShowBubble(false), 6500);
    }, 16000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
      window.clearInterval(rotate);
    };
  }, [isChatOpen, bubbles.length]);

  if (isChatOpen) return null;

  return (
    <div className="fixed right-3 bottom-12 z-40 flex flex-col items-end gap-1 select-none">
      {showBubble && (
        <div className="max-w-[210px] bg-[#ffffe1] text-black text-[11px] leading-snug px-2.5 py-2 border border-black rounded-lg shadow-md relative">
          {bubbles[bubbleIndex]}
          <span className="absolute -bottom-[7px] right-6 w-3 h-3 bg-[#ffffe1] border-r border-b border-black rotate-45" />
        </div>
      )}
      <button
        type="button"
        aria-label="Clippy"
        title="Clippy"
        className="bg-transparent border-0 p-1 cursor-pointer hover:scale-110 transition-transform"
        onClick={() => {
          soundFx.playClick();
          onToggleClippy();
        }}
      >
        <RetroIcon name="clippy" size={52} animate />
      </button>
    </div>
  );
};

export default ClippyDesktopCompanion;

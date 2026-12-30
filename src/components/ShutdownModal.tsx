import React, { useState } from 'react';
import { Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { RetroIcon } from './RetroIcon';
import { soundFx } from '../utils/soundEffects';

interface ShutdownModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
}

type Choice = 'shutdown' | 'restart' | 'dos';
type Phase = 'choose' | 'safe' | 'restarting';

export const ShutdownModal: React.FC<ShutdownModalProps> = ({ currentLang, isOpen, onClose }) => {
  const [choice, setChoice] = useState<Choice>('shutdown');
  const [phase, setPhase] = useState<Phase>('choose');
  const t = TRANSLATIONS[currentLang];

  if (!isOpen) return null;

  const handleOk = () => {
    soundFx.playClick();
    if (choice === 'shutdown') {
      soundFx.playShutdown();
      setPhase('safe');
    } else {
      setPhase('restarting');
      setTimeout(() => window.location.reload(), 1600);
    }
  };

  const handleClose = () => {
    setPhase('choose');
    onClose();
  };

  if (phase === 'safe') {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-[#ff8000] font-bold text-xl md:text-3xl" style={{ fontFamily: 'monospace' }}>
          {t.ui.safeToTurnOff}
        </p>
        <button type="button" className="px-6" onClick={handleClose}>
          {t.ui.rebootSystem}
        </button>
      </div>
    );
  }

  if (phase === 'restarting') {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6">
        <p className="text-white font-mono text-sm animate-pulse">
          {currentLang === 'id' ? 'Memulai ulang Windows 98...' : 'Restarting Windows 98...'}
        </p>
      </div>
    );
  }

  const options: { id: Choice; label: string }[] = [
    { id: 'shutdown', label: t.ui.shutdownOption1 },
    { id: 'restart', label: t.ui.shutdownOption2 },
    { id: 'dos', label: t.ui.shutdownOption3 },
  ];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-3"
      role="dialog"
      aria-modal="true"
      aria-label={t.ui.shutdownTitle}
    >
      <div className="window w-full max-w-[420px]">
        <div className="title-bar">
          <div className="title-bar-text flex items-center gap-1.5">
            <RetroIcon name="win98-flag" size={14} />
            {t.ui.shutdownTitle}
          </div>
          <div className="title-bar-controls">
            <button type="button" aria-label="Close" onClick={handleClose}>×</button>
          </div>
        </div>
        <div className="window-body text-[12px] text-black">
          <div className="flex gap-3 items-start">
            <RetroIcon name="win98-flag" size={40} />
            <div className="flex-1">
              <p className="font-bold mb-2">{t.ui.shutdownPrompt}</p>
              <div className="flex flex-col gap-1.5">
                {options.map((opt) => (
                  <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="shutdown-choice"
                      checked={choice === opt.id}
                      onChange={() => {
                        soundFx.playClick();
                        setChoice(opt.id);
                      }}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" className="px-6 font-bold" onClick={handleOk}>OK</button>
            <button type="button" className="px-6" onClick={handleClose}>{t.ui.cancel}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShutdownModal;

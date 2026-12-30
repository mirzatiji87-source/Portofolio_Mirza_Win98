import React from 'react';
import { Language } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { RetroIcon } from '../RetroIcon';

interface AboutAppProps {
  currentLang: Language;
}

export const AboutApp: React.FC<AboutAppProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const paragraphs = t.aboutContent.split('\n\n');

  return (
    <div className="flex flex-col h-full bg-white text-black">
      <div className="flex items-center gap-2 px-3 py-1.5 bg-[#c0c0c0] border-b border-[#808080] text-[11px]">
        <RetroIcon name="about" size={16} />
        <span className="font-bold">{currentLang === 'id' ? 'BACA_TentangSaya.txt — Notepad' : 'README_AboutMe.txt — Notepad'}</span>
      </div>
      <div
        className="flex-1 overflow-y-auto p-4 text-[13px] leading-relaxed"
        style={{ fontFamily: '"Courier New", monospace' }}
      >
        <div className="flex items-center gap-3 mb-3">
          <RetroIcon name="avatar" size={48} />
          <div>
            <p className="font-bold text-[15px]">{t.personal.name}</p>
            <p>{t.personal.title}</p>
            <p className="text-gray-700">{t.personal.location} • {t.personal.status}</p>
          </div>
        </div>
        {paragraphs.map((p, i) => (
          <p key={i} className="mb-3">{p}</p>
        ))}
        <p className="mt-4">
          Email: {t.personal.email}
          <br />
          Instagram: _mirzaaaa_
          <br />
          GitHub: github.com/mirzatiji87-source
        </p>
      </div>
      <div className="px-3 py-1 bg-[#c0c0c0] border-t border-white text-[11px] flex justify-between">
        <span>{currentLang === 'id' ? 'Siap' : 'Ready'}</span>
        <span>Ln 1, Col 1</span>
      </div>
    </div>
  );
};

export default AboutApp;

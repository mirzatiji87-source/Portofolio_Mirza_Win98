import React, { useEffect, useRef, useState } from 'react';
import { Language, WindowId } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { soundFx } from '../../utils/soundEffects';

interface TerminalAppProps {
  currentLang: Language;
  onSetLanguage: (lang: Language) => void;
  onOpenWindow: (id: WindowId) => void;
}

export const TerminalApp: React.FC<TerminalAppProps> = ({ currentLang, onSetLanguage, onOpenWindow }) => {
  const t = TRANSLATIONS[currentLang];
  const [lines, setLines] = useState<string[]>(() => t.terminal.bootText.split('\n'));
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const print = (text: string) => setLines((prev) => [...prev, ...text.split('\n')]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    print(`${t.terminal.prompt}${raw}`);
    if (!trimmed) return;
    const [cmdWord, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdWord.toLowerCase();
    const arg = rest.join(' ').toLowerCase();
    soundFx.playClick();

    switch (cmd) {
      case 'help':
      case '?':
        print(t.terminal.helpText);
        break;
      case 'fastcv':
      case 'cv':
        print(currentLang === 'id' ? 'Membuka CV Ringkas...' : 'Opening Fast CV...');
        onOpenWindow('fast-cv');
        break;
      case 'projects':
      case 'proyek':
        print(currentLang === 'id' ? 'Membuka Explorer Proyek...' : 'Opening Projects Explorer...');
        onOpenWindow('projects');
        break;
      case 'skills':
      case 'keahlian':
        print(currentLang === 'id' ? 'Membuka Device Manager...' : 'Opening Device Manager...');
        onOpenWindow('skills');
        break;
      case 'about':
        onOpenWindow('about');
        break;
      case 'contact':
      case 'kontak':
        print(t.terminal.contactText);
        break;
      case 'whoami':
        print(t.terminal.whoamiText);
        break;
      case 'dir':
      case 'ls':
        print(
          [
            ' Volume in drive C is MIRZA98',
            ' Directory of C:\\MIRZA_MAULANA',
            '',
            'CV_RINGKAS   PDF        1,998  Fast CV',
            'PROYEK       <DIR>             Ayom, iPOS, NGAPAK...',
            'KEAHLIAN     SYS        4,096  Device Manager',
            'TENTANG      TXT        2,048  README',
            'KONTAK       EXE        8,192  Mail Composer',
            '        5 file(s)         16,334 bytes',
          ].join('\n')
        );
        break;
      case 'cat':
      case 'type':
        if (arg.includes('resume') || arg.includes('cv')) print(t.terminal.whoamiText);
        else if (arg.includes('contact') || arg.includes('kontak')) print(t.terminal.contactText);
        else if (arg.includes('about') || arg.includes('tentang')) print(t.aboutContent);
        else print(currentLang === 'id' ? "File tidak ditemukan. Coba 'cat resume.txt'." : "File not found. Try 'cat resume.txt'.");
        break;
      case 'date':
      case 'time':
        print(new Date().toLocaleString(currentLang === 'id' ? 'id-ID' : 'en-US'));
        break;
      case 'lang':
      case 'bahasa':
        if (arg === 'id' || arg === 'en' || arg === 'es' || arg === 'ja') {
          onSetLanguage(arg as Language);
          print(`Language set to ${arg.toUpperCase()}`);
        } else {
          print('Usage: lang id | en | es | ja');
        }
        break;
      case 'clear':
      case 'cls':
        setLines([]);
        break;
      case 'shutdown':
        print(
          currentLang === 'id'
            ? 'Gunakan menu Start > Matikan Komputer untuk mematikan sistem.'
            : 'Use Start > Shut Down to power off the system.'
        );
        break;
      case 'mirza':
      case 'ayom':
        soundFx.playEasterEgg();
        print('Ayom — Top 20 nasional (peringkat 17). Lansia dilindungi, orang tua mengawasi, remaja diedukasi.');
        break;
      default:
        soundFx.playError();
        print(t.terminal.commandNotFound.replace('{cmd}', cmdWord));
    }
  };

  return (
    <div
      className="flex flex-col h-full bg-black text-[#c0c0c0] p-3 text-[12.5px] leading-relaxed cursor-text"
      style={{ fontFamily: '"Courier New", monospace' }}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 overflow-y-auto whitespace-pre-wrap break-words">
        {lines.map((line, i) => (
          <div key={i}>{line || ' '}</div>
        ))}
        <form
          className="flex items-center gap-1"
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput('');
          }}
        >
          <span className="shrink-0">{t.terminal.prompt}</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 min-w-0 bg-transparent border-0 outline-none text-[#c0c0c0] caret-[#c0c0c0]"
            style={{ fontFamily: 'inherit', fontSize: 'inherit' }}
            autoFocus
            aria-label="Terminal input"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default TerminalApp;

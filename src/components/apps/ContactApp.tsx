import React, { useState } from 'react';
import { Language } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { RetroIcon } from '../RetroIcon';
import { soundFx } from '../../utils/soundEffects';

interface ContactAppProps {
  currentLang: Language;
}

export const ContactApp: React.FC<ContactAppProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const id = currentLang === 'id';
  const [from, setFrom] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const handleSend = () => {
    if (!subject.trim() || !body.trim()) {
      soundFx.playError();
      setStatus('error');
      return;
    }
    soundFx.playClick();
    const mailBody = from.trim() ? `${body}\n\n— ${from.trim()}` : body;
    window.location.href = `mailto:${t.personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
    setStatus('sent');
  };

  const copyEmail = async () => {
    soundFx.playClick();
    try {
      await navigator.clipboard.writeText(t.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const fieldClass =
    'flex-1 min-w-0 px-2 py-1 text-[12px] bg-white border border-t-[#808080] border-l-[#808080] border-r-white border-b-white outline-none';

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black text-[12px]">
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-[#808080]">
        <RetroIcon name="contact" size={16} />
        <span className="font-bold">{t.ui.sendTransmission}</span>
        <span className="ml-auto text-[11px] text-gray-700">{t.ui.responseTime}</span>
      </div>

      <div className="p-3 flex flex-col gap-2">
        <label className="flex items-center gap-2">
          <span className="w-20 shrink-0 font-bold">{id ? 'Ke:' : 'To:'}</span>
          <span className={fieldClass}>{t.personal.email}</span>
          <button type="button" className="px-2 shrink-0" onClick={copyEmail}>
            {copied ? t.ui.copied : t.ui.copyEmail}
          </button>
        </label>
        <label className="flex items-center gap-2">
          <span className="w-20 shrink-0 font-bold">{t.ui.yourName}</span>
          <input
            className={fieldClass}
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder={id ? 'Nama kamu' : 'Your name'}
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="w-20 shrink-0 font-bold">{t.ui.subject}</span>
          <input
            className={fieldClass}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={id ? 'Peluang kerja / kolaborasi' : 'Job opportunity / collaboration'}
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-bold">{t.ui.message}</span>
          <textarea
            className={`${fieldClass} min-h-[110px] resize-none`}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={id ? 'Halo Mirza, saya...' : 'Hi Mirza, I...'}
          />
        </label>

        {status === 'error' && (
          <p className="text-red-800 font-bold">
            {id ? 'Subjek dan isi pesan wajib diisi dulu.' : 'Subject and message are required.'}
          </p>
        )}
        {status === 'sent' && (
          <p className="bg-white border border-gray-500 p-2">
            <strong>{t.ui.messageSent}</strong>
            <br />
            {t.ui.sendEmailPrompt} {t.personal.email}
          </p>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          <button type="button" className="px-4 font-bold flex items-center gap-1.5" onClick={handleSend}>
            <RetroIcon name="contact" size={14} /> {t.ui.sendMessage}
          </button>
          {status === 'sent' && (
            <button
              type="button"
              className="px-3"
              onClick={() => {
                setSubject('');
                setBody('');
                setStatus('idle');
              }}
            >
              {t.ui.composeAnother}
            </button>
          )}
        </div>
      </div>

      <div className="mt-auto px-3 py-2 border-t border-white flex items-center gap-2 flex-wrap">
        <span className="font-bold">{t.ui.directContact}</span>
        <a className="underline text-blue-900" href="https://www.instagram.com/_mirzaaaa_/" target="_blank" rel="noreferrer">
          Instagram @_mirzaaaa_
        </a>
        <a className="underline text-blue-900" href={t.personal.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="underline text-blue-900" href={t.personal.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </div>
  );
};

export default ContactApp;

import React, { useEffect, useRef, useState } from 'react';
import { RetroIcon } from '../RetroIcon';
import { getAudioContext, noteFreq, scheduleTone, soundFx } from '../../utils/soundEffects';

// Pemutar chiptune orisinal: melodi disintesis Web Audio, tanpa file audio.

interface Track {
  title: string;
  artist: string;
  tempoMs: number;
  notes: [string, number][];
}

const TRACKS: Track[] = [
  {
    title: 'Wonosobo Sunrise.mid',
    artist: 'Mirza Maulana',
    tempoMs: 240,
    notes: [
      ['C', 5], ['E', 5], ['G', 5], ['E', 5], ['A', 5], ['G', 5], ['E', 5], ['C', 5],
      ['D', 5], ['F', 5], ['A', 5], ['F', 5], ['G', 5], ['E', 5], ['D', 5], ['C', 5],
    ],
  },
  {
    title: 'Ayom Lullaby.mid',
    artist: 'Keluarga Ayom',
    tempoMs: 320,
    notes: [
      ['G', 4], ['C', 5], ['E', 5], ['D', 5], ['C', 5], ['A', 4], ['G', 4], ['E', 4],
      ['F', 4], ['A', 4], ['C', 5], ['B', 4], ['A', 4], ['G', 4], ['E', 4], ['C', 4],
    ],
  },
  {
    title: 'Kasir iPOS Groove.mid',
    artist: 'PT Dieng Cyber Session',
    tempoMs: 190,
    notes: [
      ['A', 4], ['C', 5], ['E', 5], ['A', 5], ['G', 5], ['E', 5], ['C', 5], ['D', 5],
      ['E', 5], ['G', 5], ['B', 5], ['A', 5], ['G', 5], ['E', 5], ['D', 5], ['B', 4],
    ],
  },
];

export const MediaPlayerApp: React.FC = () => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [step, setStep] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<number | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const stepRef = useRef(0);
  const trackRef = useRef(0);
  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  const stop = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  };

  const playStep = () => {
    const track = TRACKS[trackRef.current];
    const [note, octave] = track.notes[stepRef.current % track.notes.length];
    try {
      const ctx = getAudioContext();
      if (!gainRef.current) {
        gainRef.current = ctx.createGain();
        gainRef.current.connect(ctx.destination);
      }
      gainRef.current.gain.value = volumeRef.current;
      scheduleTone(
        gainRef.current,
        noteFreq(note, octave),
        ctx.currentTime + 0.01,
        track.tempoMs / 1000,
        'square',
        0.11
      );
      scheduleTone(
        gainRef.current,
        noteFreq(note, octave - 1),
        ctx.currentTime + 0.01,
        track.tempoMs / 1000,
        'triangle',
        0.07
      );
    } catch {
      // abaikan
    }
    stepRef.current += 1;
    setStep(stepRef.current);
    drawBars();
  };

  const drawBars = () => {
    const canvas = canvasRef.current;
    const ctx2d = canvas?.getContext('2d');
    if (!canvas || !ctx2d) return;
    const { width, height } = canvas;
    ctx2d.fillStyle = '#000';
    ctx2d.fillRect(0, 0, width, height);
    const bars = 24;
    const barW = width / bars;
    for (let i = 0; i < bars; i += 1) {
      const h = (Math.abs(Math.sin(stepRef.current * 0.7 + i * 0.9)) * 0.8 + Math.random() * 0.2) * height;
      ctx2d.fillStyle = h > height * 0.75 ? '#ff4040' : h > height * 0.5 ? '#ffff00' : '#00ff40';
      ctx2d.fillRect(i * barW + 1, height - h, barW - 2, h);
    }
  };

  const start = () => {
    stop();
    setIsPlaying(true);
    playStep();
    timerRef.current = window.setInterval(playStep, TRACKS[trackRef.current].tempoMs);
  };

  useEffect(() => stop, []);

  const selectTrack = (index: number) => {
    soundFx.playClick();
    const wasPlaying = isPlaying;
    stop();
    trackRef.current = index;
    setTrackIndex(index);
    stepRef.current = 0;
    setStep(0);
    if (wasPlaying) {
      window.setTimeout(start, 60);
    }
  };

  const track = TRACKS[trackIndex];
  const progress = Math.round(((step % track.notes.length) / track.notes.length) * 100);

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black text-[12px] p-3 gap-3">
      <div className="bg-black border border-t-[#808080] border-l-[#808080] border-r-white border-b-white p-2">
        <canvas ref={canvasRef} width={360} height={90} className="w-full h-[90px] block" />
        <div className="text-[#00ff40] font-mono text-[11px] mt-1 truncate">
          {isPlaying ? '▶' : '■'} {track.title} — {track.artist}
        </div>
      </div>

      <div className="h-3 bg-white border border-t-[#808080] border-l-[#808080] border-r-white border-b-white relative">
        <div className="absolute inset-y-0 left-0 bg-[#000080]" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex items-center justify-center gap-2">
        <button type="button" className="px-3 py-1" aria-label="Previous" onClick={() => selectTrack((trackIndex - 1 + TRACKS.length) % TRACKS.length)}>
          ⏮
        </button>
        <button
          type="button"
          className="px-5 py-1 font-bold"
          aria-label={isPlaying ? 'Stop' : 'Play'}
          onClick={() => (isPlaying ? stop() : start())}
        >
          {isPlaying ? '⏹ Stop' : '▶ Play'}
        </button>
        <button type="button" className="px-3 py-1" aria-label="Next" onClick={() => selectTrack((trackIndex + 1) % TRACKS.length)}>
          ⏭
        </button>
        <label className="flex items-center gap-1 ml-2">
          <RetroIcon name="media-player" size={16} />
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume"
            className="w-20"
          />
        </label>
      </div>

      <fieldset className="border border-gray-500 p-2 flex-1 overflow-y-auto">
        <legend className="px-1 font-bold">Playlist</legend>
        <div className="flex flex-col">
          {TRACKS.map((tr, i) => (
            <button
              key={tr.title}
              type="button"
              onClick={() => selectTrack(i)}
              className={`text-left px-2 py-1.5 border-0 ${i === trackIndex ? 'bg-[#000080] text-white font-bold' : 'bg-transparent text-black'}`}
            >
              {i + 1}. {tr.title} <span className="opacity-75">— {tr.artist}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <p className="text-[11px] text-gray-700">
        Chiptune orisinal disintesis langsung di browser, tanpa file audio.
      </p>
    </div>
  );
};

export default MediaPlayerApp;

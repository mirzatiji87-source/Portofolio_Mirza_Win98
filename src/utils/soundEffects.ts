// Efek suara disintesis langsung lewat Web Audio API — tanpa file audio.
// API yang dipakai komponen: soundFx.enabled, playClick, playWindowOpen,
// playStartup, playEasterEgg. Helper getAudioContext/noteFreq/scheduleTone
// dipakai Media Player untuk chiptune-nya.

let sharedCtx: AudioContext | null = null;

export function getAudioContext(): AudioContext {
  if (!sharedCtx) {
    const AudioCtor: typeof AudioContext =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

export function scheduleTone(
  destination: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  type: OscillatorType = 'square',
  peakGain = 0.12
): OscillatorNode {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, Math.max(startTime + duration, startTime + 0.05));
  osc.connect(gain);
  gain.connect(destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
  return osc;
}

const NOTE_SEMITONES: Record<string, number> = {
  C: -9, 'C#': -8, D: -7, 'D#': -6, E: -5, F: -4,
  'F#': -3, G: -2, 'G#': -1, A: 0, 'A#': 1, B: 2,
};

export function noteFreq(note: string, octave: number): number {
  const semi = NOTE_SEMITONES[note] ?? 0;
  const n = semi + (octave - 4) * 12;
  return 440 * Math.pow(2, n / 12);
}

interface NoteEvent {
  freq: number;
  time: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
}

class SoundFx {
  enabled = true;

  private play(notes: NoteEvent[]) {
    if (!this.enabled) return;
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime + 0.001;
      notes.forEach((n) =>
        scheduleTone(ctx.destination, n.freq, now + n.time, n.duration, n.type ?? 'triangle', n.gain ?? 0.1)
      );
    } catch {
      // Web Audio tidak tersedia — diam saja.
    }
  }

  playClick() {
    this.play([{ freq: 1400, time: 0, duration: 0.025, type: 'square', gain: 0.04 }]);
  }

  playWindowOpen() {
    this.play([
      { freq: 440, time: 0, duration: 0.07, type: 'sine', gain: 0.09 },
      { freq: 659.25, time: 0.06, duration: 0.11, type: 'sine', gain: 0.09 },
    ]);
  }

  playStartup() {
    this.play([
      { freq: 261.63, time: 0, duration: 0.5, gain: 0.1 },
      { freq: 329.63, time: 0.16, duration: 0.5, gain: 0.1 },
      { freq: 392.0, time: 0.32, duration: 0.6, gain: 0.1 },
      { freq: 523.25, time: 0.48, duration: 1.0, gain: 0.12 },
      { freq: 659.25, time: 0.52, duration: 0.9, type: 'sine', gain: 0.05 },
      { freq: 783.99, time: 0.56, duration: 0.85, type: 'sine', gain: 0.045 },
    ]);
  }

  playShutdown() {
    this.play([
      { freq: 783.99, time: 0, duration: 0.4, gain: 0.1 },
      { freq: 523.25, time: 0.14, duration: 0.4, gain: 0.1 },
      { freq: 392.0, time: 0.28, duration: 0.5, gain: 0.09 },
      { freq: 196.0, time: 0.42, duration: 0.8, type: 'sine', gain: 0.09 },
    ]);
  }

  playError() {
    this.play([
      { freq: 196, time: 0, duration: 0.35, type: 'square', gain: 0.06 },
      { freq: 207.65, time: 0, duration: 0.35, type: 'square', gain: 0.06 },
    ]);
  }

  playEasterEgg() {
    const base = 220;
    const semis = [0, 3, 5, 7, 10, 12, 15, 19, 24];
    this.play(
      semis.map((s, i) => ({
        freq: base * Math.pow(2, s / 12),
        time: i * 0.055,
        duration: 0.11,
        type: 'square' as OscillatorType,
        gain: 0.045,
      }))
    );
  }
}

export const soundFx = new SoundFx();

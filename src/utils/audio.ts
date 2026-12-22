export type ToneType = 'tap' | 'correct' | 'wrong';

let audioCtx: AudioContext | null = null;

export function playTone(type: ToneType, enabled: boolean): void {
  if (!enabled) return;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'tap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.065);
    } else if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.35);
    } else {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(160, now + 0.18);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    }
  } catch {
    // Ignore audio errors when autoplay/audio context is blocked
  }
}

let activeSentenceAudio: HTMLAudioElement | null = null;

export function stopSentenceAudio(): void {
  if (activeSentenceAudio) {
    activeSentenceAudio.pause();
    activeSentenceAudio.currentTime = 0;
    activeSentenceAudio = null;
  }
}

export function playSentenceAudio(exerciseId: string): void {
  try {
    stopSentenceAudio();
    const base = import.meta.env.BASE_URL || '/';
    const audio = new Audio(`${base}audio/${encodeURIComponent(exerciseId)}.mp3`);
    activeSentenceAudio = audio;
    void audio.play().catch(() => {
      // Ignore missing audio files (before generation) or autoplay blocks
    });
  } catch {
    // Ignore audio playback errors
  }
}

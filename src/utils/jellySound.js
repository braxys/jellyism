let audioCtx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ startFreq, endFreq, duration = 0.12, type = 'sine', volume = 0.12 }) {
  try {
    const ctx = getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Gracefully ignore blocked or unsupported audio playback.
  }
}

export function playBloop() {
  playTone({ startFreq: 280, endFreq: 540, duration: 0.11, type: 'sine', volume: 0.11 });
}

export function playSquish() {
  playTone({ startFreq: 220, endFreq: 130, duration: 0.09, type: 'triangle', volume: 0.09 });
}

export function playPop() {
  playTone({ startFreq: 520, endFreq: 760, duration: 0.075, type: 'sine', volume: 0.08 });
}

export function playToggle(isOn) {
  playTone({
    startFreq: isOn ? 320 : 480,
    endFreq: isOn ? 620 : 250,
    duration: 0.1,
    type: 'sine',
    volume: 0.09,
  });
}

export function playTab() {
  playTone({ startFreq: 400, endFreq: 520, duration: 0.07, type: 'sine', volume: 0.065 });
}

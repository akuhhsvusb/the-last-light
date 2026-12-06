// audio.js — the island's weather, synthesised: a low wind that breathes and
// a slow wash of waves, started on the first click (browsers insist). No
// files, no samples — two noise buffers and patience.

let ctx = null;
let started = false;

export function startAmbience() {
  if (started) return;
  started = true;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const noise = (freq, gainVal, lfoFreq, lfoDepth) => {
      const len = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { const white = Math.random() * 2 - 1; last = (last + 0.02 * white) / 1.02; data[i] = last * 3.2; }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = freq;
      const gain = ctx.createGain(); gain.gain.value = gainVal;
      const lfo = ctx.createOscillator(); lfo.frequency.value = lfoFreq;
      const lfoGain = ctx.createGain(); lfoGain.gain.value = lfoDepth;
      lfo.connect(lfoGain); lfoGain.connect(gain.gain);
      src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      src.start(); lfo.start();
    };
    noise(420, 0.05, 0.07, 0.02);   // wind
    noise(240, 0.035, 0.11, 0.015); // waves
  } catch { /* silence is also weather */ }
}

export function chime() {
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    for (const [at, freq] of [[0, 660], [0.12, 880], [0.26, 990]]) {
      const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t + at);
      gain.gain.exponentialRampToValueAtTime(0.06, t + at + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + at + 0.7);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t + at); osc.stop(t + at + 0.75);
    }
  } catch { /* the lamp is its own music */ }
}

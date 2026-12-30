import type { Cue } from "./data";

// Sound sketches for the storyboard, synthesised in the browser.
let ac: AudioContext | null = null;

export function playCue(cue: Cue) {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return 0;
  if (ac) void ac.close();
  const c = (ac = new AC());
  const out = c.createGain();
  out.gain.value = 0.55;
  out.connect(c.destination);
  const t = c.currentTime + 0.05;

  const tone = (f: number, at: number, len: number, vol: number, type: OscillatorType = "sine", to = f) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t + at);
    o.frequency.exponentialRampToValueAtTime(to, t + at + len);
    g.gain.setValueAtTime(0.0001, t + at);
    g.gain.exponentialRampToValueAtTime(vol, t + at + Math.min(0.02, len / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
    o.connect(g).connect(out); o.start(t + at); o.stop(t + at + len + 0.05);
  };
  const noise = (at: number, len: number, vol: number, freq: number, q = 1, attack = 0.004) => {
    const b = c.createBuffer(1, Math.ceil(c.sampleRate * len), c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t + at);
    g.gain.exponentialRampToValueAtTime(vol, t + at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
    s.connect(f).connect(g).connect(out); s.start(t + at);
  };
  const knock = (at: number, v = 1) => { tone(130, at, 0.2, 0.9 * v, "sine", 48); noise(at, 0.09, 0.8 * v, 420, 1.2); };

  switch (cue) {
    case "news": tone(55, 0, 2.6, 0.35, "sawtooth"); [0, 0.55, 0.95, 1.25, 1.48, 1.66, 1.8, 1.92].forEach((a, i) => tone(i % 2 ? 1318 : 988, a, 0.16, 0.2)); return 2.7;
    case "keys": [0, 0.17, 0.3, 0.52, 0.63, 0.8, 1.02, 1.13, 1.3].forEach((a) => noise(a, 0.045, 0.5, 2600, 2)); [0, 1, 2].forEach((a) => noise(a, 0.03, 0.25, 5200, 6)); return 2.2;
    case "heart": [0, 0.95, 1.85, 2.7].forEach((a) => { tone(62, a, 0.17, 0.9, "sine", 40); tone(54, a + 0.24, 0.2, 0.65, "sine", 36); }); return 3.2;
    case "tone": tone(392, 0, 3, 0.25); tone(393.6, 0, 3, 0.2); tone(196, 0.1, 2.9, 0.18); return 3.1;
    case "rope": [0, 0.35, 0.8, 1.15].forEach((a) => tone(150, a, 0.32, 0.22, "sawtooth", 95)); noise(0, 1.7, 0.18, 700, 8, 0.5); return 1.8;
    case "buzz": [0, 0.75].forEach((a) => { tone(148, a, 0.42, 0.35, "square"); noise(a, 0.42, 0.15, 300, 2); }); return 1.3;
    case "breath": noise(0, 1.1, 0.32, 1500, 0.8, 0.55); noise(1.3, 1.3, 0.26, 900, 0.8, 0.35); return 2.7;
    case "knock": knock(0); knock(0.42); knock(0.84); return 1.2;
    case "last": tone(65, 0, 2.6, 0.3); knock(1.5, 1.1); return 2.7;
  }
}

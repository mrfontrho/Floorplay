/** Small synthesized sounds, so there is nothing to download. */
import { prefs } from './save';
let ac: AudioContext | null = null, out: GainNode;
export function wake() {
  if (!prefs.sound) return;
  if (!ac) { try { ac = new AudioContext(); out = ac.createGain(); out.gain.value = 0.32; out.connect(ac.destination); } catch { return; } }
  if (ac.state !== 'running') void ac.resume();
}
export function sleep() { if (ac && ac.state === 'running') void ac.suspend(); }
function note(freq: number, at: number, len: number, type: OscillatorType = 'triangle', vol = 0.5, to = freq) {
  const o = ac!.createOscillator(), g = ac!.createGain(), t = ac!.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
}
function thud(at: number, vol = 0.8) { note(150, at, 0.16, 'sine', vol, 48); note(900, at, 0.03, 'square', vol * 0.12, 300); }
const S = {
  tap: () => note(520, 0, 0.05, 'triangle', 0.22, 640),
  no: () => { note(210, 0, 0.12, 'triangle', 0.4, 170); note(170, 0.1, 0.16, 'triangle', 0.4, 140); },
  build: () => { thud(0); thud(0.14, 0.6); note(660, 0.26, 0.18, 'triangle', 0.35); note(990, 0.32, 0.22, 'triangle', 0.3); },
  floor: () => { note(110, 0, 0.5, 'sawtooth', 0.1, 220); thud(0.5, 1); note(520, 0.62, 0.2); note(780, 0.7, 0.3); },
  coin: () => { note(1180, 0, 0.07, 'square', 0.07); note(1570, 0.06, 0.18, 'square', 0.07); },
  movein: () => { note(660, 0, 0.12); note(880, 0.1, 0.12); note(1100, 0.2, 0.2); },
  out: () => { note(440, 0, 0.2, 'triangle', 0.4, 330); note(330, 0.18, 0.3, 'triangle', 0.4, 220); },
  clean: () => { note(700, 0, 0.09, 'sine', 0.3, 1200); note(900, 0.08, 0.12, 'sine', 0.3, 1500); },
  ding: () => { note(1320, 0, 0.35, 'sine', 0.3); note(990, 0.16, 0.5, 'sine', 0.3); },
  star: () => [523, 659, 784, 1047, 1319].forEach((f, i) => { note(f, i * 0.11, 0.3, 'triangle', 0.5); note(f / 2, i * 0.11, 0.3, 'sine', 0.25); }),
};
export function play(k: keyof typeof S) { if (!prefs.sound || !ac || ac.state !== 'running') return; try { S[k](); } catch { /* sound is optional */ } }

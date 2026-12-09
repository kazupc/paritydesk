// Generates the soundtrack: public/bgm.mp3, 35 s, 120 BPM.
//
// Everything is synthesised here from sine waves and noise, so the track
// is original to this repository and needs no licence. The sound effects
// are placed on the video's own frames; the frame numbers below come from
// src/config.ts (SCENES) and the scene files, and must follow them if the
// timing there changes.

import {mkdirSync, writeFileSync} from 'node:fs';
import {BGM, run} from './lib.mjs';

const RATE = 44100;
const FPS = 60;
const SECONDS = 35;
const BEAT = 0.5; // 120 BPM, the video's half-second grid
const N = RATE * SECONDS;
const left = new Float32Array(N);
const right = new Float32Array(N);

// A small deterministic noise source, so every run writes the same file.
let seed = 20261210;
const noise = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
};

const midi = (note) => 440 * 2 ** ((note - 69) / 12);
const at = (frame) => frame / FPS;

// add mixes one voice into the track. `voice(t)` is the sample at t
// seconds after `start`; `pan` runs from -1 (left) to 1 (right).
const add = (start, length, gain, pan, voice) => {
  const from = Math.max(0, Math.floor(start * RATE));
  const to = Math.min(N, Math.floor((start + length) * RATE));
  const l = gain * Math.cos(((pan + 1) * Math.PI) / 4);
  const r = gain * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = from; i < to; i++) {
    const s = voice((i - from) / RATE);
    left[i] += s * l;
    right[i] += s * r;
  }
};

const sine = (f, t) => Math.sin(2 * Math.PI * f * t);

// --- Harmony: Am9, Fmaj7, Cmaj7, G6, two seconds each -------------------
const CHORDS = [
  {root: 45, notes: [57, 60, 64, 71]},
  {root: 41, notes: [57, 60, 64, 65]},
  {root: 48, notes: [55, 59, 64, 67]},
  {root: 43, notes: [55, 59, 62, 64]},
];
const CHORD_SECONDS = 2;
const chordAt = (t) => CHORDS[Math.floor(t / CHORD_SECONDS) % CHORDS.length];

// Pad: soft, slightly detuned sines that swell in and out under each chord.
for (let t = 0; t < SECONDS; t += CHORD_SECONDS) {
  const chord = chordAt(t);
  const level = t < 4 ? 0.05 : t >= 24 && t < 30 ? 0.05 : 0.04;
  chord.notes.forEach((note, i) => {
    const f = midi(note);
    add(t, CHORD_SECONDS + 0.6, level, (i - 1.5) / 2, (x) => {
      const env = Math.min(1, x / 0.5) * Math.min(1, (CHORD_SECONDS + 0.6 - x) / 0.6);
      return env * (sine(f, x) + 0.5 * sine(f * 1.003, x) + 0.25 * sine(f * 2, x));
    });
  });
}

// Bass: one round note per beat from the terminal scene to the end card.
for (let t = 4; t < 30; t += BEAT) {
  if (t >= 24) continue; // the safety scene breathes
  const f = midi(chordAt(t).root - 12);
  add(t, 0.45, 0.2, 0, (x) => Math.exp(-x * 5) * Math.min(1, x / 0.01) * (sine(f, x) + 0.3 * sine(f * 2, x)));
}

// Kick: a soft thump on every beat of the two busy stretches.
for (let t = 4; t < 24; t += BEAT) {
  add(t, 0.3, t < 10 ? 0.22 : 0.3, 0, (x) => Math.exp(-x * 14) * Math.sin(2 * Math.PI * (48 * x + 9 * (1 - Math.exp(-x * 30)))));
}

// Hat: quiet noise ticks on the off-beats once the window appears.
for (let t = 10 + BEAT / 2; t < 24; t += BEAT) {
  add(t, 0.06, 0.035, 0.3, (x) => Math.exp(-x * 90) * noise());
}

// Arpeggio: eighth notes through the chord, with one echo, from the
// switch to the end of the in-session scene, and again on the end card.
const arp = (from, to, gain) => {
  let step = 0;
  for (let t = from; t < to; t += BEAT / 2) {
    const notes = chordAt(t).notes;
    const f = midi(notes[[0, 2, 1, 3][step % 4]] + 12);
    for (const [delay, level, pan] of [
      [0, 1, -0.4],
      [0.375, 0.35, 0.5],
    ]) {
      add(t + delay, 0.5, gain * level, pan, (x) => Math.exp(-x * 9) * Math.min(1, x / 0.004) * (sine(f, x) + 0.2 * sine(f * 3, x)));
    }
    step++;
  }
};
arp(10, 24, 0.06);
arp(30, 33, 0.05);

// --- Sound effects, on the video's frames --------------------------------

// Key clicks: the terminal command (scene 2, 20 characters a second), its
// one-letter answer, and the slash command in scene 4.
const key = (t) =>
  add(t, 0.03, 0.09, (noise() * 0.4), (x) => Math.exp(-x * 220) * (noise() * 0.7 + sine(1900, x) * 0.3));
for (let i = 0; i < 'paritydesk switch'.length; i++) key(at(240 + 30 + i * 3));
key(at(240 + 300));
for (let i = 0; i < '/paritydesk:switch'.length; i++) key(at(1080 + 40 + i * 3));

// The emphasised "DESTRUCTIVE: none" line.
add(at(240 + 200), 0.5, 0.07, 0, (x) => Math.exp(-x * 7) * (sine(midi(76), x) + 0.5 * sine(midi(83), x)));

// The chip flip: a short rising sweep, then a two-note chime as the new
// account lands. Scene 3 flips at frames 170-215, scene 4 at 238-272.
const flip = (start, end, low, high) => {
  const length = end - start;
  add(start, length, 0.05, 0, (x) => {
    const p = x / length;
    return Math.sin(Math.PI * p) * noise() * 0.6 + Math.sin(Math.PI * p) * sine(300 + 900 * p * p, x) * 0.5;
  });
  for (const [note, delay] of [
    [low, 0],
    [high, 0.09],
  ]) {
    add(end + delay, 1.2, 0.11, delay ? 0.3 : -0.3, (x) => Math.exp(-x * 3.5) * (sine(midi(note), x) + 0.3 * sine(midi(note) * 2, x)));
  }
};
flip(at(600 + 170), at(600 + 215), 76, 83);
flip(at(1080 + 238), at(1080 + 272), 83, 76);

// One tick per checklist item (scene 3, from frame 265, 22 frames apart).
[72, 76, 79, 84].forEach((note, i) => {
  add(at(600 + 265 + i * 22), 0.35, 0.08, 0.5, (x) => Math.exp(-x * 12) * sine(midi(note), x));
});

// The Switch button press in scene 4.
add(at(1080 + 195), 0.08, 0.16, 0, (x) => Math.exp(-x * 60) * (sine(180, x) + noise() * 0.3));

// One soft impact under each of the three safety lines (two seconds apart).
for (let i = 0; i < 3; i++) {
  const t = at(1440 + i * 120);
  add(t, 1.4, 0.3, 0, (x) => Math.exp(-x * 4) * Math.sin(2 * Math.PI * (52 * x + 6 * (1 - Math.exp(-x * 20)))));
  add(t, 1.6, 0.06, 0, (x) => Math.exp(-x * 2.5) * (sine(midi(64 + i * 3), x) + sine(midi(71 + i * 3), x) * 0.6));
}

// The end card: a held A major ninth that rings out.
[45, 57, 61, 64, 71].forEach((note, i) => {
  add(30, 5, i === 0 ? 0.16 : 0.07, (i - 2) / 3, (x) => Math.min(1, x / 0.03) * Math.exp(-x * 0.6) * (sine(midi(note), x) + 0.3 * sine(midi(note) * 2.001, x)));
});

// --- Master: fade the ends, limit softly, write the file -----------------
const wav = Buffer.alloc(44 + N * 4);
wav.write('RIFF', 0);
wav.writeUInt32LE(36 + N * 4, 4);
wav.write('WAVEfmt ', 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(RATE, 24);
wav.writeUInt32LE(RATE * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const t = i / RATE;
  const fade = Math.min(1, t / 0.4) * Math.min(1, (SECONDS - t) / 1.8);
  for (const [channel, offset] of [
    [left, 0],
    [right, 2],
  ]) {
    const sample = Math.tanh(channel[i] * 1.6) * fade * 0.9;
    wav.writeInt16LE(Math.round(sample * 32767), 44 + i * 4 + offset);
  }
}

mkdirSync('out', {recursive: true});
writeFileSync('out/bgm.wav', wav);
// +4 dB brings the peak to about -1.5 dB, loud enough for a phone speaker.
run('ffmpeg', ['-y', '-loglevel', 'error', '-i', 'out/bgm.wav', '-af', 'volume=4dB', '-codec:a', 'libmp3lame', '-b:a', '192k', BGM]);
console.log(BGM);

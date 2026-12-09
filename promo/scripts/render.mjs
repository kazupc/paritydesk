// Renders the video to out/paritydesk-promo.mp4. With public/bgm.mp3 in
// place the track is laid under the whole video; without it the file has
// no audio stream at all.

import {existsSync} from 'node:fs';
import {BGM, COMPOSITION, ENTRY, MP4, run} from './lib.mjs';

const bgm = existsSync(BGM);
console.log(bgm ? `Using ${BGM}` : `No ${BGM}: rendering without audio`);

run('npx', [
  'remotion',
  'render',
  ENTRY,
  COMPOSITION,
  MP4,
  '--codec=h264',
  '--jpeg-quality=95',
  `--props=${JSON.stringify({bgm})}`,
  ...(bgm ? [] : ['--muted']),
]);

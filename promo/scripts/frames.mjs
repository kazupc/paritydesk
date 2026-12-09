// Writes one frame per scene to out/frames, at full size and at 960 px
// wide (the README GIF's width), for checking by eye that nothing
// overflows and that the text stays readable when small.

import {mkdirSync} from 'node:fs';
import {run, still} from './lib.mjs';

const FRAMES = [200, 560, 760, 1000, 1380, 1620, 2040];

mkdirSync('out/frames', {recursive: true});
for (const frame of FRAMES) {
  const full = `out/frames/${frame}.png`;
  still(frame, full);
  run('ffmpeg', ['-y', '-loglevel', 'error', '-i', full, '-vf', 'scale=960:-1:flags=lanczos', `out/frames/${frame}@960.png`]);
  console.log(full);
}

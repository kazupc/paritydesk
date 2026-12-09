// Cuts the short README GIF out of the rendered MP4: the terminal and the
// switch, 4 s to 18 s. Fails when the GIF is over the size limit.
//
// PROMO_GIF_FPS, PROMO_GIF_WIDTH and PROMO_GIF_LIMIT_BYTES override the
// defaults; if the GIF is too large, lower the frame rate first.

import {existsSync, statSync} from 'node:fs';
import {GIF, MP4, run} from './lib.mjs';

const START_SECONDS = 4;
// 14 s reaches the end of the switch scene, so the loop includes the
// tagline that appears at 16.2 s.
const LENGTH_SECONDS = 14;
const fps = Number(process.env.PROMO_GIF_FPS ?? 15);
const width = Number(process.env.PROMO_GIF_WIDTH ?? 960);
const limit = Number(process.env.PROMO_GIF_LIMIT_BYTES ?? 10 * 1024 * 1024);

if (!existsSync(MP4)) {
  console.error(`${MP4} is missing: run "npm run render" first`);
  process.exit(1);
}

run('ffmpeg', [
  '-y',
  '-loglevel',
  'error',
  '-ss',
  String(START_SECONDS),
  '-t',
  String(LENGTH_SECONDS),
  '-i',
  MP4,
  '-vf',
  `fps=${fps},scale=${width}:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`,
  GIF,
]);

const size = statSync(GIF).size;
const mb = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
if (size > limit) {
  console.error(`${GIF} is ${mb(size)}, over the limit of ${mb(limit)}`);
  process.exit(1);
}
console.log(`${GIF}: ${mb(size)} (${width}px wide, ${fps} fps)`);

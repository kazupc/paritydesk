// Shared by the scripts in this folder. Run them through npm (`npm run
// render` and so on) so the working directory is promo/.

import {spawnSync} from 'node:child_process';

export const ENTRY = 'src/index.ts';
export const COMPOSITION = 'Promo';
export const MP4 = 'out/paritydesk-promo.mp4';
export const GIF = 'out/paritydesk-promo-short.gif';
export const POSTER = 'out/poster.png';
export const POSTER_FRAME = 1000;
export const BGM = 'public/bgm.mp3';

// run executes a command, shows its output and stops the script when it fails.
export const run = (command, args) => {
  const result = spawnSync(command, args, {stdio: 'inherit'});
  if (result.status !== 0) {
    console.error(`${command} failed (exit ${result.status ?? result.signal})`);
    process.exit(result.status ?? 1);
  }
};

// capture executes a command and returns what it printed.
export const capture = (command, args) => {
  const result = spawnSync(command, args, {encoding: 'utf8'});
  if (result.status !== 0) {
    console.error(result.stderr);
    console.error(`${command} failed (exit ${result.status ?? result.signal})`);
    process.exit(result.status ?? 1);
  }
  return result.stdout;
};

export const still = (frame, output) =>
  run('npx', ['remotion', 'still', ENTRY, COMPOSITION, output, `--frame=${frame}`, '--log=error']);

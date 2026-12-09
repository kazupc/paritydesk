// Checks the rendered files against the spec: H.264, 1920x1080, 60 fps,
// 35 s; GIF 960 px wide and at most 10 MB. Prints every mismatch and
// exits 1 when there is one.

import {existsSync, statSync} from 'node:fs';
import {BGM, capture, GIF, MP4} from './lib.mjs';

const problems = [];
const expect = (what, got, want) => {
  if (got !== want) problems.push(`${what}: got ${got}, want ${want}`);
};

const probe = (file) =>
  JSON.parse(capture('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]));

for (const file of [MP4, GIF]) {
  if (!existsSync(file)) problems.push(`${file} is missing`);
}

if (existsSync(MP4)) {
  const info = probe(MP4);
  const video = info.streams.find((s) => s.codec_type === 'video');
  expect('mp4 codec', video.codec_name, 'h264');
  expect('mp4 width', video.width, 1920);
  expect('mp4 height', video.height, 1080);
  expect('mp4 frame rate', video.r_frame_rate, '60/1');
  const seconds = Number(info.format.duration);
  if (Math.abs(seconds - 35) > 0.05) problems.push(`mp4 duration: got ${seconds} s, want 35 s`);
  const audio = info.streams.some((s) => s.codec_type === 'audio');
  // With a track in public/, the video must carry it (AAC, as X expects).
  if (existsSync(BGM)) {
    expect('mp4 audio codec', info.streams.find((s) => s.codec_type === 'audio')?.codec_name, 'aac');
  }
  console.log(`${MP4}: ${video.width}x${video.height}, ${video.r_frame_rate} fps, ${seconds.toFixed(2)} s, audio: ${audio ? 'yes' : 'no'}`);
}

if (existsSync(GIF)) {
  const info = probe(GIF);
  expect('gif width', info.streams[0].width, 960);
  // The GIF runs through the terminal and switch scenes, tagline included.
  const gifSeconds = Number(info.format.duration);
  if (Math.abs(gifSeconds - 14) > 0.1) problems.push(`gif duration: got ${gifSeconds} s, want 14 s`);
  const size = statSync(GIF).size;
  if (size > 10 * 1024 * 1024) problems.push(`gif size: ${size} bytes is over 10 MB`);
  console.log(`${GIF}: ${info.streams[0].width}px wide, ${(size / 1024 / 1024).toFixed(2)} MB`);
}

if (problems.length > 0) {
  for (const p of problems) console.error(`FAIL ${p}`);
  process.exit(1);
}
console.log('OK');

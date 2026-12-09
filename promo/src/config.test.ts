import {expect, test} from 'vitest';
import {FPS, GRID, SCENES, TOTAL_FRAMES} from './config';

test('scenes are contiguous and fill the video', () => {
  let cursor = 0;
  for (const s of SCENES) {
    expect(s.from).toBe(cursor);
    cursor += s.duration;
  }
  expect(cursor).toBe(TOTAL_FRAMES);
  expect(TOTAL_FRAMES / FPS).toBe(35);
});

test('every cut sits on the half-second grid', () => {
  for (const s of SCENES) {
    expect(s.from % GRID).toBe(0);
    expect(s.duration % GRID).toBe(0);
  }
});

test('scene order matches the spec', () => {
  expect(SCENES.map((s) => s.id)).toEqual(['hook', 'terminal', 'switch', 'inSession', 'safety', 'end']);
});

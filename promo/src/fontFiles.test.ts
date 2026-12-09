import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {expect, test} from 'vitest';
import {THEME} from './config';
import {FONT_FILES} from './fontFiles';

test('every font file the video loads is in public/fonts', () => {
  expect(FONT_FILES).toHaveLength(5);
  for (const f of FONT_FILES) {
    const path = fileURLToPath(new URL(`../public/fonts/${f.file}`, import.meta.url));
    expect(existsSync(path), f.file).toBe(true);
  }
});

test('both theme families are loaded from files', () => {
  const families = new Set(FONT_FILES.map((f) => f.family));
  expect(families).toEqual(new Set([THEME.fontSans, THEME.fontMono]));
});

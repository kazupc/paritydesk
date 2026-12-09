// The terminal in the video shows paritydesk's real output. These tests
// read the message catalogue and the README from the repository, so a
// wording change there fails here and names the message.

import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {expect, test} from 'vitest';
import {COPY} from './config';

const repo = (path: string) => readFileSync(fileURLToPath(new URL(`../../${path}`, import.meta.url)), 'utf8');
const catalog = repo('internal/i18n/catalog.go');
const readme = repo('README.md');

// cat returns the English text of one catalogue entry, e.g. `PlanHeader`.
const cat = (key: string): string => {
  const m = catalog.match(new RegExp(`^\\s*${key}:\\s+("(?:[^"\\\\]|\\\\.)*"),`, 'm'));
  if (!m) throw new Error(`catalog.go has no entry ${key}`);
  return JSON.parse(m[1]);
};

// gofmt applies the few fmt verbs the catalogue uses: %s, %d and %-Ns.
const gofmt = (format: string, ...args: Array<string | number>): string => {
  let i = 0;
  return format.replace(/%(-?)(\d*)([sd])/g, (_, left: string, width: string, _verb: string) => {
    const s = String(args[i++]);
    if (!width) return s;
    return left ? s.padEnd(Number(width)) : s.padStart(Number(width));
  });
};

test('plan header is the real approximate header', () => {
  expect(COPY.terminal.plan[0]).toBe(gofmt(cat('PlanHeaderApprox'), 'work', 'personal'));
});

test('category rows use the real row format and count words', () => {
  const row = (c: string, parts: string[]) => gofmt(cat('PlanCategory'), c, parts.join('  '));
  expect(COPY.terminal.plan.slice(1, 4)).toEqual([
    row('sessions', [gofmt(cat('CountAdded'), 3), gofmt(cat('CountUpdated'), 2)]),
    row('environments', [gofmt(cat('CountAdded'), 1)]),
    row('sidebar', [gofmt(cat('CountUpdated'), 1)]),
  ]);
});

test('the plan ends with the real no-deletions line', () => {
  expect(COPY.terminal.plan).toHaveLength(5);
  expect(COPY.terminal.plan.at(-1)).toBe(cat('DestructiveNone'));
});

test('question and result are the real strings', () => {
  expect(COPY.terminal.ask).toBe(cat('AskPlan'));
  expect(COPY.terminal.done).toBe(gofmt(cat('SwitchDone'), 'work', 'personal'));
});

test('install lines and slash command appear in the README', () => {
  for (const line of [...COPY.end.install, COPY.inSession.command]) {
    expect(readme).toContain(line);
  }
});

test('only fictional names appear', () => {
  const all = JSON.stringify(COPY);
  expect(all).not.toMatch(/@/);
  const names = all.match(/\b(work|personal)\b/g) ?? [];
  expect(new Set(names)).toEqual(new Set(['work', 'personal']));
});

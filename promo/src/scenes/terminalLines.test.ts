import {expect, test} from 'vitest';
import {COPY} from '../config';
import {terminalLines} from './terminalLines';

// A real `paritydesk switch` prints progress lines between the answered
// question and "Switched from ...". The terminal must therefore stop at
// the answer: showing the result line right after it would drop lines
// from the middle of the real output.
test('the transcript is the command, the plan and the answered question, in order', () => {
  const t = COPY.terminal;
  expect(terminalLines().map((l) => l.text)).toEqual([t.command, ...t.plan, t.ask]);
  expect(terminalLines().at(-1)?.answer?.text).toBe(t.answer);
});

test('the result line can never be appended to the terminal', () => {
  // @ts-expect-error terminalLines takes the frame offset only
  const lines = terminalLines(0, 15);
  expect(lines.map((l) => l.text)).not.toContain(COPY.terminal.done);
});

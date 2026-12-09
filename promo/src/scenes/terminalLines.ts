import {COPY} from '../config';
import type {TermLine} from '../components/Terminal';

// Frames, local to the terminal scene, at which each line appears.
const COMMAND_AT = 30;
const PLAN_AT = [120, 138, 156, 174, 200];
const ASK_AT = 250;
const ANSWER_AT = 300;

// terminalLines returns the whole transcript, top to bottom, with every
// frame shifted by `offset`. The switch scene passes a negative offset so
// it opens on the finished terminal and prints the last line itself.
export const terminalLines = (offset = 0, doneAt?: number): TermLine[] => {
  const t = COPY.terminal;
  const lines: TermLine[] = [
    {text: t.command, at: COMMAND_AT + offset, typed: true, prompt: true},
    ...t.plan.map((text, i) => ({
      text,
      at: PLAN_AT[i] + offset,
      emphasis: i === t.plan.length - 1,
    })),
    {text: t.ask, at: ASK_AT + offset, answer: {text: t.answer, at: ANSWER_AT + offset}},
  ];
  if (doneAt !== undefined) lines.push({text: t.done, at: doneAt});
  return lines;
};

import {COPY} from '../config';
import type {TermLine} from '../components/Terminal';

// Frames, local to the terminal scene, at which each line appears.
const COMMAND_AT = 30;
const PLAN_AT = [120, 138, 156, 174, 200];
const ASK_AT = 250;
const ANSWER_AT = 300;

// terminalLines returns the transcript, top to bottom, with every frame
// shifted by `offset`. The switch scene passes a negative offset so it
// opens on the finished terminal.
//
// The transcript stops at the answered question. The real command goes on
// to print progress lines before "Switched from ...", so that result is
// shown as a caption, never as the next terminal line.
export const terminalLines = (offset = 0): TermLine[] => {
  const t = COPY.terminal;
  return [
    {text: t.command, at: COMMAND_AT + offset, typed: true, prompt: true},
    ...t.plan.map((text, i) => ({
      text,
      at: PLAN_AT[i] + offset,
      emphasis: i === t.plan.length - 1,
    })),
    {text: t.ask, at: ASK_AT + offset, answer: {text: t.answer, at: ANSWER_AT + offset}},
  ];
};

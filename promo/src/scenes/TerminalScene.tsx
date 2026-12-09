import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Terminal} from '../components/Terminal';
import {enter} from '../lib/anim';
import {terminalLines} from './terminalLines';

// Scene 2: `paritydesk switch` in a terminal, the plan, and the answer.
export const TerminalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const p = enter(frame, 0, 24);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <Terminal lines={terminalLines()} opacity={p} scale={0.96 + 0.04 * p} />
    </AbsoluteFill>
  );
};

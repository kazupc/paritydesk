import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COPY, SCENES} from '../config';
import {AccountChip} from '../components/AccountChip';
import {AppWindow} from '../components/AppWindow';
import {Caption} from '../components/Caption';
import {Checklist} from '../components/Checklist';
import {Terminal} from '../components/Terminal';
import {enter, ramp} from '../lib/anim';
import {ACTIVE_SESSION} from './Hook';
import {terminalLines} from './terminalLines';

const TERMINAL_SCENE = SCENES[1].duration;

// Scene 3: the switch itself. The window dims, the chip flips from `work`
// to `personal`, and the window comes back exactly as it was: same
// sessions, same order, same session open. Only the chip changed.
export const SwitchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const terminalOut = ramp(frame, 40, 75);
  const windowIn = enter(frame, 85, 30);
  const dim = ramp(frame, 140, 165) - ramp(frame, 220, 250);
  const flip = ramp(frame, 170, 215);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Terminal
          lines={terminalLines(-TERMINAL_SCENE)}
          opacity={1 - terminalOut}
          scale={1 - 0.04 * terminalOut}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{opacity: windowIn, transform: `translate(-300px, ${-50 + (1 - windowIn) * 30}px)`}}>
          <AppWindow
            chip={<AccountChip from="work" to="personal" progress={flip} />}
            sessions={COPY.sessions}
            activeIndex={ACTIVE_SESSION}
            opacity={1 - 0.86 * dim}
            scale={0.8 - 0.02 * dim}
          />
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 1270, top: 290}}>
        <Checklist items={COPY.carried} startFrame={265} stagger={22} />
      </div>
      {/* The command's result, as a caption once the window is back. */}
      <Caption text={COPY.terminal.done} enterAt={235} exitAt={365} top={904} size={54} />
      <Caption text={COPY.tagline} enterAt={370} top={900} size={62} />
    </AbsoluteFill>
  );
};

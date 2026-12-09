import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COPY} from '../config';
import {AccountChip} from '../components/AccountChip';
import {AppWindow} from '../components/AppWindow';
import {Caption} from '../components/Caption';
import {enter} from '../lib/anim';

export const ACTIVE_SESSION = 1;

// Scene 1: one window on the `work` account, a second account waiting
// behind it.
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const front = enter(frame, 0, 30);
  const back = enter(frame, 50, 40);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{opacity: 0.38 * back, transform: `translate(${150 * back}px, ${70 - 90 * back}px)`}}>
          <AppWindow
            chip={<AccountChip from="personal" />}
            sessions={COPY.sessions}
            activeIndex={ACTIVE_SESSION}
            scale={0.74}
          />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{opacity: front, transform: `translate(${-60 * back}px, ${80 + (1 - front) * 30}px)`}}>
          <AppWindow
            chip={<AccountChip from="work" />}
            sessions={COPY.sessions}
            activeIndex={ACTIVE_SESSION}
            scale={0.8}
          />
        </div>
      </AbsoluteFill>
      <Caption text={COPY.hook} enterAt={24} top={70} size={84} />
    </AbsoluteFill>
  );
};

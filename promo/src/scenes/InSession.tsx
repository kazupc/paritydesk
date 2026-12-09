import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COPY, FPS, THEME} from '../config';
import {AccountChip} from '../components/AccountChip';
import {AppWindow} from '../components/AppWindow';
import {Caption} from '../components/Caption';
import {enter, ramp} from '../lib/anim';
import {typedText} from '../lib/typing';
import {ACTIVE_SESSION} from './Hook';

const TYPE_AT = 40;
const BUTTONS_AT = 130;
const PRESS_AT = 195;

// Scene 4: the same switch from inside a session. The slash command is
// typed, the two buttons appear, Switch is pressed, and the chip flips
// back from `personal` to `work`.
export const InSession: React.FC = () => {
  const frame = useCurrentFrame();
  const windowIn = enter(frame, 0, 24);
  const buttons = enter(frame, BUTTONS_AT, 20) * (1 - ramp(frame, PRESS_AT + 14, PRESS_AT + 26));
  const press = ramp(frame, PRESS_AT, PRESS_AT + 6) - ramp(frame, PRESS_AT + 6, PRESS_AT + 14);
  // Back at full brightness by frame 298, so the `work` chip is on screen
  // for a full second before the cut.
  const dim = ramp(frame, 215, 235) - ramp(frame, 274, 298);
  const flip = ramp(frame, 238, 272);
  const typed = typedText(COPY.inSession.command, frame, TYPE_AT, 20, FPS);
  const [confirm, cancel] = COPY.inSession.buttons;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{opacity: windowIn, transform: `translateY(${80 + (1 - windowIn) * 30}px)`}}>
          <AppWindow
            chip={<AccountChip from="personal" to="work" progress={flip} />}
            sessions={COPY.sessions}
            activeIndex={ACTIVE_SESSION}
            opacity={1 - 0.86 * dim}
            scale={0.8 - 0.02 * dim}
            composer={
              <>
                <span>{typed}</span>
                <div style={{width: 3, height: 30, marginLeft: 2, backgroundColor: THEME.fg}} />
              </>
            }
            overlay={
              <div
                style={{
                  position: 'absolute',
                  left: 36,
                  right: 36,
                  bottom: 116,
                  display: 'flex',
                  gap: 18,
                  padding: 22,
                  borderRadius: 18,
                  border: `1.5px solid ${THEME.line}`,
                  backgroundColor: THEME.panelRaised,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                  opacity: buttons,
                  transform: `translateY(${(1 - buttons) * 16}px)`,
                  fontFamily: THEME.fontSans,
                  fontSize: 28,
                  fontWeight: 600,
                }}
              >
                <div
                  style={{
                    padding: '14px 44px',
                    borderRadius: 12,
                    backgroundColor: THEME.fg,
                    color: THEME.bg,
                    transform: `scale(${1 - 0.07 * press})`,
                    boxShadow: `0 0 0 ${6 * press}px rgba(236,238,242,0.25)`,
                  }}
                >
                  {confirm}
                </div>
                <div
                  style={{
                    padding: '14px 44px',
                    borderRadius: 12,
                    border: `1.5px solid ${THEME.faint}`,
                    color: THEME.muted,
                  }}
                >
                  {cancel}
                </div>
              </div>
            }
          />
        </div>
      </AbsoluteFill>
      <Caption text={COPY.inSession.caption} enterAt={10} top={78} size={66} />
    </AbsoluteFill>
  );
};

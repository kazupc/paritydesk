import React from 'react';
import {useCurrentFrame} from 'remotion';
import {THEME} from '../config';
import {enter, ramp} from '../lib/anim';

// Caption is one centred line of copy that slides in at enterAt and, when
// exitAt is given, fades out over the 18 frames before it.
export const Caption: React.FC<{
  text: string;
  enterAt: number;
  exitAt?: number;
  top?: number;
  size?: number;
}> = ({text, enterAt, exitAt, top = 900, size = 60}) => {
  const frame = useCurrentFrame();
  const p = enter(frame, enterAt);
  const out = exitAt === undefined ? 0 : ramp(frame, exitAt - 18, exitAt);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top,
        textAlign: 'center',
        opacity: p * (1 - out),
        transform: `translateY(${(1 - p) * 24}px)`,
        fontFamily: THEME.fontSans,
        fontSize: size,
        fontWeight: 700,
        letterSpacing: -1,
        color: THEME.fg,
      }}
    >
      {text}
    </div>
  );
};

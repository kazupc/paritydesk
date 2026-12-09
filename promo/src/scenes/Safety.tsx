import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COPY, THEME} from '../config';
import {enter, ramp} from '../lib/anim';

const PER_LINE = 120;

// Scene 5: three short safety statements, one at a time.
export const Safety: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {COPY.safety.map((text, i) => {
        const start = i * PER_LINE;
        const p = enter(frame, start + 4, 24);
        const out = ramp(frame, start + PER_LINE - 16, start + PER_LINE - 2);
        if (frame < start || frame >= start + PER_LINE) return null;
        return (
          <AbsoluteFill
            key={text}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              gap: 44,
              opacity: p * (1 - out),
              fontFamily: THEME.fontSans,
            }}
          >
            <div style={{display: 'flex', gap: 14}}>
              {COPY.safety.map((_, j) => (
                <div
                  key={j}
                  style={{
                    width: j === i ? 64 * p + 12 : 12,
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: j === i ? THEME.fg : THEME.faint,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                fontSize: 104,
                fontWeight: 700,
                letterSpacing: -2.5,
                color: THEME.fg,
                transform: `translateY(${(1 - p) * 28}px)`,
              }}
            >
              {text}
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

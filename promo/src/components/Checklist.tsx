import React from 'react';
import {useCurrentFrame} from 'remotion';
import {THEME} from '../config';
import {enter} from '../lib/anim';

// Checklist ticks its items one after another, `stagger` frames apart.
export const Checklist: React.FC<{items: ReadonlyArray<string>; startFrame: number; stagger: number}> = ({
  items,
  startFrame,
  stagger,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 30, fontFamily: THEME.fontSans}}>
      {items.map((item, i) => {
        const p = enter(frame, startFrame + i * stagger, 20);
        return (
          <div
            key={item}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              opacity: p,
              transform: `translateX(${(1 - p) * 40}px)`,
              fontSize: 44,
              fontWeight: 600,
              color: THEME.fg,
              whiteSpace: 'nowrap',
            }}
          >
            <svg width={48} height={48} viewBox="0 0 48 48">
              <circle cx={24} cy={24} r={22} fill="none" stroke={THEME.fg} strokeWidth={3} opacity={0.35} />
              <path
                d="M14 25 L21 32 L35 17"
                fill="none"
                stroke={THEME.fg}
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={34}
                strokeDashoffset={34 * (1 - p)}
              />
            </svg>
            {item}
          </div>
        );
      })}
    </div>
  );
};

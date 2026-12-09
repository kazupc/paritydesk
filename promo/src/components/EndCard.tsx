import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COPY, THEME} from '../config';
import {enter} from '../lib/anim';

const rise = (p: number): React.CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * 24}px)`,
});

// EndCard: the name, how to install it, where it lives, and the small
// print that says what it is not.
export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const mark = enter(frame, 6, 28);
  const install = enter(frame, 40, 24);
  const url = enter(frame, 70, 24);
  const note = enter(frame, 100, 24);
  return (
    <AbsoluteFill
      style={{alignItems: 'center', justifyContent: 'center', fontFamily: THEME.fontSans, color: THEME.fg}}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 30, ...rise(mark)}}>
        <div style={{position: 'relative', width: 96, height: 64}}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: THEME.accent.work,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 32,
              top: 0,
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: THEME.accent.personal,
              mixBlendMode: 'screen',
            }}
          />
        </div>
        <div style={{fontSize: 136, fontWeight: 700, letterSpacing: -4}}>{COPY.end.wordmark}</div>
      </div>
      <div
        style={{
          marginTop: 64,
          padding: '30px 46px',
          borderRadius: 20,
          border: `1.5px solid ${THEME.line}`,
          backgroundColor: THEME.panel,
          fontFamily: THEME.fontMono,
          fontSize: 40,
          lineHeight: '64px',
          whiteSpace: 'pre',
          ...rise(install),
        }}
      >
        {COPY.end.install.map((line) => (
          <div key={line}>
            <span style={{color: THEME.muted}}>$ </span>
            {line}
          </div>
        ))}
      </div>
      <div style={{marginTop: 44, fontFamily: THEME.fontMono, fontSize: 36, ...rise(url)}}>{COPY.end.url}</div>
      <div
        style={{
          position: 'absolute',
          bottom: 56,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 28,
          color: THEME.muted,
          opacity: note,
        }}
      >
        {COPY.end.note}
      </div>
    </AbsoluteFill>
  );
};

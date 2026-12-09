import React from 'react';
import {AbsoluteFill} from 'remotion';
import {THEME} from '../config';

// Backdrop is the dark stage every scene sits on: a faint grid and one
// soft glow per account colour.
export const Backdrop: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: THEME.bg}}>
    <AbsoluteFill
      style={{
        backgroundImage: `radial-gradient(900px 600px at 12% 8%, ${THEME.accent.work}1F, transparent 70%), radial-gradient(900px 600px at 88% 92%, ${THEME.accent.personal}1F, transparent 70%)`,
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(${THEME.line}55 1px, transparent 1px), linear-gradient(90deg, ${THEME.line}55 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
      }}
    />
  </AbsoluteFill>
);

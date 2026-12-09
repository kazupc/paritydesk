import React from 'react';
import {THEME, type Profile} from '../config';

// AccountChip is the only thing in the window that carries an account
// colour. With `to` and `progress` it flips from one account to the other.
export const AccountChip: React.FC<{from: Profile; to?: Profile; progress?: number}> = ({
  from,
  to,
  progress = 0,
}) => {
  const flipped = to !== undefined && progress >= 0.5;
  const profile = flipped ? to : from;
  const angle = to === undefined ? 0 : flipped ? (progress - 1) * 180 : progress * 180;
  const color = THEME.accent[profile];
  return (
    <div style={{perspective: 600}}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          height: 44,
          padding: '0 20px 0 16px',
          borderRadius: 22,
          border: `2px solid ${color}`,
          backgroundColor: `${color}26`,
          boxShadow: `0 0 28px ${color}40`,
          transform: `rotateX(${angle}deg)`,
          fontFamily: THEME.fontMono,
          fontSize: 24,
          fontWeight: 700,
          color,
        }}
      >
        <div style={{width: 12, height: 12, borderRadius: 6, backgroundColor: color}} />
        {profile}
      </div>
    </div>
  );
};

import React from 'react';
import {AbsoluteFill} from 'remotion';
import {THEME} from './config';

export const Promo: React.FC<{bgm: boolean}> = () => (
  <AbsoluteFill style={{backgroundColor: THEME.bg}} />
);

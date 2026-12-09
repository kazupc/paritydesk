import {interpolate, spring} from 'remotion';
import {FPS} from '../config';

// enter is a 0..1 spring that starts at frame `at` and never overshoots.
export const enter = (frame: number, at: number, durationInFrames = 24): number =>
  spring({frame: frame - at, fps: FPS, config: {damping: 200}, durationInFrames});

// ramp maps frame from [a, b] to [0, 1], clamped on both sides.
export const ramp = (frame: number, a: number, b: number): number =>
  interpolate(frame, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

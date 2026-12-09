import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {SCENES, type SceneId} from './config';
import {Backdrop} from './components/Backdrop';
import {End} from './scenes/End';
import {Hook} from './scenes/Hook';
import {InSession} from './scenes/InSession';
import {Safety} from './scenes/Safety';
import {SwitchScene} from './scenes/SwitchScene';
import {TerminalScene} from './scenes/TerminalScene';

const SCENE_COMPONENTS: Record<SceneId, React.FC> = {
  hook: Hook,
  terminal: TerminalScene,
  switch: SwitchScene,
  inSession: InSession,
  safety: Safety,
  end: End,
};

export const Promo: React.FC<{bgm: boolean}> = () => (
  <AbsoluteFill>
    <Backdrop />
    {SCENES.map((scene) => {
      const Scene = SCENE_COMPONENTS[scene.id];
      return (
        <Sequence key={scene.id} name={scene.id} from={scene.from} durationInFrames={scene.duration}>
          <Scene />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

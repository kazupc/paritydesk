import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {SCENES, type SceneId} from './config';
import {Backdrop} from './components/Backdrop';
import {Hook} from './scenes/Hook';
import {SwitchScene} from './scenes/SwitchScene';
import {TerminalScene} from './scenes/TerminalScene';

const SCENE_COMPONENTS: Partial<Record<SceneId, React.FC>> = {
  hook: Hook,
  terminal: TerminalScene,
  switch: SwitchScene,
};

export const Promo: React.FC<{bgm: boolean}> = () => (
  <AbsoluteFill>
    <Backdrop />
    {SCENES.map((scene) => {
      const Scene = SCENE_COMPONENTS[scene.id];
      return Scene ? (
        <Sequence key={scene.id} name={scene.id} from={scene.from} durationInFrames={scene.duration}>
          <Scene />
        </Sequence>
      ) : null;
    })}
  </AbsoluteFill>
);

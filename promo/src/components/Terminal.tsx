import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FPS, THEME} from '../config';
import {enter} from '../lib/anim';
import {typedText} from '../lib/typing';

const CHARS_PER_SECOND = 20;

export type TermLine = {
  text: string;
  // Frame, local to the scene, at which the line appears.
  at: number;
  // Typed by the user, character by character, instead of printed at once.
  typed?: boolean;
  // Starts with the shell prompt.
  prompt?: boolean;
  emphasis?: boolean;
  // Typed on the same line after the printed text (the answer to a question).
  answer?: {text: string; at: number};
};

// Terminal prints its lines exactly as given; it never rewrites them.
export const Terminal: React.FC<{lines: ReadonlyArray<TermLine>; opacity?: number; scale?: number}> = ({
  lines,
  opacity = 1,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const visible = lines.filter((l) => frame >= l.at);
  const blink = Math.floor(frame / (FPS / 2)) % 2 === 0;
  return (
    <div
      style={{
        width: 1400,
        height: 640,
        opacity,
        transform: `scale(${scale})`,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: THEME.panel,
        border: `1.5px solid ${THEME.line}`,
        borderRadius: 22,
        overflow: 'hidden',
        boxShadow: '0 40px 120px rgba(0,0,0,0.55)',
      }}
    >
      <div
        style={{
          height: 64,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '0 22px',
          borderBottom: `1.5px solid ${THEME.line}`,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: 14, height: 14, borderRadius: 7, backgroundColor: THEME.faint}} />
        ))}
      </div>
      <div
        style={{
          padding: '34px 44px',
          fontFamily: THEME.fontMono,
          fontSize: 36,
          lineHeight: '60px',
          color: THEME.fg,
          whiteSpace: 'pre',
        }}
      >
        {visible.map((line, i) => {
          const last = i === visible.length - 1;
          const shown = line.typed ? typedText(line.text, frame, line.at, CHARS_PER_SECOND, FPS) : line.text;
          const answer =
            line.answer && frame >= line.answer.at
              ? typedText(line.answer.text, frame, line.answer.at, CHARS_PER_SECOND, FPS)
              : '';
          const glow = line.emphasis ? enter(frame, line.at + 6, 30) : 0;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center'}}>
              {line.prompt ? <span style={{color: THEME.muted}}>$ </span> : null}
              <span
                style={
                  line.emphasis
                    ? {
                        margin: '0 -14px',
                        padding: '0 14px',
                        borderRadius: 10,
                        fontWeight: 700,
                        backgroundColor: `rgba(236,238,242,${0.1 * glow})`,
                        boxShadow: `inset 0 0 0 2px rgba(236,238,242,${0.35 * glow})`,
                      }
                    : undefined
                }
              >
                {shown}
              </span>
              <span>{answer}</span>
              {last && blink ? (
                <span style={{display: 'inline-block', width: 20, height: 42, backgroundColor: THEME.fg}} />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

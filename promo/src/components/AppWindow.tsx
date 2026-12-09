import React from 'react';
import {THEME} from '../config';

export const WINDOW_WIDTH = 1280;
export const WINDOW_HEIGHT = 760;

// Widths of the grey bars that stand in for a conversation.
const BARS: ReadonlyArray<{width: number; right?: boolean}> = [
  {width: 420, right: true},
  {width: 760},
  {width: 640},
  {width: 300},
  {width: 360, right: true},
  {width: 700},
  {width: 520},
];

// AppWindow is an abstract desktop app window: a sidebar of sessions, a
// conversation and a composer. It is deliberately not a copy of any real
// app. `opacity` dims the window but never the chip.
export const AppWindow: React.FC<{
  chip: React.ReactNode;
  sessions: ReadonlyArray<string>;
  activeIndex: number;
  opacity?: number;
  scale?: number;
  composer?: React.ReactNode;
  overlay?: React.ReactNode;
}> = ({chip, sessions, activeIndex, opacity = 1, scale = 1, composer, overlay}) => (
  <div style={{position: 'relative', width: WINDOW_WIDTH, height: WINDOW_HEIGHT, transform: `scale(${scale})`}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: THEME.panel,
        border: `1.5px solid ${THEME.line}`,
        borderRadius: 22,
        overflow: 'hidden',
        boxShadow: '0 40px 120px rgba(0,0,0,0.55)',
        fontFamily: THEME.fontSans,
        color: THEME.fg,
      }}
    >
      <div
        style={{
          height: 64,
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
      <div style={{flex: 1, display: 'flex', minHeight: 0}}>
        <div style={{width: 340, padding: '22px 14px', borderRight: `1.5px solid ${THEME.line}`}}>
          {sessions.map((title, i) => (
            <React.Fragment key={title}>
              {i === 0 || i === 2 ? (
                <div
                  style={{
                    padding: i === 0 ? '0 12px 10px' : '22px 12px 10px',
                    fontSize: 17,
                    fontWeight: 600,
                    letterSpacing: 1.2,
                    textTransform: 'uppercase',
                    color: THEME.faint,
                  }}
                >
                  {i === 0 ? 'Pinned' : 'Recent'}
                </div>
              ) : null}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  height: 50,
                  padding: '0 12px',
                  borderRadius: 12,
                  fontSize: 21,
                  fontWeight: i === activeIndex ? 600 : 400,
                  color: i === activeIndex ? THEME.fg : THEME.muted,
                  backgroundColor: i === activeIndex ? THEME.panelRaised : 'transparent',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: i === activeIndex ? THEME.fg : THEME.faint,
                  }}
                />
                {title}
              </div>
            </React.Fragment>
          ))}
        </div>
        <div style={{flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', padding: '28px 36px 28px'}}>
          <div style={{fontSize: 28, fontWeight: 600, marginBottom: 28}}>{sessions[activeIndex]}</div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
            {BARS.map((bar, i) => (
              <div
                key={i}
                style={{
                  alignSelf: bar.right ? 'flex-end' : 'flex-start',
                  width: bar.width,
                  height: bar.right ? 44 : 22,
                  borderRadius: bar.right ? 14 : 8,
                  backgroundColor: bar.right ? THEME.panelRaised : THEME.line,
                }}
              />
            ))}
          </div>
          <div
            style={{
              height: 68,
              display: 'flex',
              alignItems: 'center',
              padding: '0 22px',
              borderRadius: 16,
              border: `1.5px solid ${THEME.line}`,
              backgroundColor: THEME.panelRaised,
              fontFamily: THEME.fontMono,
              fontSize: 26,
            }}
          >
            {composer ?? <div style={{width: 3, height: 30, backgroundColor: THEME.faint}} />}
          </div>
          {overlay}
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', top: 10, right: 18}}>{chip}</div>
  </div>
);

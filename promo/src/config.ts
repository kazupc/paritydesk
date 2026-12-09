// Every number, colour and word of the video lives here. Change the copy
// in COPY and run `npm run render`; src/copy.test.ts checks the terminal
// lines against paritydesk's real output.

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 2100;
// Cuts sit on a half-second grid so a track around 120 BPM lines up.
export const GRID = 30;

export type SceneId = 'hook' | 'terminal' | 'switch' | 'inSession' | 'safety' | 'end';

export const SCENES: ReadonlyArray<{id: SceneId; from: number; duration: number}> = [
  {id: 'hook', from: 0, duration: 240},
  {id: 'terminal', from: 240, duration: 360},
  {id: 'switch', from: 600, duration: 480},
  {id: 'inSession', from: 1080, duration: 360},
  {id: 'safety', from: 1440, duration: 360},
  {id: 'end', from: 1800, duration: 300},
];

export type Profile = 'work' | 'personal';

export const THEME = {
  bg: '#0A0C10',
  panel: '#12151B',
  panelRaised: '#191D25',
  line: '#262B36',
  fg: '#ECEEF2',
  muted: '#8B93A1',
  faint: '#4A5160',
  accent: {work: '#F5A524', personal: '#2DD4BF'} as Record<Profile, string>,
  fontSans: 'Inter',
  fontMono: 'JetBrains Mono',
} as const;

export const COPY = {
  hook: 'Two Claude accounts. One Mac.',
  // Verbatim paritydesk output; only the counts are made up. Lines may be
  // cut from the end, never dropped or reworded in the middle.
  terminal: {
    command: 'paritydesk switch',
    plan: [
      'Plan: work to personal (approximate until Claude quits)',
      '  sessions      +3 new  ~2 updated',
      '  environments  +1 new',
      '  sidebar       ~1 updated',
      'DESTRUCTIVE: none',
    ],
    ask: 'Apply this plan? [y/N] ',
    answer: 'y',
    done: 'Switched from work to personal.',
  },
  carried: ['Sessions', 'Environments', 'Sidebar and pins', 'Worktrees'],
  tagline: 'Everything except the account stays the same.',
  inSession: {
    caption: 'Or switch from inside a Code session.',
    command: '/paritydesk:switch',
    buttons: ['Switch', 'Cancel'],
  },
  safety: ['Never signs you out.', 'No network. No telemetry.', 'Backups before every write.'],
  end: {
    wordmark: 'paritydesk',
    install: ['brew trust kazupc/tap', 'brew install kazupc/tap/paritydesk'],
    url: 'github.com/kazupc/paritydesk',
    note: 'Experimental · macOS · Unofficial. Not affiliated with Anthropic.',
  },
  // Invented session titles for the sidebar. Nothing here is a real session.
  sessions: [
    'Fix flaky login test',
    'Refactor billing module',
    'Draft release notes',
    'Review API pagination',
    'Update onboarding docs',
    'Investigate slow query',
  ],
} as const;

// The font files in public/fonts (latin subsets, SIL Open Font License).
// Kept apart from fonts.ts so tests can read the list without a browser.
export const FONT_FILES: ReadonlyArray<{family: string; weight: string; file: string}> = [
  {family: 'Inter', weight: '400', file: 'inter-latin-400-normal.woff2'},
  {family: 'Inter', weight: '600', file: 'inter-latin-600-normal.woff2'},
  {family: 'Inter', weight: '700', file: 'inter-latin-700-normal.woff2'},
  {family: 'JetBrains Mono', weight: '400', file: 'jetbrains-mono-latin-400-normal.woff2'},
  {family: 'JetBrains Mono', weight: '700', file: 'jetbrains-mono-latin-700-normal.woff2'},
];

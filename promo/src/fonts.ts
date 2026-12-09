import {loadFont} from '@remotion/fonts';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
import {FONT_FILES} from './fontFiles';

// loadFonts holds the render until every font file is loaded and cancels
// it when one is missing, so the video is never drawn in a fallback font.
export const loadFonts = (): Promise<void> => {
  const handle = delayRender('Loading fonts');
  return Promise.all(
    FONT_FILES.map((f) =>
      loadFont({family: f.family, url: staticFile(`fonts/${f.file}`), weight: f.weight}),
    ),
  )
    .then(() => continueRender(handle))
    .catch((err) => cancelRender(err));
};

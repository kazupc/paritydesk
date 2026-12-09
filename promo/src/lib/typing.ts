// typedText returns the part of text that has been typed by `frame`, when
// typing starts at startFrame and runs at charsPerSecond.
export const typedText = (
  text: string,
  frame: number,
  startFrame: number,
  charsPerSecond: number,
  fps: number,
): string => {
  if (frame < startFrame) return '';
  const chars = Math.floor(((frame - startFrame) / fps) * charsPerSecond);
  return text.slice(0, chars);
};

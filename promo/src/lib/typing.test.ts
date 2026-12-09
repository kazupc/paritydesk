import {expect, test} from 'vitest';
import {typedText} from './typing';

const text = 'paritydesk switch';

test('nothing is typed before the start frame', () => {
  expect(typedText(text, 59, 60, 20, 60)).toBe('');
});

test('half a second at 20 characters per second types 10 characters', () => {
  expect(typedText(text, 90, 60, 20, 60)).toBe('paritydesk');
});

test('the whole text stays once typing has finished', () => {
  expect(typedText(text, 6000, 60, 20, 60)).toBe(text);
});

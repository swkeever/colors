import assert from 'node:assert/strict';
import test from 'node:test';
import generateShades from './shades.js';

test('a palette produces nine ordered, bounded shades', () => {
  const shades = generateShades({
    hue: { start: 350, range: 90 },
    saturation: { a: 0, b: 0, c: 150 },
    lightness: { start: 80, range: 90 },
  });
  assert.equal(shades.length, 9);
  assert.deepEqual(shades[0], { hue: 350, saturation: 100, lightness: 80 });
  assert.deepEqual(shades[1], { hue: 0, saturation: 100, lightness: 90 });
  assert.deepEqual(shades[8], { hue: 70, saturation: 100, lightness: 100 });
});

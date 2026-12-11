import { CONFIG } from './config.js';

// 8x8のミニドット絵を16x16に拡大してオフスクリーンCanvasにキャッシュ（超軽量化）
function createPixelSprite(pattern, paletteOverride = {}) {
  const palette = { ...CONFIG.PALETTE, ...paletteOverride };
  const size = pattern.length;
  const scale = CONFIG.TILE_SIZE / size;
  const canvas = document.createElement('canvas');
  canvas.width = CONFIG.TILE_SIZE;
  canvas.height = CONFIG.TILE_SIZE;
  const ctx = canvas.getContext('2d');

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const char = pattern[y][x];
      const color = palette[char];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
  }
  return canvas;
}

// キャラのドット絵定義（8x8）
const CHAR_PATTERN = [
  '..KKKK..',
  '.KSSSSK.',
  '.KSKSKS.',
  '.KSSSSK.',
  '..KBBK..',
  '.KBBBBK.',
  '..KBBK..',
  '..K..K..'
];

export const SPRITES = {
  playerSelf: createPixelSprite(CHAR_PATTERN),
  playerOther: createPixelSprite(CHAR_PATTERN, { 'B': '#cc3333' })
};

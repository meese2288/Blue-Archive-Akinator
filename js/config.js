export const CONFIG = {
  TILE_SIZE: 16,     // 1マス = 16x16ドット
  VIEW_COLS: 20,     // 画面横マス数 (320 / 16)
  VIEW_ROWS: 15,     // 画面縦マス数 (240 / 16)
  MOVE_SPEED: 1.5,   // 移動速度（px/frame）
  PALETTE: {
    '.': null,       // 透明
    'K': '#1a1a1a',  // 黒（輪郭）
    'S': '#ffcc99',  // 肌色
    'B': '#3366cc',  // 服（青）
    'R': '#cc3333',  // 服（赤・他プレイヤー用）
    'W': '#ffffff',  // 白
    'G': '#4a7c36',  // 草地
    'T': '#234419',  // 木・壁
    'U': '#3a6ea5',  // 水辺
  }
};

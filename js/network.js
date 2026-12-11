// 将来的にFirebaseやWebSocketをここに繋ぐ
export class NetworkManager {
  constructor(selfPlayer) {
    this.selfPlayer = selfPlayer;
    this.otherPlayers = new Map();

    // 動作確認用のダミー他プレイヤー
    this.otherPlayers.set('bot1', { id: 'bot1', name: 'Guest_01', x: 160, y: 120, dir: 1 });
  }

  sync() {
    // ここで自分の座標を送信し、他プレイヤーの座標を受信する予定
    // 現在はダミープレイヤーを左右に歩かせるテスト処理
    const bot = this.otherPlayers.get('bot1');
    if (bot) {
      bot.x += bot.dir * 0.5;
      if (bot.x > 220 || bot.x < 140) bot.dir *= -1;
    }
  }

  getOtherPlayers() {
    return Array.from(this.otherPlayers.values());
  }
}

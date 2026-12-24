# うんちゲームズ

うんちを題材にした暇つぶしゲームをまとめて紹介するサイトです。

**▶ 開く: https://work-furukawa.github.io/unchi-games/**

## ゲームを追加する

1. `js/games.js` の `games` の末尾に1件足す（公開した順に並びます）

   ```js
   {
     id: 'unchi-xxx',          // リポジトリ名。URL と画像名はここから決まる
     title: 'うんち〇〇',
     description: '遊び方がわかる短い説明。',
     devices: 'スマホ・PC',    // 「スマホ専用」「スマホ横向き・PC」など
     color: '#7cc4cc',         // ドアの色。紺色の文字が読める明るい色
   },
   ```

2. プレイ画面の画像を `img/thumbs/unchi-xxx.jpg` に置く（600×600 の JPEG）
3. `npm test` で、記入漏れや画像の置き忘れがないか確認する

HTML や CSS の変更は不要です。

## 開発

ビルドは不要です。外部ライブラリも使っていません。

```sh
npm start   # http://localhost:8000 で開く(python3 を使用)
npm test    # テスト(Node.jsが必要)
```

ES Modules を使っているため、`index.html` を直接ダブルクリックしても動きません。

### 構成

- `js/games.js` 紹介するゲームの一覧
- `js/main.js` 一覧からドアを作る、ヘッダーと「あき / 使用中」の切り替え
- `style.css` 見た目
- `img/thumbs/` サムネイル
- `img/ogp.png` SNS などで共有したときの画像
- `tests/` 一覧の記入漏れと画像の確認
- `docs/superpowers/` 設計書と実装計画

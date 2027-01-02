# うんちゲームズ

うんちを題材にした暇つぶしゲームをまとめて紹介するサイトです。

**▶ 開く: https://work-furukawa.github.io/unchi-games/**

## 紹介しているゲーム

| ゲーム | リポジトリ |
|---|---|
| [うんちキャッチャー](https://work-furukawa.github.io/unchi-catcher/) | https://github.com/work-furukawa/unchi-catcher |
| [うんち障害物競争](https://work-furukawa.github.io/unchi-obstacle-course/) | https://github.com/work-furukawa/unchi-obstacle-course |
| [うんちペア](https://work-furukawa.github.io/unchi-pairs/) | https://github.com/work-furukawa/unchi-pairs |
| [うんちシュート](https://work-furukawa.github.io/unchi-shot/) | https://github.com/work-furukawa/unchi-shot |
| [うんちクイックタップ](https://work-furukawa.github.io/unchi-quick-tap/) | https://github.com/work-furukawa/unchi-quick-tap |
| [うんち連打](https://work-furukawa.github.io/unchi-mashing/) | https://github.com/work-furukawa/unchi-mashing |
| [うんちスワイプ](https://work-furukawa.github.io/unchi-swipe/) | https://github.com/work-furukawa/unchi-swipe |
| [うんち刺し](https://work-furukawa.github.io/unchi-stab/) | https://github.com/work-furukawa/unchi-stab |
| [うんち型合わせ](https://work-furukawa.github.io/unchi-insert/) | https://github.com/work-furukawa/unchi-insert |
| [うんち飛行](https://work-furukawa.github.io/unchi-flight/) | https://github.com/work-furukawa/unchi-flight |
| [うんちストップ](https://work-furukawa.github.io/unchi-stop/) | https://github.com/work-furukawa/unchi-stop |
| [うんち叩き](https://work-furukawa.github.io/unchi-whacks/) | https://github.com/work-furukawa/unchi-whacks |
| [うんちチキンレース](https://work-furukawa.github.io/unchi-chicken-game/) | https://github.com/work-furukawa/unchi-chicken-game |
| [うんちどーれだ？](https://work-furukawa.github.io/unchi-which-one/) | https://github.com/work-furukawa/unchi-which-one |
| [うんち泳ぎ](https://work-furukawa.github.io/unchi-swim/) | https://github.com/work-furukawa/unchi-swim |
| [うんちスライドパズル](https://work-furukawa.github.io/unchi-sliding-puzzle/) | https://github.com/work-furukawa/unchi-sliding-puzzle |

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
3. この README の「紹介しているゲーム」に1行足す
4. `npm test` で、記入漏れや画像の置き忘れがないか確認する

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

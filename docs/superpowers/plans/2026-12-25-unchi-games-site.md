# うんちゲーム紹介サイト 実装計画

**目的:** 7本のゲームを「トイレの個室」のドアとして並べる1ページのサイトを作る。

**設計書:** `docs/superpowers/specs/2026-12-25-unchi-games-site-design.md`

**構成:** ビルドなしの HTML / CSS / ES Modules。`js/games.js` のデータから `js/main.js` がドアを作る。

## 守ること

- 外部ライブラリなし（フォントのみ Google Fonts）
- パスはすべて相対（`/unchi-games/` の下で公開するため）
- 既存ゲームのリポジトリは変更しない

## 特に確かめること

1. ゲームから「戻る」で帰ったとき、「使用中」のまま残らない
2. 新しいタブで開く操作（Cmd / Ctrl クリック）では「使用中」にならない
3. サムネイルを置き忘れたらテストで気づける
4. JavaScript が使えなくても、行き先（GitHub）が示される
5. キーボードで選んだドアが固定ヘッダーの裏に隠れない

## 手順

- [x] **1. データとテスト** `js/games.js`, `tests/games.test.js`, `package.json`
  - `games`（配列）と `gameUrl(id)`、`thumbPath(id)` を公開する
  - 必須項目、id の重複、id の形式、色の形式、600×600 JPEG の有無をテスト。画像がない状態で失敗することを確認する
- [x] **2. 画像** `img/logo.svg`, `img/thumbs/<id>.jpg`
  - 全7本のプレイ中の画面を撮影。手順1のテストが通ることを確認する
- [x] **3. ページ** `index.html`, `style.css`, `js/main.js`
  - モック `stalls-v3.html` の見た目を移す
  - `pageshow` で「あき」に戻す
- [x] **4. 共有用画像** `img/ogp.png`（1200×630）
- [x] **5. README と CI** `README.md`, `.github/workflows/test.yml`, `.gitignore`
- [x] **6. ブラウザ確認** 幅 320 / 390 / 768 / 1280px と横向き、リンク7本、キーボード操作、「戻る」の動作

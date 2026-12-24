import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { games, gameUrl, thumbPath } from '../js/games.js';

const root = new URL('../', import.meta.url);

// JPEG の SOF マーカーから幅と高さを読む
function jpegSize(buf) {
  assert.equal(buf.readUInt16BE(0), 0xffd8, 'JPEG ではありません');
  let i = 2;
  while (i < buf.length) {
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error('画像の大きさを読み取れません');
}

test('id が重複していない', () => {
  const ids = games.map((g) => g.id);
  assert.deepEqual(ids, [...new Set(ids)]);
});

test('id からゲームのURLが決まる', () => {
  assert.equal(gameUrl('unchi-swipe'), 'https://work-furukawa.github.io/unchi-swipe/');
});

for (const [i, game] of games.entries()) {
  const name = game.id ?? `${i + 1}番目のゲーム`;

  test(`${name}: 必要な項目がそろっている`, () => {
    for (const key of ['id', 'title', 'description', 'devices', 'color']) {
      assert.ok(typeof game[key] === 'string' && game[key].trim(), `${key} がありません`);
    }
    assert.match(game.id, /^[a-z0-9-]+$/);
    assert.match(game.color, /^#[0-9a-f]{6}$/i);
  });

  test(`${name}: 600×600 のサムネイルがある`, () => {
    const file = new URL(thumbPath(game.id), root);
    assert.ok(existsSync(file), `${thumbPath(game.id)} を置いてください`);
    assert.deepEqual(jpegSize(readFileSync(file)), { width: 600, height: 600 });
  });
}

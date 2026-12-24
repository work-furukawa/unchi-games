import { games, gameUrl, thumbPath } from './games.js';

const $ = (id) => document.getElementById(id);

function createStall(game, index) {
  const stall = $('stall').content.cloneNode(true);
  const find = (selector) => stall.querySelector(selector);

  find('.door').href = gameUrl(game.id);
  find('.door').style.setProperty('--door', game.color);
  find('.thumb').loading = index < 4 ? 'eager' : 'lazy';
  find('.thumb').src = thumbPath(game.id);
  // 狭い画面で折り返すときは「うんち」の後ろで区切る
  find('.title').append(...game.title.split(/(?<=^うんち)/).flatMap((part, i) => (i ? [document.createElement('wbr'), part] : [part])));
  find('.description').textContent = game.description;
  find('.devices').textContent = game.devices;
  return stall;
}

function setOccupied(door, occupied) {
  door.classList.toggle('occupied', occupied);
  door.querySelector('.lock').textContent = occupied ? '使用中' : 'あき';
}

$('stalls').append(...games.map(createStall), $('coming-soon').content.cloneNode(true));

$('stalls').addEventListener('click', (e) => {
  const door = e.target.closest('a.door');
  // 新しいタブで開く操作では、このページに残るので「使用中」にしない
  if (!door || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  setOccupied(door, true);
});

// ゲームから「戻る」で帰ってきたときは、押したときの状態のまま復元されることがある
window.addEventListener('pageshow', () => {
  document.querySelectorAll('.door.occupied').forEach((door) => setOccupied(door, false));
});

const updateHeader = () => $('site-header').classList.toggle('slim', window.scrollY > 40);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

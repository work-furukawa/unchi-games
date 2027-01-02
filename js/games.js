// 紹介するゲームの一覧。公開した順に表示するので、新しいゲームは末尾に足す。
// id はリポジトリ名。ゲームのURLとサムネイルのファイル名はここから決まる。
export const games = [
  {
    id: 'unchi-catcher',
    title: 'うんちキャッチャー',
    description: '塀の上の動物が落とすうんちを、左右に動いて拾う。',
    devices: 'スマホ・PC',
    color: '#9fd3a8',
  },
  {
    id: 'unchi-obstacle-course',
    title: 'うんち障害物競争',
    description: 'ジャンプでうんちをよけて、どこまで走れるかな？',
    devices: 'スマホ横向き・PC',
    color: '#f9c4d8',
  },
  {
    id: 'unchi-pairs',
    title: 'うんちペア',
    description: '同じうんちを2枚つづけてタップ。全部流すまでのタイムに挑戦。',
    devices: 'スマホ・PC',
    color: '#a9dcd6',
  },
  {
    id: 'unchi-shot',
    title: 'うんちシュート',
    description: '八方から迫るうんちを、スッポンで撃ちまくる。',
    devices: 'スマホ・PC',
    color: '#ff8f5c',
  },
  {
    id: 'unchi-quick-tap',
    title: 'うんちクイックタップ',
    description: '消える前にタップ。小さいうんちほど高得点。',
    devices: 'スマホ・PC',
    color: '#b9e6a0',
  },
  {
    id: 'unchi-mashing',
    title: 'うんち連打',
    description: '10秒から60秒、ひたすら連打。自己ベストをめざす。',
    devices: 'スマホ・PC',
    color: '#ff9fb8',
  },
  {
    id: 'unchi-swipe',
    title: 'うんちスワイプ',
    description: 'スワイプ、長押し、円を描いてうんちをやっつける。',
    devices: 'スマホ専用',
    color: '#7cc4cc',
  },
  {
    id: 'unchi-stab',
    title: 'うんち刺し',
    description: '落ちてくるうんちを、横から飛び出す棒で刺す。小さいほど高得点。',
    devices: 'スマホ・PC',
    color: '#c9b3f2',
  },
  {
    id: 'unchi-insert',
    title: 'うんち型合わせ',
    description: 'うんちをドラッグして、同じ形の型にはめる。15秒から60秒の勝負。',
    devices: 'スマホ・PC',
    color: '#8fc1f5',
  },
  {
    id: 'unchi-flight',
    title: 'うんち飛行',
    description: 'タップでふわっと浮いて、障害物をよけながらどこまでも飛ぶ。',
    devices: 'スマホ・PC',
    color: '#ffb65c',
  },
  {
    id: 'unchi-stop',
    title: 'うんちストップ',
    description: '震えたお尻を刺して、うんちを止める。3回もらしたら終わり。',
    devices: 'スマホ・PC',
    color: '#f0a3e0',
  },
  {
    id: 'unchi-whacks',
    title: 'うんち叩き',
    description: '飛び出すうんちを、引っ込む前に叩く。30秒でどれだけ叩ける？',
    devices: 'スマホ・PC',
    color: '#b5d94c',
  },
  {
    id: 'unchi-chicken-game',
    title: 'うんちチキンレース',
    description: '落ちてくるうんちを、顔ギリギリで止める。近いほど好記録。',
    devices: 'スマホ・PC',
    color: '#e0bd92',
  },
  {
    id: 'unchi-which-one',
    title: 'うんちどーれだ？',
    description: '隙間を駆け抜けたうんちを当てる。何問続けて正解できるか。',
    devices: 'スマホ・PC',
    color: '#86dcb4',
  },
  {
    id: 'unchi-swim',
    title: 'うんち泳ぎ',
    description: '魚をよけて、海を遠くまで泳ぐ。20秒以内の息つぎを忘れずに。',
    devices: 'スマホ・PC',
    color: '#ff9d8a',
  },
  {
    id: 'unchi-sliding-puzzle',
    title: 'うんちスライドパズル',
    description: 'バラバラになったうんちの絵を揃える。絵は全部で100種類。',
    devices: 'スマホ・PC',
    color: '#a8b2f5',
  },
];

export const gameUrl = (id) => `https://work-furukawa.github.io/${id}/`;
export const thumbPath = (id) => `img/thumbs/${id}.jpg`;

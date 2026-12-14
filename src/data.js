export const SHOT_EXP = 30
export const EXP_PER_LV = 100
export const lvOf = (e) => Math.floor(e / EXP_PER_LV) + 1
const TITLES = ['みならい旅人', 'かけだし冒険家', '旅のたつじん', 'ベテラン冒険家', '世界のなかま', 'でんせつの旅人', 'ぬいぐるみ大王']
export const titleOf = (lv) => TITLES[Math.min(lv, TITLES.length) - 1]
export const pick = (a) => a[Math.floor(Math.random() * a.length)]

export const SPOTS = [
  { id: 'paris', name: 'パリ', line: 'おおきな鉄のとうが見えるよ！' },
  { id: 'kyoto', name: '京都', line: 'あかい鳥居のむこうは ゆうやけ！' },
  { id: 'egypt', name: 'エジプト', line: 'ピラミッドだ！ すながあつい〜！' },
  { id: 'newyork', name: 'ニューヨーク', line: 'ビルのあかりが きらきらしてる！' },
  { id: 'london', name: 'ロンドン', line: 'ビッグ・ベンのかねが きこえるよ！' },
  { id: 'rome', name: 'ローマ', line: 'コロッセオ！ むかしの闘技場なんだって' },
  { id: 'sydney', name: 'シドニー', line: 'ヨットの帆みたいな オペラハウスだ！' },
  { id: 'hawaii', name: 'ハワイ', line: 'ヤシの木とうみ！ ひとやすみしたいな〜' },
  { id: 'swiss', name: 'スイス', line: 'とがった山が まっしろだよ！' },
  { id: 'sf', name: 'サンフランシスコ', line: 'ゴールデンゲートブリッジだ！ きりがふかいね〜' },
]

// pick(photo) が返した値が重複なく溜まり、goal に達したら達成
export const QUESTS = [
  { id: 'first', name: 'はじめての記念撮影', desc: 'どこでもいいので 1まい さつえいしよう', goal: 1, reward: 50, pick: (p) => p.id },
  { id: 'warp', name: '違う街へワープして撮影', desc: '2つの街で さつえいしよう', goal: 2, reward: 80, pick: (p) => p.spotId },
  { id: 'pose', name: 'おちゃめポーズ', desc: 'はんてん か かいてん で 2まい さつえい', goal: 2, reward: 60, pick: (p) => (p.flip || p.rot !== 0 ? p.id : null) },
  { id: 'big', name: 'どアップ！', desc: '2ばい いじょうの大きさで さつえい', goal: 1, reward: 50, pick: (p) => (p.scale >= 2 ? p.id : null) },
  { id: 'polaroid', name: 'ポラロイドの思い出', desc: 'ポラロイドわくで 2まい さつえい', goal: 2, reward: 60, pick: (p) => (p.frame === 'polaroid' ? p.id : null) },
  { id: 'sea', name: 'うみのある街へ', desc: 'シドニーとハワイで さつえい', goal: 2, reward: 80, pick: (p) => (['sydney', 'hawaii'].includes(p.spotId) ? p.spotId : null) },
  { id: 'europe', name: 'ヨーロッパめぐり', desc: 'パリ・ロンドン・ローマ・スイスで さつえい', goal: 4, reward: 120, pick: (p) => (['paris', 'london', 'rome', 'swiss'].includes(p.spotId) ? p.spotId : null) },
  { id: 'five', name: '5つの街をたずねて', desc: '5つの街で さつえいしよう', goal: 5, reward: 100, pick: (p) => p.spotId },
  { id: 'shots10', name: 'おもいでコレクター', desc: '10まい さつえいしよう', goal: 10, reward: 100, pick: (p) => p.id },
  { id: 'world', name: '世界一周の旅', desc: '10の街 ぜんぶで さつえいしよう', goal: 10, reward: 250, pick: (p) => p.spotId },
]

export const LINES = {
  move: ['ここがいいかな？', 'よいしょ、よいしょ！', 'ここでポーズをとるよ！'],
  scale: ['おおきくなったり ちいさくなったり！', 'どれくらいの大きさがいい？'],
  rot: ['ころころ〜！', 'めがまわる〜！'],
  flip: ['くるっ！ むきをかえたよ！', 'こっちむきも かわいいでしょ？'],
}

// 約翰福音第十五章：我是葡萄樹，你們是枝子；我的朋友；從世界中揀選
import { Actor, SKY, at, bg, fire, growingVine, later, vineyard } from './gospel.js';
import { after, board, crowd, dim, face, gleam, jesusAt, named, one, petal, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { country, town } from './stages.js';

const ELEVEN = ['約翰', '彼得', '雅各', '安得烈', '腓力', '多馬', '馬太', '巴多羅買', '達太'];
const abideInMe = scene(
  { goal: '走到一棵葡萄樹前', set: () => { country({ ...SKY.gold }, 'vineland', { mood: 'light', flowers: 0.4, trees: [], hill: 1.6 }); const vine = growingVine(pos(at(5.8, 6.2)), { step: 1 }); return { vine, jesus: jesusAt(3, { z: -0.6 }), keeper: put('家主', 9.6, { left: true, label: '栽培的人', z: -0.8 }), dry: null }; },
    tell: s => [[1, 4, { '我是真葡萄樹': [named(s.jesus), () => s.vine.grow(2), 'light', 'harp'], '我父是栽培的人': [named(s.keeper), 'flute'], '他就剪去': [() => { s.dry = new Actor('drybranch', pos(8.6), -0.5, { y: 2.4, scale: 0.5, sink: 0, shadow: false }); bg(s.dry.birth?.(0.2)); }, face(s.keeper, 'pray'), after(0.5, () => { const from = s.dry.p.y; let k = 0; const fall = () => { k += 0.06; s.dry.p.y = Math.max(0.8, from - k * k * 3); if (s.dry.p.y > 0.8) later(0.03, fall); }; fall(); }), 'clang'], '結果子更多': [() => s.vine.grow(3), 'chime'], '你們要常在我裡面': [shine(s.jesus, 1.4), 'heart'] }],
      [5, 8, { '我是葡萄樹，你們是枝子': [board('我是葡萄樹，你們是枝子', { small: true, seconds: 7, y: at(9.4, 7.4) }), tone('light'), 'horn', 'harp'], '這人就多結果子': [() => s.vine.grow(4), petal(50), 'light'], '扔在火裡燒了': [() => { s.flame = fire(pos(8.6), -0.4, 0.8, 0.5, 0.9); }, after(3, () => s.dry?.remove?.()), 'crackle', 'low'], '你們多結果子': [() => gleam(s.vine, '#d8b4ff', 40, 3)(), 'chime'] }], [9, 11, { '我愛你們': [rayUpon(s.jesus, 0.8), 'heart'], '叫你們的喜樂可以滿足': [petal(60), 'timbrel', 'flute'] }]] });

const myFriends = scene(
  { goal: '走到門徒中間', set: () => { vineyard({ ...SKY.dusk }, { mood: 'rest' }); return { jesus: jesusAt(5, { face: 'down', glow: 0.5 }), men: [...twelve([2, 4], 1.4, { names: ELEVEN, spacing: at(1.1, 0.95) }), ...twelve([3, 5], 6.4, { names: ELEVEN.slice(4), spacing: at(1.1, 0.95), left: true })] }; },
    tell: s => [[12, 17, { '你們要彼此相愛': [named(s.jesus), board('你們要彼此相愛'), 'heart', 'harp'], '人為朋友捨命': [pic('cross', 2.3, 5), tone('still'), 'low', 'heart'], '我乃稱你們為朋友': [board('我乃稱你們為朋友', { small: true, seconds: 5 }), one(s.men, 0.14, man => gleam(man, '#ffe0a8', 14, 1.5)), shine(s.jesus, 1.6), tone('light'), 'light', 'horn'], '是我揀選了你們': [one(s.men, 0.2, man => { man.named?.(1.6); }), 'chime'], '結果子': [pic(['cluster', 'cluster', 'cluster'], 1.4), 'harp'] }, 3.4]] });

const chosenOutOfWorld = scene(
  { goal: '走到街上的人群旁邊', set: () => { town('storm', 'salem', { mood: 'hold', env: { hemiI: 1 } }); const people = crowd([3, 8], 7, { spacing: at(1, 1.05), z: -1.8 }); people.look('side', true); return { people, men: twelve([3, 6], 2.2, { names: ELEVEN, spacing: at(0.95, 0.9) }), jesus: jesusAt(1, { glow: 0.4 }) }; },
    tell: s => [[18, 21, { '世人若恨你們': [face(s.people, 'up'), 'rumble'], '從世界中揀選了你們': [board('我從世界中揀選了你們', { small: true }), ray(3.4, 0.7, 1.1), 'light', 'horn'], '僕人不能大於主人': 'breath', '他們若逼迫了我': [shake(0.08, 1.4), dim(0.7, 0.6), 'drum'] }], [22, 25, { '他們就沒有罪': 'low', '他們無故地恨我': [pic('scroll', 1.8, 3), dim(0.6, 0.5), 'low'] }], [26, 27, { '真理的聖靈': [pic('sky:dove', 2), dim(1.05, 0.95), sky('dusk', 4), 'wind', 'harp'], '你們也要作見證': [board('你們也要作見證'), face(s.men, 'pray'), tone('light'), 'horn'] }]] });

export const SCENES = [abideInMe, myFriends, chosenOutOfWorld];

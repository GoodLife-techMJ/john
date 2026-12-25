// 約翰福音第十九章：你們看這個人；母親和門徒；成了；園子裡的新墳墓
import { SKY, at, bearCross, bg, holding, recast } from './gospel.js';
import { after, board, cry, dim, face, go, jesusAt, named, pic, put, ray, rayUpon, scene, shake, sky, tone } from './playbook.js';
import { burialGarden, judgement, theHill } from './passion.js';
import { road } from './stages.js';

const HILL_SIGN = { y: at(9.4, 7) };
const beholdTheMan = scene(
  { goal: '走進巡撫的衙門', set: () => judgement({ mood: 'grief' }),
    tell: s => [[1, 5, { '將耶穌鞭打了': [dim(0.3, 0.24, 0.8), face(s.jesus, 'down'), 'low'], '用荊棘編做冠冕': [pic('thorncrown', 1.6, 4), 'breath'], '給他穿上紫袍': [() => recast(s.jesus, '穿朱紅袍的耶穌'), 'low'], '我查不出他有甚麼罪來': [dim(0.9, 0.8, 1.4), named(s.pilate), 'drum'], '你們看這個人': [board('你們看這個人！', { seconds: 5 }), rayUpon(s.jesus, 0.7, 0.8), tone('still'), 'harp'] }],
      [6, 11, { '釘他十字架！釘他十字架': [shake(0.16, 2), face(s.people, 'pray'), 'rumble', 'drum'], '越發害怕': [face(s.pilate, 'glum'), 'low'], '耶穌卻不回答': [named(s.jesus), 'breath'], '若不是從上頭賜給你的': [ray('centre', 0.6), 'harp'] }],
      [12, 16, { '就不是該撒的忠臣': [shake(0.1, 1.6), pic('denarius', 1.6, 3), 'rumble'], '鋪華石處': [board('鋪華石處', { tone: 'stone' }), 'thud'], '看哪，這是你們的王': [rayUpon(s.jesus, 0.6), 'horn'], '除掉他': [shake(0.16, 2), 'rumble', 'thunder'], '交給他們去釘十字架': [dim(0.34, 0.28), 'low'] }]] });

const motherAndDisciple = scene(
  { goal: '走在往城外的路上', set: () => { road('ash', 'salem', { mood: 'grief', env: { hemiI: 1.05 } }); const jesus = jesusAt(4, { name: '被綁的耶穌', glow: 0.3, speed: 0.7 }); return { jesus, guards: ['兵丁', '第二個兵丁'].map((name, i) => put(name, 1.6 + i * 5.2, { z: -1.9, label: '', speed: 0.7 })) }; },
    tell: s => [[17, 17, { '背著自己的十字架': [() => bearCross(s.jesus), named(s.jesus), 'creak'], '出來': [() => [s.jesus, ...s.guards].forEach(man => bg(man.go(man.p.x + at(1.8, 3), man.p.z))), 'step', 'harp'] }]] },
  { set: () => ({ ...theHill(SKY.ash, { people: at(2, 5) }) }),
    tell: s => [[18, 22, { '他們就在那裡釘他': [ray('centre', 0.5), 'low'], '猶太人的王': [board('猶太人的王，拿撒勒人耶穌', { small: true, tone: 'wood', seconds: 6, ...HILL_SIGN }), 'breath'], '用希伯來': [face(s.people, 'up'), 'scribble'], '我已經寫上了': 'thud' }], [23, 24, { '拿他的衣服分為四分': [pic('robe', 1.6), 'low'], '只要拈鬮': 'pop' }]] },
  { set: () => ({ ...theHill(SKY.ash, { people: 0 }), mother: put('馬利亞', at(5.6, 4.4), { label: '母親', face: 'up' }), john: put('約翰', at(7.4, 6), { left: true, face: 'up', label: '他所愛的那門徒' }), women: ['那個馬利亞', '抹大拉的馬利亞'].map((name, i) => put(name, at(2.4, 1.6) + i * at(1.4, 1.2), { z: -2, face: 'up', label: '' })) }),
    tell: s => [[25, 27, { '有他母親': [named(s.mother), cry([s.mother, ...s.women], 5), 'low'], '看，你的兒子': [named(s.john), ray('centre', 0.7), 'heart', 'harp'], '看，你的母親': [board('看，你的母親！', { seconds: 5, ...HILL_SIGN }), face(s.john, 'side', true), face(s.mother, 'side'), tone('still'), 'harp'], '接她到自己家裡去了': [go(s.john, at(6.7, 5.5)), after(1.2, () => [s.mother, s.john].forEach(person => bg(person.go(person.p.x - at(1, 2), person.p.z)))), 'heart', 'flute'] }, 4]] });

const itIsFinished = scene(
  { goal: '走到山腳下，遠遠地站著', set: () => theHill({ ...SKY.deepnight, top: '#0a0a14', mid: '#181828', bot: '#2c2838', fog: '#181824', stars: 0, hemiI: 0.7, keyI: 0.5 }, { people: at(1, 3), women: at(2, 3) }),
    tell: s => [[28, 30, { '我渴了': [board('我渴了', { ...HILL_SIGN }), 'breath', 'low'], '盛滿了醋': [pic('jar', 1.5, 3), 'low'], '成了！': [board('成了！', { seconds: 7, ...HILL_SIGN }), ray('centre', 1, 0.9), shake(0.08, 2), 'light', 'harp', tone('light')], '將靈魂交付': [face(s.women, 'glum'), cry(s.women, 6), after(1, tone(null)), 'breath'] }, 6]] },
  { set: () => theHill({ ...SKY.dusk, hemiI: 0.8 }, { people: 0, women: 0, officer: false }),
    tell: () => [[31, 37, { '安息日是個大日': 'breath', '見他已經死了': [dim(0.6, 0.5), 'low'], '有血和水流出來': [ray('centre', 0.6, 0.6), 'splash', 'harp'], '叫你們也可以信': [ray('centre', 0.8, 0.8), 'light'], '骨頭一根也不可折斷': [pic(['scroll', 'beast:sheep'], 1.7), 'chime'], '仰望自己所扎的人': [sky('ember', 4), 'horn'] }, 4]] });

const newTombInGarden = scene(
  { goal: '傍晚，走進園子', set: () => { const garden = burialGarden(), joseph = put('亞利馬太的約瑟', 2), nico = put('尼哥底母', 0.4, { speed: 1.6 }); holding(nico, 'jar', { dx: 0.5, dy: 0.6, scale: 0.6 }); return { garden, joseph, nico }; },
    tell: s => [[38, 40, { '有亞利馬太人約瑟': [named(s.joseph), 'breath'], '就暗暗地': 'low', '又有尼哥底母': [named(s.nico), go(s.nico, 3.2), pic(['human:pharisee:down:plum', 'star'], 1.8, 3), 'step'], '用細麻布加上香料裹好了': [pic('gravecloth', 1.7), face([s.joseph, s.nico], 'bow'), 'harp'] }], [41, 42, { '一座新墳墓': [() => s.garden.shine(0.5), 'chime'], '把耶穌安放在那裡': [go(s.joseph, at(6, 5.4), { z: -2.2, pose: 'bow' }), go(s.nico, at(4.6, 4.2), { z: -2, pose: 'bow' }), () => { s.garden.shine(0, 3); }, sky('night', 5, { stars: 1.4 }), tone('still'), 'breath', 'low'] }, 6]], close: 2.4 });

export const SCENES = [beholdTheMan, motherAndDisciple, itIsFinished, newTombInGarden];

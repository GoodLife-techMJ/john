// 約翰福音第六章：五個大麥餅；是我，不要怕；生命的糧；永生之道
import { SKY, at, basketFor, bg, boatAt, inTheBoat, onUpdate, sparkle, standAt, synagogue, tween } from './gospel.js';
import { board, count, crowd, dim, face, gleam, go, jesusAt, named, off, one, petal, pic, pos, put, ray, rayUpon, scene, shake, shine, shiver, sky, tone, twelve } from './playbook.js';
import { onTheHill, shore } from './stages.js';

const fiveBarleyLoaves = scene(
  { goal: '走上山坡', set: () => { const hill = onTheHill('morning', { count: [4, 9], twelve: [2, 4], pose: 'side' }); const boy = put('孩童', 4.6, { z: -0.6 }); return { ...hill, boy }; },
    tell: s => [[1, 4, { '渡過加利利海': 'splash', '耶穌上了山': [named(s.jesus), 'step'], '逾越節近了': 'chime' }], [5, 9, { '從哪裡買餅': 'breath', '二十兩銀子': [pic('silvercoins', 1.5, 3), 'low'], '有一個孩童': [named(s.boy), pic(['bread', 'bread', 'bread', 'bread', 'bread', 'fish', 'fish'], at(1, 1.2)), 'pop'] }],
      [10, 13, { '你們叫眾人坐下': [face(s.people, 'sit'), 'wind'], '耶穌拿起餅來': [face(s.jesus, 'pray'), rayUpon(s.jesus, 0.8), 'light', 'harp'], '他們吃飽了': [one(s.people, 0.06, man => gleam(man, '#ffe0a0', 6)), 'flute'], '裝滿了十二個籃子': [() => s.men.forEach(man => basketFor(man)), count('籃子', 0, 12, '個', 1.6), 'horn'] }], [14, 15, { '先知': [face(s.people, 'pray'), 'timbrel'], '強逼他作王': [pic('crown', 1.5, 2.6), 'low'], '獨自又退到山上去': [off(s.jesus, 1, 1.4), sky('dusk', 3), 'step', 'breath'] }]] });

const itIsI = scene(
  { goal: '晚上，走到海邊', set: () => { shore('night', { mood: 'night', boats: [] }); boatAt(at(14, 16.4)); return { men: twelve([4, 8], 1, { spacing: at(0.95, 0.9) }) }; },
    tell: s => [[16, 17, { '他的門徒下海邊去': [named(s.men[0]), go(s.men, 5, { gap: 0.9 }), 'step'], '天已經黑了': [dim(0.6, 0.5), 'breath'] }]] },
  { set: () => { const boat = inTheBoat({ ...SKY.night, stars: 0.8, deep: '#081838', shallow: '#305c84' }, { storm: 0.7, centre: at(6.6, 7), middle: 10.4 }), men = twelve([3, 4], -1.2, { z: -0.9, spacing: at(0.85, 1), face: 'glum' }), jesus = jesusAt(12, { z: -2.6, hidden: true, glow: 0.5, left: true }); jesus.a.mesh.visible = false; standAt(jesus, -0.3); return { boat, men, jesus }; },
    tell: s => [[18, 21, { '忽然狂風大作': [() => s.boat.to(1.1, 1.4), shake(0.14, 2.4), 'wind', 'thunder'], '搖櫓': [face(s.men, 'bow'), 'creak'], '看見耶穌在海面上走': [() => { s.jesus.a.mesh.visible = true; s.jesus.appear(1.4); bg(tween(5, t => { s.jesus.p.x = pos(12) + (pos(7.6) - pos(12)) * t; })); onUpdate(() => { if (Math.random() < 0.2) sparkle({ p: { x: s.jesus.p.x, y: -0.6, z: -2.4 } }, '#c8e4ff', 3, 0.3); }); }, shiver(s.men), 'harp'], '是我，不要怕': [board('是我，不要怕', { seconds: 5, z: -0.6 }), shine(s.jesus, 1.8), () => s.boat.calm(2), 'light', tone('light')], '船立時到了': [face(s.men, 'pray'), sky('dawn', 3, { stars: 0 }), 'splash', 'horn'] }, 5]] });

const breadOfLife = scene(
  { goal: '第二天，走到海的那邊', set: () => { shore('morning'); const people = crowd([4, 9], 6, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(3.4), people }; },
    tell: s => [[22, 27, { '第二日': 'bird', '往迦百農去找耶穌': [named(s.jesus), 'splash'], '因吃餅得飽': [pic('bread', 1.5, 3), 'low'], '存到永生的食物': [ray(3.4, 0.6), 'harp'] }], [28, 34, { '這就是做': [board('信　神所差來的', { small: true }), 'chime'], '在曠野吃過嗎哪': [pic(['human:moses:down:wool', 'bread'], 1.8), petal(50), 'flute'], '從天上來的糧': [ray(3.4, 0.7, 0.9), 'light'], '常將這糧賜給我們': [face(s.people, 'pray'), 'heart'] }],
      [35, 40, { '我就是生命的糧': [board('我就是生命的糧', { seconds: 6 }), shine(s.jesus, 1.8, 5), pic('bread', 1.8), 'light', 'harp', tone('light')], '我總不丟棄他': [rayUpon(s.jesus, 0.8), 'heart'], '在末日卻叫他復活': [sky('gold', 3), 'horn'], '得永生': 'chime' }]] });

const cameDownFromHeaven = scene(
  { goal: '走進迦百農的會堂', set: () => { synagogue({ mood: 'hold' }); const people = crowd([4, 9], 6, { z: -1.9, spacing: at(0.95, 1.05) }); people.look('side', true); return { jesus: jesusAt(3.4, { face: 'down' }), people }; },
    tell: s => [[41, 46, { '私下議論他': [one(s.people, 0.12, man => face(man, 'side', Math.random() < 0.5)), 'low'], '約瑟的兒子': [pic(['human:joseph:down:clay', 'human:mary:down:sky'], 1.7, 3), 'low'], '你們不要大家議論': [named(s.jesus), 'breath'], '蒙　神的教訓': [pic('scroll', 1.8, 3), 'scribble'] }], [47, 52, { '信的人有永生': [board('信的人有永生'), 'horn'], '還是死了': 'low', '生命的糧；': [shine(s.jesus, 1.4), pic('bread', 1.8), 'light', 'harp'], '彼此爭論': [face(s.people, 'side'), 'rumble'] }],
      [53, 59, { '你們若不吃人子的肉': [pic(['bread', 'winecup'], 1.6, 5), tone('still'), 'harp'], '常在我裡面': [rayUpon(s.jesus, 0.7), 'heart'], '永遠活著': [ray(3.4, 0.8), 'light'] }]] });

const toWhomShallWeGo = scene(
  { goal: '走到會堂外面', set: () => { shore('dusk', { mood: 'grief' }); boatAt(at(14.6, 18)); return { jesus: jesusAt(4.4), men: twelve([4, 9], 0, { spacing: at(0.95, 0.9), z: -2 }), leaving: crowd([3, 7], 6, { spacing: at(1, 1.05) }) }; },
    tell: s => [[60, 65, { '這話甚難': [face(s.leaving, 'glum'), 'low'], '升到他原來所在之處': [ray(4.4, 0.5), 'harp'], '就是靈，就是生命': [board('就是靈，就是生命', { small: true }), shine(s.jesus), 'light'] }], [66, 71, { '多有退去的': [off(s.leaving, 1, 1.8), dim(0.8, 0.7), 'step', 'breath'], '你們也要去嗎': [named(s.jesus), face(s.jesus, 'side', true), board('你們也要去嗎？'), tone('still')], '你有永生之道': [() => s.men[0].named(2.4), board('你有永生之道，我們還歸從誰呢', { small: true, seconds: 5 }), face(s.men, 'pray'), rayUpon(s.jesus, 0.8), 'heart', 'horn'], '有一個是魔鬼': [dim(0.6, 0.5), 'rumble'] }, 4]] });

export const SCENES = [fiveBarleyLoaves, itIsI, breadOfLife, cameDownFromHeaven, toWhomShallWeGo];

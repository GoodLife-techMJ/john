// 約翰福音第三章：風隨著意思吹；神愛世人；新郎的朋友
import { CENTRE, SKY, at, farTown, firstLight, lampFor, later, onUpdate } from './gospel.js';
import { R, board, crowd, dim, face, go, jesusAt, named, off, petal, pic, pos, put, ray, rayUpon, scene, sky, tone } from './playbook.js';
import { P as sparks } from './stagecraft.js';
import { country, river, town } from './stages.js';

// 風：一陣一陣吹過去的光點
const breeze = strength => { onUpdate(dt => { if (R() < dt * 18 * strength.k) sparks().emit({ x: CENTRE - at(7, 13) + R() * 3, y: 1 + R() * 4, z: -2 + R() * 3, vx: 4 + R() * 3, vy: (R() - 0.5) * 0.6, life: 2.6, size: 0.05, color: '#d8ecff', bright: 1.2, sw: 1.4 }); }); return strength; };
const byNight = scene(
  { goal: '夜裡，走上屋頂', set: () => { town({ ...SKY.deepnight, stars: 1.7 }, 'salem', { mood: 'night' }); const nico = put('尼哥底母', 7.4, { left: true }); lampFor(nico, { strength: 1.3 }); return { nico, jesus: jesusAt(3.6, { glow: 0.3 }), wind: breeze({ k: 0 }) }; },
    tell: s => [[1, 4, { '名叫尼哥底母': [named(s.nico), go(s.nico, 5.4), 'step', tone('still')], '夜裡來見耶穌': 'breath', '人若不重生': [named(s.jesus), board('人若不重生，就不能見　神的國', { small: true }), 'harp'], '人已經老了': [face(s.nico, 'down'), 'low'] }],
      [5, 10, { '從水和聖靈生的': [pic('sky:dove', 1.7), 'splash'], '風隨著意思吹': [() => { s.wind.k = 1.4; }, 'wind', 'flute'], '不曉得從哪裡來': 'wind', '怎能有這事呢': [face(s.nico, 'up'), 'breath'] }], [11, 15, { '沒有人升過天': ['star', ray(4.5, 0.5)], '摩西在曠野怎樣舉蛇': [pic(['human:moses:down:wool', 'pole'], 1.9), 'crackle'], '人子也必照樣被舉起來': [pic('cross', 2.3), 'low', 'harp'], '都得永生': [ray(4.5, 0.8, 0.9), 'light'] }]] });

const godSoLoved = scene(
  { goal: '留在星空底下', set: () => { country({ ...SKY.deepnight, stars: 1.8 }, 'judea', { mood: 'still', hill: 2 }); const towns = [[-1, 3], [4, 7], [9, 5]].map(([k, seed], i) => farTown(pos(k), -12 - i % 2 * 2, { scale: at(0.44, 0.54), seed })); return { towns, light: firstLight(CENTRE, at(7.4, 6), { z: -10 }), jesus: jesusAt(3.4, { glow: 0.4, face: 'down' }), nico: put('尼哥底母', 6, { left: true }) }; },
    tell: s => [[16, 18, { '愛世人': [board('　神愛世人', { seconds: 7 }), () => s.light.to(0.55, 4), 'heart', 'light', 'harp', tone('light')], '甚至將他的獨生子賜給他們': [rayUpon(s.jesus, 0.9, 1), 'horn'], '反得永生': [() => s.towns.forEach((town, i) => later(i * 0.5, () => town.light(0.8))), 'star', 'chime'], '乃是要叫世人因他得救': [sky('dawn', 6, { stars: 0.6 }), petal(60), 'harp'] }], [19, 21, { '光來到世間': [() => s.light.to(0.8, 2), 'light'], '不愛光，倒愛黑暗': [dim(0.6, 0.5), 'low'], '但行真理的必來就光': [dim(1.1, 1.1), go(s.nico, 4.8), 'step', 'horn'] }, 4]] });

const bridegroomsFriend = scene(
  { goal: '走到水多的地方', set: () => { river('morning'); return { john: put('施洗約翰', 5), men: ['同伴', '少年人'].map((name, i) => put(name, 7 + i * 1.3, { left: true, label: i ? '' : '約翰的門徒' })), people: crowd([1, 4], 0, { z: -2 }) }; },
    tell: s => [[22, 26, { '猶太地': 'step', '因為那裡水多': 'splash', '眾人都往他那裡去了': [named(s.men[0]), off(s.people, 1, 2), 'low'] }], [27, 30, { '若不是從天上賜的': [named(s.john), 'harp'], '新郎的朋友': [pic(['human:bridegroom:down:linen', 'human:virgin:down:rose'], 1.9), 'flute', 'timbrel'], '他必興旺，我必衰微': [board('他必興旺，我必衰微', { small: true, seconds: 5 }), face(s.john, 'bow'), ray(1, 0.8, 1), 'light', 'horn'] }], [31, 36, { '從天上來的是在萬有之上': [sky('glory', 3), 'light'], '賜聖靈給他是沒有限量的': [pic('sky:dove', 1.8), 'harp'], '父愛子': 'heart', '信子的人有永生': [ray(5, 0.8, 1), tone('light'), 'horn'] }]] });

export const SCENES = [byNight, godSoLoved, bridegroomsFriend];

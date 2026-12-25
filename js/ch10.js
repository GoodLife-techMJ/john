// 約翰福音第十章：羊圈的門；好牧人為羊捨命；誰也不能奪去
import { Actor, Beast, CENTRE, at, bg, later, portico, thing } from './gospel.js';
import { board, crowd, dim, face, gleam, go, jesusAt, named, off, one, petal, pic, pos, put, ray, scene, shake, shine, tone } from './playbook.js';
import { country, river, town } from './stages.js';

const herdAt = (places, kinds = ['sheep', 'sheep', 'sheepb', 'sheep', 'sheep', 'sheepb', 'sheep', 'sheep']) => places.map((k, i) => new Beast(kinds[i % kinds.length], pos(k), -0.6 - i % 3 * 0.7, { s: 0.76, sp: 1.3 }));
const doorOfTheFold = scene(
  { goal: '走到羊圈旁邊', set: () => { country('morning', 'pasture', { hill: 2 }); const fold = new Actor('foldgate:shut', pos(6), -2.6, { scale: at(0.74, 0.92) }), flock = herdAt([4.4, 6, 7.6, 9, 3.4].slice(0, at(4, 5))); flock.forEach(beast => { beast.p.z = -3.5; }); return { fold, flock, shepherd: put('好牧人', 1.4, { label: '羊的牧人', speed: 1.1 }), porter: put('雇工', 4.4, { z: -1.9, label: '看門的' }), thief: put('買賣人', at(9.6, 11), { z: -3.6, left: true, label: '賊' }) }; },
    tell: s => [[1, 6, { '從別處爬進去': [named(s.thief), 'low'], '才是羊的牧人': [named(s.shepherd), go(s.shepherd, 3.4), 'step', 'flute'], '看門的就給他開門': [() => s.fold.setArt('foldgate:open'), off(s.thief, 1, 4), 'creak'], '他按著名叫自己的羊': [one(s.flock, 0.4, beast => gleam(beast, '#ffe8b0', 10, 1)), 'sheep', 'chime'], '就在前頭走': [() => { s.shepherd.go(pos(11), 0.2); s.flock.forEach((beast, i) => later(0.5 + i * 0.4, () => bg(beast.go(pos(6), -2.6).then(() => beast.go(pos(9.4 - i * 1.3), -0.2 - i % 2 * 0.5))))); }, 'sheep', 'step', 'flute'], '不明白所說的': 'breath' }]] },
  { set: () => { country('gold', 'pasture', { hill: 2, flowers: 0.6, mood: 'light' }); thing('foldgate:open', pos(6), -2.8, { scale: at(0.74, 0.92) }); return { jesus: jesusAt(6, { z: -1.9 }), flock: herdAt([1.6, 3.4, 8.6, 10.2, 0].slice(0, at(4, 5))) }; },
    tell: s => [[7, 10, { '我就是羊的門': [board('我就是羊的門', { seconds: 5 }), shine(s.jesus, 1.6), 'light', 'harp'], '盜賊來': [pic('beast:fox', 1.6, 3), 'low'], '出入得草吃': ['sheep', 'flute'], '得的更豐盛': [petal(60), ray(6, 0.7, 1), tone('light'), 'horn'] }]] });

const goodShepherd = scene(
  { goal: '傍晚，走上山坡', set: () => { country('dusk', 'pasture', { hill: 2.4, mood: 'rest' }); return { jesus: jesusAt(4.6), hireling: put('雇工', 7, { left: true, speed: 5 }), wolf: new Beast('wolf', pos(14), -1.4, { s: 0.9, sp: 3 }), flock: herdAt([5.8, 6.6, 8, 9, 3].slice(0, at(4, 5))) }; },
    tell: s => [[11, 15, { '我是好牧人': [named(s.jesus), board('我是好牧人', { seconds: 5 }), shine(s.jesus, 1.4), 'harp', tone('light')], '好牧人為羊捨命': [pic('cross', 2), 'heart'], '他看見狼來': [() => bg(s.wolf.go(pos(10), -1)), dim(0.6, 0.5), off(s.hireling, -1, 6), 'low', 'step'], '趕散了羊群': [() => s.flock.forEach((beast, i) => bg(beast.go(beast.p.x + (i % 2 ? 1.6 : -1.6), beast.p.z))), shake(0.08, 1.2), 'sheep'], '我認識我的羊': [go(s.jesus, 7.4), () => later(0.8, () => bg(s.wolf.go(pos(18), -1.4))), dim(1, 0.9), () => s.flock.forEach((beast, i) => later(1 + i * 0.2, () => bg(beast.go(pos(5.6 - i * 0.9), -0.3 - i % 3 * 0.5)))), 'sheep', 'flute'] }],
      [16, 18, { '我另外有羊': [pic(['beast:sheep', 'beast:sheepb', 'beast:goat'], 1.4), 'sheep'], '歸一個牧人': [board('合成一群，歸一個牧人', { small: true }), petal(40), 'horn'], '是我自己捨的': [ray(7.4, 0.7), 'light', 'harp'] }]] },
  { set: () => { town('dusk', 'salem'); const people = crowd([5, 12], 3, { spacing: at(1.05, 1.02) }); return { people }; },
    tell: s => [[19, 21, { '起了紛爭': [face(s.people, 'side'), 'rumble'], '被鬼附著': [shake(0.06, 1), 'low'], '叫瞎子的眼睛開了': [pic('eye', 1.9), 'chime'] }]] });

const noOneCanSnatch = scene(
  { goal: '冬天，走進所羅門的廊下', set: () => { portico({ centre: CENTRE }); const people = crowd([4, 8], 6, { spacing: at(1, 1.05) }); return { jesus: jesusAt(1, { speed: 1 }), people }; },
    tell: s => [[22, 26, { '是冬天的時候': 'wind', '在殿裡所羅門的廊下行走': [named(s.jesus), go(s.jesus, 3.4), 'step'], '猶太人圍著他': [face(s.people, 'side', true), 'low'], '我奉我父之名': [ray(3.4, 0.5), 'harp'] }], [27, 30, { '我的羊聽我的聲音': [pic(['beast:sheep', 'ear'], 1.6), 'sheep'], '我又賜給他們永生': 'light', '誰也不能從我手裡': [board('誰也不能從我手裡把他們奪去', { small: true, seconds: 5 }), pic('hand', 1.9), 'heart'], '我與父原為一': [board('我與父原為一', { seconds: 5 }), shine(s.jesus, 1.8, 5), 'horn', tone('light')] }],
      [31, 39, { '又拿起石頭來要打他': [one(s.people, 0.1, man => face(man, 'bow')), dim(0.6, 0.5), shake(0.08, 1.4), 'rumble'], '許多善事': [face(s.jesus, 'down'), pic(['eye', 'bread', 'winecup'], 1.5), 'chime'], '豈不是寫著': [pic('scroll', 1.8, 3), 'scribble'], '父在我裡面': 'harp', '逃出他們的手': [off(s.jesus, -1, 3), 'step'] }]] },
  { set: () => { river('gold'); return { jesus: jesusAt(3.6), people: crowd([4, 9], 6, { spacing: at(1, 1.05) }) }; },
    tell: s => [[40, 42, { '又往約旦河外去': [named(s.jesus), 'splash'], '指著這人所說的': [pic('human:john:down:camelhair', 1.9, 3), 'harp'], '信耶穌的人就多了': [face(s.people, 'pray'), petal(40), 'horn', 'flute'] }]] });

export const SCENES = [doorOfTheFold, goodShepherd, noOneCanSnatch];

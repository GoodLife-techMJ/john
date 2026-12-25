// 約翰福音第二十章：兩個人同跑；馬利亞；門都關了；多馬
import { SKY, angelAt, at, later } from './gospel.js';
import { board, cry, dim, face, gleam, go, jesusAt, named, one, petal, pic, pos, put, ray, rayUpon, scene, shiver, sky, tone, twelve } from './playbook.js';
import { TOMB, burialGarden } from './passion.js';
import { indoors } from './stages.js';

const TEN = ['彼得', '約翰', '雅各', '安得烈', '腓力', '馬太', '巴多羅買', '達太', '亞勒腓的兒子雅各', '奮銳黨的西門'];
const bothRan = scene(
  { goal: '天還黑的時候，走進園子', set: () => ({ garden: burialGarden({ ...SKY.night, stars: 0.8 }, { flowers: 0.6 }), mary: put('抹大拉的馬利亞', 1, { speed: 1.6 }) }),
    tell: s => [[1, 2, { '抹大拉的馬利亞來到墳墓那裡': [named(s.mary), go(s.mary, 4.4), 'step'], '看見石頭': [face(s.mary, 'up'), () => s.garden.shine(0.5, 1.4), 'low'], '就跑來見': [go(s.mary, -4), 'step', 'drum'] }]] },
  { set: () => ({ garden: burialGarden({ ...SKY.dawn, stars: 0.3 }, { flowers: 0.7, mood: 'light' }), peter: put('彼得', -2.4, { speed: 3 }), john: put('約翰', -2, { speed: 4.2, label: '那門徒' }) }),
    tell: s => [[3, 7, { '往墳墓那裡去': [go(s.john, at(5.6, 5.2)), go(s.peter, at(4.2, 3.8)), 'step', 'drum'], '跑得更快': [named([s.john, s.peter]), 'wind'], '低頭往裡看': [face(s.john, 'bow'), () => s.garden.shine(0.5, 1), pic('gravecloth', 1.8, 3), 'light'], '進墳墓裡去': [go(s.peter, at(6.4, 6), { z: -2.2, pose: 'bow' }), 'step'], '裹頭巾': [pic(['gravecloth', 'headcloth'], 1.7, 4), 'chime'] }], [8, 10, { '看見就信了': [go(s.john, at(5.6, 5.2), { z: -2.2, pose: 'up' }), gleam(s.john, '#ffe8b0', 24, 1.6), 'heart', 'harp'], '必要從死裡復活': [ray(at(7.2, 6.6), 0.6, 0.9), 'light'], '回自己的住處去了': [go([s.peter, s.john], -5), 'step'] }]] });

const maryMagdalene = scene(
  { goal: '再走回墳墓外面', set: () => ({ garden: burialGarden({ ...SKY.dawn }, { flowers: 0.9 }), mary: put('抹大拉的馬利亞', 4.4, { face: 'glum' }), angels: [-1.5, 1.5].map(dx => angelAt(TOMB() + dx, { z: -2.4 })), jesus: jesusAt(1.6, { name: '復活的耶穌', hidden: true, glow: 0.2, label: '' }) }),
    tell: s => [[11, 13, { '站在墳墓外面哭': [cry(s.mary, 7), named(s.mary), 'low'], '就見兩個天使': [() => s.angels.forEach((angel, i) => later(i * 0.4, () => angel.come(1))), 'light'], '你為甚麼哭': [face(s.mary, 'up'), 'harp'] }],
      [14, 16, { '看見耶穌站在那裡': [() => s.jesus.appear(1), face(s.mary, 'side', true), 'breath'], '以為是看園的': 'low', '馬利亞。': [board('馬利亞', { seconds: 5 }), rayUpon(s.jesus, 0.9, 1), tone('light'), 'light', 'harp'], '拉波尼': [face(s.mary, 'pray'), gleam(s.mary, '#ffe8b0', 40, 1.6), sky('gold', 4), petal(80), 'heart', 'horn'] }, 4], [17, 18, { '升上去見我的父': [ray(1.6, 0.8), 'chime'], '我已經看見了主': [board('我已經看見了主', { seconds: 5 }), () => s.mary.go(pos(13), -0.6), 'step', 'timbrel', 'horn'] }]] });

const doorsShut = scene(
  { goal: '晚上，走進門徒的屋子', set: () => { indoors(0.62, { mood: 'night' }); return { men: twelve([4, 9], at(4.8, 4.2), { left: true, names: TEN, spacing: at(0.95, 0.9), face: 'glum' }), jesus: jesusAt(2.6, { name: '復活的耶穌', hidden: true, glow: 0.5 }) }; },
    tell: s => [[19, 20, { '門都關了': [shiver(s.men), 'thud', 'low'], '站在當中': [() => { s.jesus.appear(1.2); s.jesus.named(2.6); }, rayUpon(s.jesus, 0.8), dim(1.06, 1), 'light'], '願你們平安': [board('願你們平安！', { seconds: 5 }), face(s.men, 'up', true), 'harp', tone('light')], '把手和肋旁指給他們看': [pic('hand', 1.9), 'heart'], '就喜樂了': [face(s.men, 'pray'), 'timbrel'] }], [21, 23, { '我也照樣差遣你們': [board('我也照樣差遣你們', { small: true }), 'horn'], '向他們吹一口氣': [one(s.men, 0.1, man => gleam(man, '#e0f0ff', 14, 1.7)), pic('sky:dove', 1.8), 'wind', 'breath'], '誰的罪就赦免了': [rayUpon(s.jesus, 0.7), 'chime'] }]] });

const thomas = scene(
  { goal: '走到多馬旁邊', set: () => { indoors(0.8, { mood: 'rest' }); return { thomas: put('多馬', 3, { face: 'down' }), men: twelve([3, 7], 5.2, { left: true, names: TEN, spacing: at(0.95, 0.9) }) }; },
    tell: s => [[24, 25, { '稱為低土馬的多馬': [named(s.thomas), 'breath'], '我們已經看見主了': [face(s.men, 'pray'), 'chime'], '我總不信': [face(s.thomas, 'glum'), pic('hand', 1.7, 3), 'low'] }]] },
  { set: () => { indoors(0.84, { mood: 'still' }); return { thomas: put('多馬', 5.4, { left: true }), men: twelve([3, 7], 6.8, { left: true, names: TEN, spacing: at(0.95, 0.9) }), jesus: jesusAt(3, { name: '復活的耶穌', hidden: true, glow: 0.5 }) }; },
    tell: s => [[26, 29, { '過了八日': 'chime', '站在當中': [() => s.jesus.appear(1.2), rayUpon(s.jesus, 0.8), 'light', 'harp'], '伸過你的指頭來': [named(s.thomas), go(s.thomas, 4.5), pic('hand', 1.9), 'heart'], '我的主！我的': [face(s.thomas, 'bow'), board('我的主！我的　神！', { seconds: 6 }), gleam(s.thomas, '#ffe8b0', 40, 1.4), dim(1.1, 1), tone('light'), 'horn', 'harp'], '那沒有看見就信的有福了': [board('那沒有看見就信的有福了', { small: true, seconds: 5 }), petal(60), 'light', 'timbrel'] }], [30, 31, { '沒有記在這書上': [pic('scroll', 2), 'scribble'], '就可以因他的名得生命': [ray(3, 0.9, 1), 'heart', 'harp'] }, 4]] });

export const SCENES = [bothRan, maryMagdalene, doorsShut, thomas];

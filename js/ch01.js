// 約翰福音第一章：太初有道；道成了肉身；曠野的人聲；神的羔羊；你們來看；無花果樹底下
import { Actor, CENTRE, SKY, angelAt, at, dot, doveDescends, firstLight, later, lights } from './gospel.js';
import { board, crowd, dim, face, gleam, go, jesusAt, named, petal, pic, pos, put, ray, rayUpon, scene, shine, sky, tone } from './playbook.js';
import { country, river, road, town, wilderness } from './stages.js';

const VOID = { ...SKY.deepnight, top: '#020208', mid: '#04040c', bot: '#080812', fog: '#05050c', hemi: '#5c6488', stars: 0, hemiI: 0.22, keyI: 0.12, bloom: 0.6, vig: 0.66 };
const inTheBeginning = scene(
  { goal: '走進黑暗裡', set: () => { country(VOID, 'judea', { mood: 'void', grass: 0, flowers: 0, trees: [], hill: 0.2 }); return { light: firstLight(CENTRE, at(5.6, 4.8)), stars: lights(500) }; },
    tell: s => [[1, 5, { '太初有道': [() => s.light.to(0.16, 3), tone('still'), 'breath'], '道就是　神': [() => s.light.to(0.5, 3), 'light', 'harp'], '萬物是藉著他造的': [() => s.light.to(0.9, 4), () => { for (let i = 0; i < 260; i++) dot(s.stars, CENTRE + (Math.random() - 0.5) * at(14, 34), 1.6 + Math.random() * at(11, 7), -9, { colour: ['#ffe8a8', '#fff8e0', '#c8dcff'][i % 3], size: 0.1 + Math.random() * 0.24, delay: Math.random() * 5 }); }, 'star', 'horn', dim(0.6, 0.4, 4)], '生命在他裡頭': [pic(['bough', 'sky:dove', 'fish', 'beast:deer'].slice(0, at(3, 4)), 1.6), 'flute', 'bird'], '光照在黑暗裡': [() => s.light.to(1.05, 3), board('光照在黑暗裡', { seconds: 6, y: at(9.4, 7.2) }), sky({ ...SKY.night, stars: 1.6, hemiI: 0.9 }, 4), tone('light'), 'light', 'harp'] }, 4.4]] });

const wordBecameFlesh = scene(
  { goal: '走到約翰旁邊', set: () => { wilderness('dawn', { mood: 'still' }); return { john: put('施洗約翰', 5, { face: 'down' }), light: firstLight(CENTRE, at(6.4, 5.2), { z: -9 }) }; },
    tell: s => [[6, 13, { '名叫約翰': [named(s.john), 'harp'], '要為光作見證': [face(s.john, 'up'), () => s.light.to(0.5, 3), 'light'], '那光是真光': [ray(5, 0.6, 1), 'chime'], '世界卻不認識他': 'low', '作　神的兒女': [pic(['human:boy:down:sky', 'human:girl:down:rose', 'human:boy:down:moss'], 1.6), 'heart', 'flute'] }]] },
  { set: () => { town('morning', 'north', { mood: 'light' }); const people = crowd([3, 7], 5.8, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(3.6, { face: 'down', glow: 0.4 }), people }; },
    tell: s => [[14, 18, { '道成了肉身': [named(s.jesus), rayUpon(s.jesus, 0.9, 1), board('道成了肉身', { seconds: 5 }), 'light', 'harp', tone('light')], '充充滿滿地有恩典有真理': [petal(60), gleam(s.people, '#ffe8b0', 8), 'horn'], '律法本是藉著摩西傳的': [pic(['human:moses:down:wool', 'slab'], 1.8), 'drum'], '將他表明出來': [shine(s.jesus, 1.6, 5), 'chime'] }, 4]] });

const voiceInWilderness = scene(
  { goal: '走到約旦河外', set: () => { river('morning'); return { john: put('施洗約翰', 4), askers: ['祭司', '利未人', '法利賽人'].slice(0, at(2, 3)).map((name, i) => put(name, 6.4 + i * 1.3, { left: true })), people: crowd([0, 3], 10.6, { z: -2.2 }) }; },
    tell: s => [[19, 23, { '從耶路撒冷差祭司和利未人': [named(s.askers), 'step'], '我不是基督': [named(s.john), 'low'], '是以利亞嗎': pic('human:elijah:down:camelhair', 1.9, 3), '在曠野有人聲喊著說': [face(s.john, 'pray'), board('修直主的道路'), 'horn', 'wind'] }], [24, 28, { '為甚麼施洗呢': [face(s.askers, 'up'), 'splash'], '你們不認識的': [ray(1, 0.5), 'breath'], '解鞋帶': [pic('sandals', 1.6, 3), face(s.john, 'bow'), 'harp'] }]] });

const lambOfGod = scene(
  { goal: '第二天，走到河邊', set: () => { river('gold'); return { john: put('施洗約翰', 3.4), jesus: jesusAt(10.6, { left: true, speed: 1.2 }), men: [put('安得烈', 1.4, { label: '', z: -1.8 }), put('約翰', 0.2, { label: '', z: -1.8 })] }; },
    tell: s => [[29, 31, { '看見耶穌來到他那裡': [named(s.jesus), go(s.jesus, 7), 'step'], '的羔羊': [board('看哪，　神的羔羊', { small: true, seconds: 5 }), pic('beast:sheep', 1.7), rayUpon(s.john, 0.4), 'sheep', 'harp', 'light'] }], [32, 34, { '彷彿鴿子從天降下': [() => doveDescends(s.jesus), sky('glory', 3), tone('light'), 'light'], '這是　神的兒子': [named(s.jesus), 'horn'] }]] });

const comeAndSee = scene(
  { goal: '再走到約翰旁邊', set: () => { road('gold', 'jordan'); return { john: put('施洗約翰', 1.4), two: [put('安得烈', 3, { label: '兩個門徒' }), put('約翰', 4.2, { label: '', z: -1.8 })], jesus: jesusAt(7, { speed: 1 }) }; },
    tell: s => [[35, 39, { '看哪，這是　神的羔羊': [named(s.john), 'harp'], '就跟從了耶穌': [go(s.jesus, 9.4), go(s.two, 6.4, { gap: 1.2 }), 'step', 'flute'], '你們要甚麼': [face(s.jesus, 'side', true), named(s.jesus), 'breath'], '你們來看': [board('你們來看'), shine(s.jesus), 'light', 'chime'] }]] },
  { set: () => { town('ember', 'lake', { mood: 'rest' }); return { jesus: jesusAt(3.4), andrew: put('安得烈', 7.6, { left: true, speed: 2.6 }), peter: put('彼得', 9, { left: true, label: '西門', speed: 2.6 }) }; },
    tell: s => [[40, 42, { '先找著自己的哥哥西門': [named([s.andrew, s.peter]), 'step'], '領他去見耶穌': [go([s.andrew, s.peter], 5.2, { gap: 1.2 }), 'step'], '你要稱為磯法': [named(s.jesus), board('磯法　就是彼得', { small: true }), pic('greatrock', 2), 'horn', 'thud'] }]] });

const underFigTree = scene(
  { goal: '走到往加利利的路上', set: () => { country('morning', 'north'); const tree = new Actor('tree:fig:2', pos(9.4), -2.2, { scale: 1.1 }); return { tree, nathanael: put('拿但業', 9, { z: -1.4, face: 'sit', left: true }), philip: put('腓力', 5, { speed: 2.6 }), jesus: jesusAt(1.8) }; },
    tell: s => [[43, 46, { '遇見腓力': [named(s.philip), 'step'], '來跟從我吧': [shine(s.jesus), 'light'], '腓力找著拿但業': [go(s.philip, 7.6), named(s.nathanael), 'step'], '拿撒勒還能出甚麼好的嗎': [face(s.nathanael, 'up'), 'low'], '你來看': 'chime' }], [47, 51, { '耶穌看見拿但業來': [go([s.philip, s.nathanael], 4, { gap: 1.2 }), 'step'], '你在無花果樹底下，我就看見你了': [named(s.jesus), gleam(s.tree, '#d8ff9a', 30, 2.4), pic('eye', 1.8), 'harp'], '你是　神的兒子': [face(s.nathanael, 'pray'), 'horn'], '天開了': [sky('glory', 3), ray(5, 0.9, 1.1), () => [2, 5, 8].forEach((k, i) => later(i * 0.5, () => { const angel = angelAt(pos(k), { z: -4 }); angel.p.y = at(5.6, 4.6) + i % 2 * 0.8; angel.come(1.2); })), tone('light'), 'light', 'harp'] }]] });

export const SCENES = [inTheBeginning, wordBecameFlesh, voiceInWilderness, lambOfGod, comeAndSee, underFigTree];

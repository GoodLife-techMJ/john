// 約翰福音第十七章：父啊，時候到了；求你保守他們；使他們合而為一
import { SKY, at, dot, farTown, later, lights } from './gospel.js';
import { board, dim, face, gleam, jesusAt, named, one, petal, pic, pos, put, ray, rayUpon, scene, shine, sky, tone, twelve } from './playbook.js';
import { country } from './stages.js';

const ELEVEN = ['約翰', '彼得', '雅各', '安得烈', '腓力', '多馬', '馬太', '巴多羅買', '達太'];
const under = (stars, extra = {}) => country({ ...SKY.deepnight, stars }, 'mount', { mood: 'still', hill: 2.2, flowers: 0.3, ...extra });
const hourHasCome = scene(
  { goal: '走到耶穌旁邊，抬頭看天', set: () => { under(2); return { jesus: jesusAt(5, { face: 'down', glow: 0.5 }), men: twelve([3, 7], -0.2, { names: ELEVEN, spacing: at(1, 0.9), z: -2.2 }) }; },
    tell: s => [[1, 5, { '就舉目望天': [named(s.jesus), face(s.jesus, 'pray'), 'star', 'harp'], '時候到了': [board('父啊，時候到了'), ray(5, 0.8, 0.9), 'light'], '這就是永生': [shine(s.jesus, 1.5), 'heart'], '我已成全了': 'chime', '未有世界以先': [sky({ ...SKY.deepnight, stars: 3 }, 3), 'star', 'horn'] }, 3]] });

const keepThem = scene(
  { goal: '走到門徒中間', set: () => { under(1.8); const jesus = jesusAt(5, { face: 'pray', glow: 0.6 }), men = [...twelve([2, 4], 1.4, { names: ELEVEN, spacing: at(1.1, 0.95) }), ...twelve([3, 5], 6.4, { names: ELEVEN.slice(4), spacing: at(1.1, 0.95), left: true })]; return { jesus, men, cover: later }; },
    tell: s => [[6, 10, { '你從世上賜給我的人': [one(s.men, 0.2, man => { man.named?.(1.6); }), 'harp'], '他們也領受了': [face(s.men, 'pray'), 'chime'], '我為他們祈求': [rayUpon(s.jesus, 0.8), 'heart'] }], [11, 15, { '保守他們': [board('求你因你所賜給我的名保守他們', { small: true, seconds: 5 }), one(s.men, 0.1, man => rayUpon(man, 0.4, 0.4)), 'light', 'harp'], '那滅亡之子': [dim(0.6, 0.5), 'low'], '充滿我的喜樂': [dim(0.9, 0.8), 'flute'], '脫離那惡者': [one(s.men, 0.1, man => gleam(man, '#ffe8b0', 10, 1.5)), 'horn'] }], [16, 19, { '你的道就是真理': [board('你的道就是真理'), pic('scroll', 1.8), 'harp'], '差他們到世上': [face(s.men, 'side'), 'step', 'horn'] }]] });

const thatTheyMayBeOne = scene(
  { goal: '走到看得見遠方的地方', set: () => { under(1.6, { hill: 1.6 }); const towns = [[0.4, 3], [5, 7], [9.4, 5]].map(([k, seed], i) => farTown(pos(k), -12 - i % 2 * 2, { scale: at(0.44, 0.54), seed })), nations = ['小孩子', '以法蓮人', '老婦人', '少年人', '古利奈人西門', '寡婦', '鄉下人', '孩童'].slice(0, at(5, 8)).map((name, i) => put(name, i * at(2.2, 1.45) + at(0, 0.2) + (i * at(2.2, 1.45) > 4 ? at(0.8, 1) : 0), { z: -2.4, label: '', hidden: true, face: 'up' })); return { towns, nations, dots: lights(400), jesus: jesusAt(5, { face: 'pray', glow: 0.6 }) }; },
    tell: s => [[20, 23, { '信我的人祈求': [named(s.jesus), () => s.nations.forEach((person, i) => later(i * 0.4, () => person.appear(1))), () => s.towns.forEach((town, i) => later(i * 0.5, () => town.light(0.8))), 'star', 'harp'], '使他們都合而為一': [board('使他們都合而為一', { small: true, seconds: 6 }), () => { const people = s.nations; for (let i = 0; i < 160; i++) { const a = people[i % people.length], t = (i % 23) / 22; dot(s.dots, a.p.x + (s.jesus.p.x - a.p.x) * t, 1.9 + Math.sin(t * 3.14) * 1.8, -1.8, { colour: i % 3 ? '#ffe0a0' : '#fff6dc', size: 0.09, delay: t * 2.4 }); } }, 'light', 'horn', tone('light')], '完完全全地合而為一': [one(s.nations, 0.1, person => gleam(person, '#ffe8b0', 10, 1.4)), 'heart'] }], [24, 26, { '同我在那裡': [ray(5, 0.9, 1.1), 'light'], '創立世界以前': [sky({ ...SKY.night, stars: 2.4 }, 3), 'star'], '在他們裡面': [petal(40), shine(s.jesus, 1.6, 5), 'heart', 'harp'] }, 4]] });

export const SCENES = [hourHasCome, keepThem, thatTheyMayBeOne];

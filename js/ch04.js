// 約翰福音第四章：雅各井；心靈和誠實；留下水罐子；大臣的兒子
import { SKY, at, grainField, holding, thing } from './gospel.js';
import { board, crowd, face, gleam, go, jesusAt, named, off, petal, pic, pos, put, ray, rayUpon, scene, shine, sky, tone, twelve } from './playbook.js';
import { country, road, town } from './stages.js';

const wellside = (sky, extra = {}) => { country(sky, 'fields', { grass: 380, tree: 'olive', ...extra }); const well = thing('well', pos(5.4), -1.5, { scale: 0.9 }); return well; };
const jacobsWell = scene(
  { goal: '正午，走到井旁', set: () => { const well = wellside('noon'); const woman = put('撒馬利亞婦人', 12, { left: true, speed: 1.6 }); woman.jar = holding(woman, 'jar', { dx: 0.1, dy: 1.5, scale: 0.6 }); return { well, woman, jesus: jesusAt(3.4, { face: 'sit' }) }; },
    tell: s => [[1, 6, { '必須經過撒馬利亞': 'step', '雅各給他兒子約瑟的那塊地': 'breath', '因走路困乏': [named(s.jesus), 'breath'], '約有午正': [sky('noon', 1), 'chime'] }],
      [7, 10, { '來打水': [named(s.woman), go(s.woman, 7), 'step'], '請你給我水喝': [face(s.jesus, 'side'), 'splash'], '你既是猶太人': [face(s.woman, 'up'), 'low'], '活水': [board('活水'), gleam(s.well, '#a8e0ff', 24, 1), 'light', 'harp'] }],
      [11, 15, { '井又深': 'low', '還要再渴': pic('jar', 1.5, 3), '就永遠不渴': [board('就永遠不渴'), ray(5.4, 0.7), 'horn'], '在他裡頭成為泉源': [gleam(s.woman, '#a8e0ff', 30, 1.1), 'splash', 'harp', tone('light')] }]] });

const spiritAndTruth = scene(
  { goal: '留在井旁邊', set: () => { const well = wellside('gold', { hill: 3 }); return { well, woman: put('撒馬利亞婦人', 7, { left: true }), jesus: jesusAt(3.4, { face: 'side' }) }; },
    tell: s => [[16, 20, { '你去叫你丈夫': [named(s.jesus), 'breath'], '我沒有丈夫': [face(s.woman, 'glum', true), tone('still'), 'low'], '你是先知': [face(s.woman, 'up'), 'chime'], '在這山上禮拜': [pic(['hillrock:1', 'secondtemple'], 2), 'harp'] }], [21, 26, { '時候將到': [ray(5, 0.5), 'light'], '用心靈和誠實拜他': [board('用心靈和誠實拜他', { small: true }), face(s.woman, 'pray'), 'horn', 'harp'], '彌賽亞': 'breath', '就是他': [shine(s.jesus, 1.8, 5), rayUpon(s.jesus, 0.9), tone('light'), 'light', 'horn'] }]] });

const leftHerJar = scene(
  { goal: '門徒買食物回來了', set: () => { const well = wellside('gold'); const jar = thing('jar', pos(6.4), -0.8, { scale: 0.7 }); return { well, jar, woman: put('撒馬利亞婦人', 7.4, { speed: 4 }), jesus: jesusAt(3.6), men: twelve([3, 6], -1, { spacing: at(0.95, 0.9) }) }; },
    tell: s => [[27, 30, { '當下門徒回來': [go(s.men, 0.4, { gap: at(0.95, 0.9) }), 'step'], '留下水罐子': [gleam(s.jar, '#ffe2a0', 16, 0.8), off(s.woman, 1, 4.4), 'step', 'drum'], '莫非這就是基督嗎': 'horn' }]] },
  { set: () => { grainField({ ...SKY.harvest }, { wheat: [[-10, 34]] }); return { jesus: jesusAt(4), men: twelve([3, 6], -0.4, { spacing: at(0.95, 0.9) }) }; },
    tell: s => [[31, 38, { '請吃': pic('breadbasket', 1.5, 3), '我有食物吃': [named(s.jesus), 'breath'], '舉目向田觀看': [board('舉目向田觀看'), face(s.men, 'up'), sky('gold', 2), 'horn', 'harp'], '撒種的和收割的一同快樂': [pic(['human:sower:down:ochre', 'sheaf', 'human:reaper:down:clay'], 1.7), 'timbrel'] }]] },
  { set: () => { town('dusk', 'north'); const people = crowd([5, 12], 4.6, { spacing: at(0.95, 0.95) }); people.look('side', true); return { jesus: jesusAt(3), people, woman: put('撒馬利亞婦人', 1.2, { z: -1.9 }) }; },
    tell: s => [[39, 42, { '因為那婦人作見證': [named(s.woman), 'chime'], '求他在他們那裡住下': [named(s.jesus), face(s.people, 'pray'), 'heart'], '真是救世主': [board('這真是救世主'), petal(50), ray(3, 0.8, 1), 'horn', 'timbrel', tone('light')] }]] });

const officialsSon = scene(
  { goal: '走到加利利的迦拿', set: () => { town('morning', 'north'); return { jesus: jesusAt(3.4), official: put('大臣', 9.6, { left: true, speed: 3 }), people: crowd([1, 4], 0, { z: -2.2 }) }; },
    tell: s => [[43, 50, { '變水為酒的地方': [pic(['stonejar:wine'], 1.6), 'splash'], '有一個大臣': [named(s.official), go(s.official, 5.2), 'step'], '他兒子快要死了': [pic('human:boy:lie:sky', 1.8, 3), face(s.official, 'pray'), 'low'], '若不看見神蹟奇事': [named(s.jesus), 'breath'], '你的兒子活了': [board('回去吧，你的兒子活了', { small: true, seconds: 5 }), shine(s.jesus, 1.5), 'light', 'harp'], '那人信耶穌所說的話': [off(s.official, 1, 2.4), 'step', 'heart'] }]] },
  { set: () => { road('gold', 'north'); return { official: put('大臣', 1.4, { speed: 2 }), servants: ['僕人', '使女'].map((name, i) => put(name, 11 + i * 1.2, { left: true, speed: 4, label: i ? '' : '僕人' })), boy: put('小孩子', 14.6, { left: true, speed: 4.4, scale: 0.8, label: '兒子' }) }; },
    tell: s => [[51, 54, { '他的僕人迎見他': [go(s.official, 3.4), go(s.servants, 5, { gap: 1.2 }), named(s.servants[0]), 'step'], '昨日未時': [pic('sun', 1.7, 3), 'chime'], '便知道這正是': [face(s.official, 'pray'), go(s.boy, 4.6), named(s.boy), 'step', 'heart'], '全家就都信了': [petal(50), rayUpon(s.official, 0.8), 'horn', 'timbrel', 'harp'], '第二件神蹟': [board('第二件神蹟'), tone('light')] }]] });

export const SCENES = [jacobsWell, spiritAndTruth, leftHerJar, officialsSon];

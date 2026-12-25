// 約翰福音第八章：在地上畫字；世界的光；從上頭來的；真理必叫你們得以自由；還沒有亞伯拉罕就有了我
import { Actor, CENTRE, SKY, at, firstLight, later, portico, stones, templeMount } from './gospel.js';
import { after, board, crowd, dim, dusty, face, gleam, jesusAt, named, off, one, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone } from './playbook.js';
import { treasury } from './treasury.js';

const writingOnGround = scene(
  { goal: '清早，走進殿裡', set: () => { templeMount({ ...SKY.dawn }, { temple: at(12.6, 15.4), mood: 'still' }); const accusers = ['文士', '法利賽人', '長老', '法利賽人', '少年人', '文士'].slice(0, at(4, 6)).map((name, i) => put(name, 7 + i * at(1.05, 1.1), { left: true, z: -1.6 - i % 2 * 0.6, label: i > 1 ? '' : undefined, speed: 1.8 })); return { jesus: jesusAt(3), accusers, woman: put('被帶來的婦人', 5.4, { left: true, face: 'glum', z: -0.9 }), marks: new Actor('groundlines:1', pos(3.9), 0.3, { y: 0.78, scale: 0.42, sink: 0, shadow: false, birth: 0.001 }) }; },
    tell: s => { const write = more => () => { s.marks.birth(0.3); s.jesus.face('bow'); for (let i = 1; i <= 7; i++) later(i * 0.45, () => s.marks.setArt(`groundlines:${more + i}`)); dusty(3.9, 1, 6)(); }; return [[1, 5, { '往橄欖山去': 'breath', '清早又回到殿裡': [named(s.jesus), 'bird'], '叫她站在當中': [named(s.woman), face(s.woman, 'glum'), 'low'], '用石頭打死': [pic('rock:2', 1.4, 3), dim(0.8, 0.7), 'rumble'] }],
      [6, 8, { '耶穌卻彎著腰': [write(0), tone('still'), 'scribble'], '就直起腰來': face(s.jesus, 'side'), '誰是沒有罪的': [board('你們中間誰是沒有罪的，誰就可以先拿石頭打她', { small: true, seconds: 5 }), 'harp'], '於是又彎著腰': [write(7), 'scribble'] }],
      [9, 11, { '從老到少': [() => [...s.accusers].reverse().forEach((man, i) => later(i * 0.6, off(man, 1, 2))), 'step', 'breath'], '那些人在哪裡呢': [face(s.jesus, 'side'), face(s.woman, 'up'), 'harp'], '我也不定你的罪': [board('我也不定你的罪'), rayUpon(s.woman, 0.6), gleam(s.woman, '#ffe8c0', 24, 1.4), dim(1.1, 1), 'light', 'heart', tone('light')] }, 4]]; } });

const lightOfTheWorld = scene(
  { goal: '走進殿的庫房', set: () => { portico({ centre: CENTRE }); treasury([6, 8, 10].map(pos)); return { jesus: jesusAt(3.2, { face: 'down' }), critics: ['法利賽人', '法利賽人', '文士'].slice(0, at(2, 3)).map((name, i) => put(name, 6 + i * 1.4, { left: true, label: i ? '' : undefined })), light: firstLight(pos(3.2), at(4.6, 4), { z: -2.4, size: at(8, 11) }) }; },
    tell: s => [[12, 15, { '我是世界的光': [dim(0.5, 0.4, 1), after(1, () => s.light.to(0.6, 3), dim(1.1, 1, 3)), board('我是世界的光', { seconds: 6, y: at(8.4, 6.6) }), shine(s.jesus, 2, 6), 'light', 'harp', tone('light')], '你的見證不真': [named(s.critics[0]), 'low'], '判斷人': 'breath' }], [16, 20, { '差我來的父與我同在': [ray(3.2, 0.8), 'harp'], '兩個人的見證': [pic('scroll', 1.8, 3), 'scribble'], '你的父在哪裡': [face(s.critics, 'up'), 'low'], '沒有人拿他': 'breath' }]] });

const fromAbove = scene(
  { goal: '留在聽他說話的人群裡', set: () => { templeMount({ ...SKY.dusk }, { temple: at(12.4, 15), mood: 'hold' }); const people = crowd([4, 9], 5.8, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(3.2, { face: 'down' }), people }; },
    tell: s => [[21, 24, { '我要去了': [named(s.jesus), 'breath'], '你們不能到': [face(s.people, 'side'), 'low'], '我是從上頭來的': [board('我是從上頭來的'), ray(3.2, 0.9, 0.9), 'light', 'horn'] }], [25, 30, { '你是誰': [face(s.people, 'side', true), 'low'], '舉起人子以後': [pic('cross', 2.2), 'low', 'harp'], '與我同在': [rayUpon(s.jesus, 0.8), 'heart'], '就有許多人信他': [face(s.people, 'pray'), sky('gold', 3), 'horn'] }]] });

const truthSetsFree = scene(
  { goal: '走到信他的猶太人中間', set: () => { templeMount({ ...SKY.gold }, { temple: at(12.4, 15), mood: 'light' }); const people = crowd([3, 8], 5.8, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(3.2), people }; },
    tell: s => [[31, 36, { '就真是我的門徒': [named(s.jesus), 'chime'], '真理必叫你們得以自由': [board('真理必叫你們得以自由', { small: true, seconds: 6 }), pic('sky:dove', 1.9), shine(s.jesus, 1.5), 'light', 'horn', 'harp'], '罪的奴僕': [pic('fetters', 1.6, 3), dim(0.8, 0.7), 'clang'], '你們就真自由了': [dim(1.15, 1.05), ray(3.2, 0.8), 'light'] }], [37, 41, { '亞伯拉罕的子孫': [pic('human:abraham:down:wool', 1.9), 'low'], '卻想要殺我': [face(s.people, 'glum'), 'rumble'], '亞伯拉罕所行的事': 'harp' }], [42, 47, { '你們就必愛我': [rayUpon(s.jesus, 0.6), 'heart'], '你們的父魔鬼': [dim(0.5, 0.4), shake(0.08, 1.4), 'low'], '誰能指證我有罪呢': [dim(1, 0.9), board('你們中間誰能指證我有罪呢？', { small: true }), 'harp'] }]] });

const beforeAbraham = scene(
  { goal: '留在殿裡', set: () => { templeMount({ ...SKY.dusk }, { temple: at(12.4, 15), mood: 'hold' }); const people = crowd([3, 8], 6, { spacing: at(1, 1.05) }); people.look('side', true); const rocks = stones([6.4, 7.6, 9, 10.4].map(k => [pos(k), 0.4, 0.4])); return { jesus: jesusAt(3.2), people, rocks }; },
    tell: s => [[48, 51, { '並且是鬼附著的': [face(s.people, 'up'), 'rumble'], '我尊敬我的父': [named(s.jesus), ray(3.2, 0.5), 'harp'], '就永遠不見死': [board('就永遠不見死'), 'light'] }], [52, 56, { '亞伯拉罕死了': 'low', '榮耀我的乃是我的父': [ray(3.2, 0.7), 'horn'], '仰望我的日子': [pic(['human:abraham:down:wool', 'star'], 1.9), sky('night', 4, { stars: 1.6, hemiI: 0.9 }), 'star', 'flute'] }], [57, 59, { '你還沒有五十歲': 'low', '還沒有亞伯拉罕就有了我': [board('還沒有亞伯拉罕就有了我', { small: true, seconds: 5 }), shine(s.jesus, 2, 5), rayUpon(s.jesus, 0.9, 1), 'thunder', 'horn'], '他們拿石頭要打他': [one(s.people, 0.1, man => face(man, 'bow')), shake(0.1, 1.6), 'drum'], '耶穌卻躲藏': [() => s.jesus.leave(1.2), 'breath'] }]] });

export const SCENES = [writingOnGround, lightOfTheWorld, fromAbove, truthSetsFree, beforeAbraham];

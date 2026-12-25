// 約翰福音第十六章：真理的聖靈；憂愁變為喜樂；勝了世界
import { CENTRE, SKY, at, doveDescends, firstLight } from './gospel.js';
import { board, dim, face, gleam, jesusAt, named, one, petal, pic, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { country, road, town } from './stages.js';

const ELEVEN = ['彼得', '約翰', '多馬', '腓力', '雅各', '安得烈', '馬太', '巴多羅買', '達太'];
const spiritOfTruth = scene(
  { goal: '夜裡，走在耶路撒冷的街上', set: () => { town({ ...SKY.deepnight, stars: 1.4 }, 'salem', { mood: 'night' }); return { jesus: jesusAt(5, { left: true, glow: 0.5 }), men: twelve([4, 8], 0.2, { names: ELEVEN, spacing: at(1, 0.95) }) }; },
    tell: s => [[1, 6, { '不至於跌倒': [named(s.jesus), 'breath'], '趕出會堂': [pic('scroll', 1.7, 3), dim(0.6, 0.5), 'low'], '滿心憂愁': [face(s.men, 'glum'), 'low'] }], [7, 11, { '我去是與你們有益的': [dim(0.9, 0.8), ray(5, 0.5), 'harp'], '為罪、為義、為審判': [shake(0.06, 1), 'drum'], '受了審判': 'thunder' }],
      [12, 15, { '你們現在擔當不了': 'breath', '真理的聖靈來了': [() => doveDescends(s.jesus), tone('light'), 'light'], '他要引導你們明白': [board('他要引導你們明白', { small: true, seconds: 5 }), face(s.men, 'up'), one(s.men, 0.14, man => gleam(man, '#e0ecff', 12, 1.6)), 'harp', 'horn'], '他要榮耀我': [shine(s.jesus), 'chime'] }]] });

const sorrowToJoy = scene(
  { goal: '走過夜裡的田野', set: () => { road({ ...SKY.night, stars: 1.2 }, 'mount', { mood: 'grief', flowers: 0.5 }); return { jesus: jesusAt(5.2, { left: true, glow: 0.5 }), men: twelve([4, 8], 0.4, { names: ELEVEN, spacing: at(1, 0.95) }) }; },
    tell: s => [[16, 19, { '你們就不得見我': [named(s.jesus), 'breath'], '門徒就彼此說': [face(s.men, 'side'), 'low'], '到底是甚麼意思': 'low' }], [20, 24, { '你們將要痛哭': [face(s.men, 'glum'), dim(0.5, 0.4), 'low'], '你們的憂愁要變為喜樂': [board('你們的憂愁要變為喜樂', { small: true, seconds: 6 }), sky('dawn', 6, { stars: 0 }), tone('light'), 'harp', 'horn'], '既生了孩子': [pic(['human:mother:down:rose', 'newborn'], 1.8, 5), 'flute', 'heart'], '你們的心就喜樂了': [face(s.men, 'pray'), petal(60), 'timbrel'], '你們求，就必得著': [ray(5.2, 0.6), 'chime'] }]] });

const overcomeTheWorld = scene(
  { goal: '走到山坡上', set: () => { country({ ...SKY.night, stars: 1.6 }, 'mount', { mood: 'still', hill: 2.2 }); return { jesus: jesusAt(5, { face: 'down', glow: 0.5 }), men: twelve([4, 9], 0, { names: ELEVEN, spacing: at(1.05, 0.95) }), light: firstLight(CENTRE, at(6.4, 5.4), { z: -9 }) }; },
    tell: s => [[25, 28, { '用比喻對你們說': [named(s.jesus), 'breath'], '父自己愛你們': [rayUpon(s.jesus, 0.6), 'heart'], '往父那裡去': [ray(5, 0.7), 'harp'] }], [29, 33, { '並不用比喻了': [face(s.men, 'pray'), 'chime'], '你們要分散': [face(s.men, 'glum'), dim(0.5, 0.4), 'wind', 'low'], '有父與我同在': [rayUpon(s.jesus, 0.7), 'harp'], '在我裡面有平安': [dim(0.9, 0.8), 'flute'], '我已經勝了世界': [board('我已經勝了世界', { seconds: 7 }), () => s.light.to(0.8, 4), sky('dawn', 5, { stars: 0.4 }), shine(s.jesus, 2, 6), petal(60), tone('light'), 'light', 'horn', 'drum'] }, 5]] });

export const SCENES = [spiritOfTruth, sorrowToJoy, overcomeTheWorld];

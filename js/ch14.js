// 約翰福音第十四章：許多住處；不撇下你們為孤兒；我的平安
import { CENTRE, SKY, at, farTown, firstLight } from './gospel.js';
import { board, dim, face, gleam, jesusAt, named, off, one, petal, pic, ray, rayUpon, scene, shine, tone, twelve } from './playbook.js';
import { lastSupper } from './passion.js';
import { country, road } from './stages.js';

const ELEVEN = ['彼得', '約翰', '腓力', '多馬', '雅各', '安得烈', '馬太', '巴多羅買', '達太', '亞勒腓的兒子雅各', '奮銳黨的西門'];
export const eleven = count => ELEVEN.slice(0, count);
const manyRooms = scene(
  { goal: '走進樓上的房間', stand: { lane: 2.3 }, set: () => lastSupper({ names: at(['約翰', '彼得', '腓力', '多馬', '雅各'], ['約翰', '彼得', '腓力', '多馬', '雅各', '安得烈', '馬太', '巴多羅買', '達太', '亞勒腓的兒子雅各']), mood: 'still' }),
    tell: s => [[1, 4, { '你們心裡不要憂愁': [named(s.jesus), face(s.men, 'glum'), 'heart'], '有許多住處': [pic('manyrooms', at(2.6, 2.8), 6), board('有許多住處', { y: at(9.8, 8) }), 'light', 'harp', tone('light')], '接你們到我那裡去': [one(s.men, 0.12, man => gleam(man, '#ffe8b0', 10, 1.4)), 'chime'] }], [5, 5, { '多馬對他說': [() => s.find('多馬')?.named(2.4), 'breath'] }]] },
  { set: () => { road({ ...SKY.dawn }, 'mount', { path: 1.1, hill: 2.2, mood: 'light', trees: [] }); const light = firstLight(CENTRE, at(6, 5), { z: -8 }); return { light, jesus: jesusAt(5, { face: 'down', glow: 0.6 }), men: twelve([2, 5], 0.2, { names: ['多馬', '腓力', '彼得', '約翰', '雅各'], spacing: at(1, 0.95) }) }; },
    tell: s => [[6, 11, { '我就是道路、真理、生命': [board('我就是道路、真理、生命', { small: true, seconds: 7 }), () => s.light.to(0.7, 3), shine(s.jesus, 2, 6), 'light', 'horn', 'harp'], '腓力對他說': [() => s.men[1].named(2.4), 'breath'], '人看見了我，就是看見了父': [rayUpon(s.jesus, 0.9, 1), 'harp'], '父在我裡面': 'heart' }], [12, 14, { '比這更大的事': [petal(40), 'horn'], '我必成就': [face(s.men, 'pray'), 'chime'] }]] });

const notOrphans = scene(
  { goal: '走到門徒中間', stand: { lane: 2.3 }, set: () => lastSupper({ names: at(['約翰', '彼得', '達太', '多馬', '雅各'], ['約翰', '彼得', '達太', '多馬', '雅各', '腓力', '馬太', '巴多羅買', '安得烈', '亞勒腓的兒子雅各']), mood: 'still' }),
    tell: s => [[15, 21, { '就必遵守我的命令': [named(s.jesus), 'heart'], '賜給你們一位保惠師': [pic('sky:dove', 2, 5), ray('centre', 0.6), 'wind', 'harp'], '我不撇下你們為孤兒': [board('我不撇下你們為孤兒', { small: true, seconds: 5 }), shine(s.jesus, 1.4), face(s.men, 'side'), 'heart', 'light'], '你們也要活著': 'chime' }], [22, 24, { '不是加略人猶大': [() => s.find('達太')?.named(2.6), 'breath'], '與他同住': [pic(['home', 'heart'].slice(1), 1.8), one(s.men, 0.12, man => gleam(man, '#ffd8b0', 12, 1.4)), 'harp', tone('light')] }]] });

const myPeace = scene(
  { goal: '走到窗戶外面的月光下', set: () => { country({ ...SKY.deepnight, stars: 1.6 }, 'salem', { mood: 'still', hill: 1.8 }); farTown(at(14.6, 19), -12, { scale: at(0.5, 0.64), seed: 4 }).light(0.8); return { jesus: jesusAt(4.8, { glow: 0.5, face: 'down' }), men: twelve([4, 8], 0, { names: ELEVEN, spacing: at(1, 0.95) }) }; },
    tell: s => [[25, 27, { '指教你們': [pic('sky:dove', 1.8), 'harp'], '我留下平安給你們': [board('我留下平安給你們', { small: true, seconds: 6 }), shine(s.jesus, 1.6, 6), gleam(s.men, '#d0e4ff', 12, 1.4), tone('rest'), 'light', 'flute'], '心裡不要憂愁': [face(s.men, 'up'), 'heart'] }], [28, 31, { '我去還要到你們這裡來': [ray(4.8, 0.6), 'chime'], '這世界的王將到': [dim(0.4, 0.3), 'low'], '起來，我們走吧': [dim(0.8, 0.7), off([s.jesus, ...s.men], 1, 1.8), 'step', 'drum'] }]] });

export const SCENES = [manyRooms, notOrphans, myPeace];

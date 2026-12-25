// 約翰福音第十一章：我們的朋友睡了；復活在我；耶穌哭了；拉撒路出來；一個人替百姓死
import { CENTRE, at, bg, councilHall, lazarusTomb, lieDown, thing } from './gospel.js';
import { after, board, crowd, cry, dim, face, gleam, go, jesusAt, named, off, one, petal, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { country, indoors, road, wilderness } from './stages.js';

const ourFriendSleeps = scene(
  { goal: '走進伯大尼的一個家', set: () => { indoors(0.7, { mood: 'still' }); const bed = thing('sleepmat', pos(6), -1.2, { scale: 0.9, sink: 0 }); const man = put('拉撒路', 6, { z: -1.1 }); lieDown(man); return { bed, man, sisters: [put('馬大', 4.2, { z: -1.6, face: 'glum' }), put('伯大尼的馬利亞', 7.9, { z: -1.4, face: 'glum', left: true, label: '馬利亞' })] }; },
    tell: s => [[1, 3, { '名叫拉撒路': [() => s.man.named?.(2.4), 'breath'], '她姊姊馬大': [named(s.sisters), 'low'], '用香膏抹主': pic('alabaster', 1.6, 3), '你所愛的人病了': [board('主啊，你所愛的人病了', { small: true }), cry(s.sisters, 4), 'heart'] }]] },
  { set: () => { country('gold', 'jordan'); return { jesus: jesusAt(5.4), men: twelve([4, 8], 0.4, { spacing: at(0.95, 0.9) }) }; },
    tell: s => [[4, 10, { '這病不至於死': [named(s.jesus), 'harp'], '仍住了兩天': [sky('night', 1.6, { stars: 1.4 }), after(1.8, sky('morning', 1.6)), 'wind'], '再往猶太去': [face(s.jesus, 'side'), 'step'], '拿石頭打你': [face(s.men, 'glum'), 'low'], '看見這世上的光': [ray(5.4, 0.6), 'light'] }],
      [11, 16, { '我們的朋友拉撒路睡了': [board('我們的朋友拉撒路睡了', { small: true }), tone('still'), 'breath', 'harp'], '拉撒路死了': [face(s.men, 'glum'), dim(0.7, 0.6), 'low'], '好叫你們相信': [dim(1, 0.9), 'chime'], '我們也去和他同死吧': [() => s.men.at(-1).named(2.2), off([s.jesus, ...s.men], 1, 2), 'step', 'drum'] }]] });

const resurrectionAndLife = scene(
  { goal: '走在往伯大尼的路上', set: () => { road('dusk', 'mount', { mood: 'still' }); return { jesus: jesusAt(4), martha: put('馬大', 11, { left: true, speed: 2.8 }), men: twelve([2, 5], -0.4, { spacing: at(0.95, 0.9) }) }; },
    tell: s => [[17, 22, { '已經四天了': [pic('rocktomb', 1.8, 3), 'low'], '安慰她們': 'breath', '就出去迎接他': [named(s.martha), go(s.martha, 5.8), 'step'], '你若早在這裡': [cry(s.martha, 4), 'low'] }], [23, 27, { '你兄弟必然復活': [named(s.jesus), 'harp'], '復活在我，生命也在我': [board('復活在我，生命也在我', { small: true, seconds: 6 }), shine(s.jesus, 2, 6), rayUpon(s.jesus, 0.9, 1), sky('gold', 4), tone('light'), 'light', 'horn'], '你信這話嗎': [face(s.martha, 'up'), 'breath'], '主啊，是的，我信': [face(s.martha, 'pray'), gleam(s.martha, '#ffe8b0', 24, 1.4), 'heart', 'chime'] }, 4]] });

const jesusWept = scene(
  { goal: '走到村子外面', set: () => { road('dusk', 'mount', { mood: 'grief' }); return { jesus: jesusAt(4), mary: put('伯大尼的馬利亞', 11, { left: true, speed: 2.8, label: '馬利亞' }), martha: put('馬大', 2.6, { z: -1.8 }), mourners: crowd([3, 6], at(12.6, 12.4), { spacing: at(1, 1.05), speed: 2.4, z: -2 }) }; },
    tell: s => [[28, 31, { '夫子來了，叫你': 'chime', '就急忙起來': [named(s.mary), go(s.mary, 5.8), 'step'], '就跟著她': [go(s.mourners, 7.4, { gap: 1.05 }), 'step'] }], [32, 37, { '就俯伏在他腳前': [face(s.mary, 'bow'), 'breath'], '看見她哭': [cry([s.mary, ...s.mourners], 6), 'low'], '請主來看': [face(s.mourners, 'glum'), 'breath'], '耶穌哭了': [face(s.jesus, 'glum'), cry(s.jesus, 7), board('耶穌哭了', { seconds: 5 }), tone('still'), dim(0.8, 0.7), 'heart', 'harp'], '何等懇切': 'flute', '開了瞎子的眼睛': [pic('eye', 1.7, 3), 'low'] }, 4]] });

const lazarusComeOut = scene(
  { goal: '走到墳墓前', set: () => { country('dusk', 'mount', { mood: 'still', trees: [], hill: 1.6 }); const cave = lazarusTomb(pos(at(7.6, 8))); return { cave, jesus: jesusAt(3.2), sisters: [put('馬大', 1.8, { z: -1.8, label: '馬大' }), put('伯大尼的馬利亞', 0.6, { z: -1.6, label: '馬利亞', face: 'glum' })], men: ['同伴', '少年人'].map((name, i) => put(name, at(5, 5) + i * 0.9, { z: -1.9, label: '' })), people: crowd([0, 4], 11.4, { z: -0.6, spacing: 1.05 }) }; },
    tell: s => [[38, 40, { '有一塊石頭擋著': [named(s.jesus), face(s.jesus, 'down'), 'low'], '你們把石頭挪開': [face(s.jesus, 'side'), 'drum'], '已經四天了': [named(s.sisters[0]), 'breath'], '就必看見': [board('你若信，就必看見　神的榮耀', { small: true, seconds: 5 }), 'harp'] }],
      [41, 42, { '他們就把石頭挪開': [face(s.men, 'bow'), () => s.cave.open(), after(2.8, go(s.men, at(10.4, 10.6), { z: 0.2, gap: 0.8, left: true })), shake(0.1, 2.4)], '耶穌舉目望天': [face(s.jesus, 'pray'), rayUpon(s.jesus, 0.9), 'light', 'harp'] }],
      [43, 44, { '拉撒路出來': [face(s.jesus, 'side'), board('拉撒路出來！', { seconds: 6 }), () => s.cave.glow(1.2), shake(0.14, 1.6), 'thunder', 'horn'], '那死人就出來了': [() => { s.man = s.cave.comeOut(); }, one(s.people, 0.1, man => face(man, 'pray')), tone('light'), 'light'], '解開，叫他走': [after(1.4, () => { const spot = s.man.p.x; gleam(s.man, '#fff4d0', 50, 1.3)(); s.man.remove(); s.alive = put('拉撒路', 6, { z: 0.2, label: '拉撒路', face: 'up' }); s.alive.p.x = spot; s.alive.named(3); petal(80)(); s.sisters.forEach((woman, i) => bg(woman.go(spot - 1.2 - i, 0.1))); }), sky('gold', 4), 'harp', 'timbrel', 'heart'] }, 7]] });

const oneForThePeople = scene(
  { goal: '走進公會的屋子', set: () => { councilHall({ centre: CENTRE, mood: 'grief' }); return { chiefs: ['祭司長', '法利賽人', '長老', '文士'].slice(0, at(3, 4)).map((name, i) => put(name, 2.4 + i * 1.4, { z: -1.8 })), high: put('大祭司', at(8.6, 9), { left: true, z: -1.9, label: '該亞法' }) }; },
    tell: s => [[45, 48, { '多有信他的': 'chime', '去見法利賽人': 'low', '聚集公會': [named(s.chiefs), 'drum'], '我們怎麼辦呢': [face(s.chiefs, 'side'), 'low'] }], [49, 53, { '名叫該亞法': [named(s.high), 'drum'], '一個人替百姓死': [pic('cross', 2.1, 5), 'low', 'harp'], '都聚集歸一': [pic(['human:man:down:ochre', 'human:woman:down:rose', 'human:cushite:down:sun'], 1.6), 'horn'], '商議要殺耶穌': [dim(0.5, 0.4), shake(0.08, 1.4), 'rumble'] }]] },
  { set: () => { wilderness('dusk', { mood: 'still' }); return { jesus: jesusAt(4.6), men: twelve([4, 8], -0.4, { spacing: at(0.95, 0.9) }) }; },
    tell: s => [[54, 57, { '往靠近曠野的地方去': [go(s.jesus, 7), go(s.men, 2, { gap: at(0.95, 0.9) }), 'step', 'wind'], '猶太人的逾越節近了': [sky('night', 4, { stars: 1.3 }), 'star'], '就要報明': [dim(0.6, 0.5), 'low'] }]] });

export const SCENES = [ourFriendSleeps, resurrectionAndLife, jesusWept, lazarusComeOut, oneForThePeople];

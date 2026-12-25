// 約翰福音第二章：迦拿的婚筵；父的殿；知道人心
import { Beast, SKY, at, bg, dustUp, later, stoneJars, templeMount, thing } from './gospel.js';
import { board, crowd, face, gleam, jesusAt, named, off, one, petal, pic, pos, put, rayUpon, scene, shake, shine, sky, tone } from './playbook.js';
import { indoors, town } from './stages.js';

const weddingAtCana = scene(
  { goal: '走進娶親的筵席', set: () => { indoors(1.06); const jars = stoneJars(pos(at(4.9, 5)), { z: 0.3, gap: at(0.86, 1.06) }); const pair = [put('新郎', at(6, 6.4), { z: -2.6, face: 'down' }), put('新婦', at(7.3, 7.4), { z: -2.6, face: 'down' })], guests = crowd([1, 4], at(9.4, 9), { z: -2.7 }); return { jars, pair, guests, jesus: jesusAt(1.8, { z: -0.8 }), mother: put('馬利亞', 3.2, { z: -0.7, left: true, label: '耶穌的母親' }), servants: ['僕人', '使女'].map((name, i) => put(name, 5.4 + i * at(3.4, 2.6), { left: i > 0, z: -0.9, label: i ? '' : '用人' })) }; },
    tell: s => [[1, 5, { '有娶親的筵席': [named(s.pair), petal(40), 'timbrel', 'flute'], '他們沒有酒了': [named(s.mother), pic('winecup', 1.5, 3), 'low'], '我的時候還沒有到': [named(s.jesus), 'breath'], '你們就做甚麼': [face(s.mother, 'side'), board('他告訴你們甚麼，你們就做甚麼', { small: true }), 'chime'] }],
      [6, 11, { '有六口石缸': [one(() => s.jars.jars, 0.2, jar => gleam(jar, '#ffe2a0', 8, 1.2)), 'thud'], '把缸倒滿了水': [() => s.jars.fill(3), face(s.servants, 'bow'), 'splash'], '現在可以舀出來': [() => s.jars.turn(), shine(s.jesus, 1.2), tone('still'), 'light'], '管筵席的嘗了': [pic(['human:steward:down:moss', 'winecup'], 1.7), 'harp'], '你倒把好酒留到如今': [face([...s.pair, ...s.servants], 'pray'), petal(40), 'horn', 'timbrel'], '是耶穌所行的頭一件神蹟': [rayUpon(s.jesus, 0.8), board('頭一件神蹟'), tone('light'), 'light', 'harp'] }]] });

const myFathersHouse = scene(
  { goal: '走進殿的院子', set: () => { templeMount({ ...SKY.noon }, { temple: at(12.4, 15), mood: 'city' }); const tables = [5.8, 8.4].map(k => thing('moneytable', pos(k), -1.1, { scale: 0.8 })), herd = [6.6, 9.4, 11].map((k, i) => new Beast(['ox', 'sheep', 'sheep'][i], pos(k), -2.6, { s: 0.78, sp: 5 })); thing('dovecage', pos(10), -1.2, { scale: 0.7 }); return { tables, herd, sellers: ['買賣人', '同伴'].map((name, i) => put(name, 6 + i * 2.6, { z: -2, label: '', speed: 4.6 })), jesus: jesusAt(2.6) }; },
    tell: s => [[12, 17, { '看見殿裡有賣牛、羊': [named(s.jesus), 'sheep', 'clang'], '繩子做成鞭子': [pic('rope', 1.6, 3), 'drum'], '把牛羊都趕出殿去': [() => s.herd.forEach((beast, i) => later(i * 0.2, () => bg(beast.go(beast.p.x + 16, beast.p.z)))), off(s.sellers, 1, 4.6), 'sheep', 'step'], '推翻他們的桌子': [() => s.tables.forEach((table, i) => later(i * 0.4, () => { table.mesh.rotation.z = -0.9; dustUp(table.p.x, 1.6, 12); })), shake(0.12, 1.4), 'crash', 'clang'], '不要將我父的殿': [board('我父的殿'), rayUpon(s.jesus, 0.8), sky('glory', 2), 'horn', 'light'], '如同火燒': [pic('torch', 1.7, 3), 'crackle'] }]] },
  { set: () => { templeMount({ ...SKY.gold }, { temple: at(12, 14.6), mood: 'hold' }); return { jesus: jesusAt(3.4), askers: ['長老', '法利賽人'].map((name, i) => put(name, 6 + i * 1.3, { left: true, label: i ? '' : '猶太人' })) }; },
    tell: s => [[18, 22, { '顯甚麼神蹟給我們看': [named(s.askers[0]), 'low'], '你們拆毀這殿': [named(s.jesus), shake(0.1, 1.4), 'crack'], '四十六年才造成的': [pic('secondtemple', 2.4), 'chop'], '以他的身體為殿': [rayUpon(s.jesus, 0.9), 'light', 'harp'], '就想起他說過這話': [pic('rocktomb', 1.9, 3), 'chime'] }]] });

const knewAllPeople = scene(
  { goal: '走到過節的人群裡', set: () => { town('dusk', 'salem', { mood: 'rest' }); const people = crowd([5, 12], 4.8, { spacing: at(0.95, 1) }); people.look('side', true); return { jesus: jesusAt(3), people }; },
    tell: s => [[23, 25, { '就信了他的名': [named(s.jesus), face(s.people, 'pray'), 'harp'], '不將自己交託他們': [face(s.jesus, 'down'), 'breath'], '他知道人心裡所存的': [one(s.people, 0.12, man => gleam(man, '#ffd0d0', 8, 1.1)), pic('heart', 1.9), 'heart', 'low'] }, 3.4]] });

export const SCENES = [weddingAtCana, myFathersHouse, knewAllPeople];

// 約翰福音第十八章：汲淪溪那邊的園子；院子裡的火；真理是甚麼
import { at, bg, village } from './gospel.js';
import { after, board, cry, dim, face, go, jesusAt, leave, named, off, pic, put, rayUpon, scene, shake, shine, sky, tone } from './playbook.js';
import { arrestParty, council, courtyard, judgement, oliveGarden } from './passion.js';

const acrossTheKidron = scene(
  { goal: '走過汲淪溪，進到園子裡', set: () => { const garden = oliveGarden({ men: at(2, 4), names: ['約翰', '彼得', '雅各', '安得烈'], mood: 'hold' }); return { ...garden, judas: put('猶大', at(11.6, 13.8), { left: true, speed: 1.8 }), servant: put('馬勒古', at(12.4, 15), { left: true, speed: 1.8, z: -0.7 }), band: arrestParty() }; },
    tell: s => [[1, 6, { '過了汲淪溪': ['splash', 'step'], '賣耶穌的猶大也知道': [named(s.judas), dim(0.7, 0.6), 'low'], '拿著燈籠、火把、兵器': [go(s.judas, 6), go(s.servant, 7.2), () => s.band.forEach((man, i) => bg(man.go(at(13.4, 14.4) + i * at(0.7, 1.1), man.p.z, 'side', true))), 'drum', 'step', 'clang'], '你們找誰': [named(s.jesus), go(s.jesus, 3.8), 'breath'], '我就是': [board('我就是！', { seconds: 5 }), shine(s.jesus, 2, 5), 'light', 'horn'], '他們就退後倒在地上': [() => [s.judas, s.servant, ...s.band].forEach((man, i) => bg(man.go(man.p.x + 0.8 + i * 0.1, man.p.z, 'side', true).then(() => man.face('bow', true)))), shake(0.16, 1.6), 'thud', 'thunder'] }],
      [7, 11, { '你們找誰': [() => [s.judas, s.servant, ...s.band].forEach(man => man.face('side', true)), 'breath'], '就讓這些人去吧': [board('你們若找我，就讓這些人去吧', { small: true, seconds: 5 }), rayUpon(s.men[0], 0.5), 'heart', 'harp'], '帶著一把刀': [() => s.men[1].named(2.2), pic('swordblade', 1.8, 2.4), shake(0.08, 1), 'clang'], '那僕人名叫馬勒古': [named(s.servant), face(s.servant, 'glum'), 'low'], '收刀入鞘吧': [board('收刀入鞘吧'), 'harp'], '我父所給我的那杯': pic('winecup', 1.6) }]] });

const fireInCourtyard = scene(
  { goal: '走進大祭司的院子', set: () => { const court = courtyard(sky => village({ ...sky, place: 'salem' }, { mood: 'night', well: null })); return { ...court, john: put('約翰', 1, { z: -2, label: '還有一個門徒' }), jesus: jesusAt(9.8, { name: '被綁的耶穌', z: -3, glow: 0.4 }) }; },
    tell: s => [[12, 14, { '把他捆綁了': [named(s.jesus), tone('grief'), 'low'], '一個人替百姓死': [pic('cross', 1.9, 3), 'low'] }], [15, 18, { '還有一個門徒跟著': [named([s.peter, s.john]), 'step'], '看門的使女': [named(s.maid), 'breath'], '我不是': [face(s.peter, 'side', true), 'low'], '就生了炭火': [face(s.others, 'side'), 'crackle'] }]] },
  { set: () => { const hall = council({ council: at(1, 2) }); return { ...hall, officer: put('兵丁', at(6.4, 6.6), { z: -1.9, label: '差役', left: true }) }; },
    tell: s => [[19, 24, { '盤問他': [named(s.chief), leave(s.witnesses, 0.6), 'drum'], '我從來是明明地對世人說話': [named(s.jesus), rayUpon(s.jesus, 0.5), 'harp'], '用手掌打他': [dim(0.34, 0.28, 0.6), face(s.jesus, 'down'), 'thud', 'low'], '你為甚麼打我呢': [dim(0.9, 0.8), face(s.jesus, 'side'), tone('still'), 'breath'], '仍是捆著解去的': [off([s.jesus, s.officer], 1, 1.6), 'step'] }]] },
  { set: () => { const court = courtyard(sky => village({ ...sky, place: 'salem' }, { mood: 'night', well: null })); return court; },
    tell: s => [[25, 27, { '正站著烤火': [named(s.peter), 'crackle'], '彼得不承認': [face(s.peter, 'side', true), 'low'], '是彼得削掉耳朵那人的親屬': [face(s.others, 'up'), 'low'], '立時雞就叫了': [() => s.crow(), after(0.8, face(s.peter, 'glum'), cry(s.peter, 6)), tone('grief'), 'breath'] }, 5]] });

const whatIsTruth = scene(
  { goal: '天還早，走到衙門前', set: () => judgement({ sky: undefined }),
    tell: s => [[28, 32, { '往衙門內解去': [named(s.jesus), 'step'], '為甚麼事呢': [named(s.pilate), 'drum'], '這人若不是作惡的': [face(s.chiefs, 'up'), 'rumble'] }], [33, 38, { '你是猶太人的王嗎': [face(s.pilate, 'side', true), 'drum'], '我的國不屬這世界': [board('我的國不屬這世界', { small: true, seconds: 6 }), rayUpon(s.jesus, 0.9, 1), shine(s.jesus, 1.6), tone('light'), 'light', 'harp'], '特為給真理作見證': [pic('oillamp', 1.7), 'chime'], '真理是甚麼呢': [board('真理是甚麼呢？', { tone: 'stone' }), face(s.pilate, 'glum'), tone('still'), 'breath'], '我查不出他有甚麼罪來': [face(s.pilate, 'down'), 'low'] }], [39, 40, { '規矩': 'breath', '要巴拉巴': [face(s.people, 'pray'), pic('human:barabbas:down:sack', 1.9, 3), shake(0.14, 1.8), 'rumble', 'drum'] }, 4]] });

export const SCENES = [acrossTheKidron, fireInCourtyard, whatIsTruth];

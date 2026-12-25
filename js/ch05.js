// 約翰福音第五章：五個廊子；那天是安息日；出死入生；作見證的
import { CENTRE, at, bg, later, lieDown, pool, portico, thing } from './gospel.js';
import { after, board, crowd, cure, dim, face, gleam, go, jesusAt, named, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone } from './playbook.js';
import { country, town } from './stages.js';

const fivePorches = scene(
  { goal: '走到羊門旁邊的池子', stand: { lane: 2.5 }, set: () => { portico({ centre: CENTRE }); const water = pool(CENTRE + at(1.4, 2), { z: -2.6, scale: at(0.74, 0.92) }); const man = put('病了三十八年的人', 4.2, { z: -0.2 }), sick = ['瞎子', '聾子', '老婦人', '癱子'].slice(0, at(3, 4)).map((name, i) => put(name, [6.6, 8.3, 10, 11.4][i], { z: i % 2 ? -0.5 : -0.2, label: '', face: 'sit', left: true })); lieDown(man); return { water, man, sick, jesus: jesusAt(2) }; },
    tell: s => [[1, 5, { '有一個池子': [board('畢士大', { tone: 'stone' }), 'splash'], '躺著瞎眼的': [face(s.sick, 'glum'), 'low'], '等候水動': [() => s.water.stir(1.8, 4), 'wind', 'chime'], '病了三十八年': [() => gleam(s.man, '#ffe2a0', 12, 0.5)(), 'low'] }],
      [6, 9, { '你要痊癒嗎': [named(s.jesus), go(s.jesus, 3.2), board('你要痊癒嗎？', { seconds: 5 }), tone('still'), 'harp'], '沒有人把我放在池子裡': [() => s.man.wake('sit'), 'splash', 'breath'], '起來，拿你的褥子走吧': [shine(s.jesus, 1.7), board('起來！'), 'light', 'horn'], '那人立刻痊癒': [() => { cure(s.man, '潔淨了的人', 'pray')(); s.mat = thing('sleepmat', s.man.p.x, s.man.p.z, { y: 1.9, scale: 0.5 }); let on = true; const carry = () => { if (!on) return; s.mat.p.x = s.man.p.x; later(0.03, carry); }; carry(); }, face(s.sick, 'up'), 'chime'], '就拿起褥子來走了': [after(0.4, () => bg(s.man.go(pos(12), -0.8))), 'step', 'flute', tone('light')] }]] });

const thatWasSabbath = scene(
  { goal: '走在耶路撒冷的街上', set: () => { town('gold', 'salem'); const man = put('潔淨了的人', 4, { label: '醫好的人' }); return { man, critics: ['長老', '法利賽人'].map((name, i) => put(name, 6.4 + i * 1.3, { left: true, label: i ? '' : '猶太人' })), jesus: jesusAt(-2, { speed: 1.6 }) }; },
    tell: s => [[10, 13, { '今天是安息日': [named(s.critics[0]), 'low'], '那使我痊癒的': [named(s.man), 'chime'], '那醫好的人不知道是誰': 'breath' }], [14, 18, { '耶穌在殿裡遇見他': [go(s.jesus, 2.2), named(s.jesus), 'step'], '不要再犯罪': 'low', '我父做事直到如今，我也做事': [face(s.jesus, 'down'), board('我父做事，我也做事', { small: true }), ray(2.2, 0.8, 1), 'horn', 'light'], '越發想要殺他': [face(s.critics, 'up'), dim(0.6, 0.5), 'rumble'] }]] });

const deathToLife = scene(
  { goal: '走到猶太人中間', set: () => { country('dusk', 'salem', { mood: 'still' }); [6.4, 9.4].forEach(k => thing('tomb', pos(k), -2.6, { scale: 0.62 })); return { jesus: jesusAt(3, { face: 'down' }), people: crowd([2, 6], -1.4, { z: -1.8 }) }; },
    tell: s => [[19, 23, { '子憑著自己不能做甚麼': [named(s.jesus), 'breath'], '父愛子': [rayUpon(s.jesus, 0.8), 'heart', 'harp'], '叫死人起來': [ray(8, 0.4), 'low'], '叫人都尊敬子': [face(s.people, 'bow'), 'horn'] }], [24, 29, { '是已經出死入生了': [board('出死入生'), sky('dawn', 5), 'light', tone('light')], '死人要聽見': [shake(0.1, 2), ray(6.4, 0.7, 0.7), ray(9.4, 0.7, 0.7), 'rumble', 'horn'], '行善的，復活得生': [sky('glory', 3), 'harp'] }]] });

const scripturesTestify = scene(
  { goal: '留在聽道的人旁邊', set: () => { town('gold', 'salem'); const people = crowd([3, 8], 5.4, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(3.4), people }; },
    tell: s => [[30, 38, { '我憑著自己不能做甚麼': named(s.jesus), '約翰是點著的明燈': [pic(['human:john:down:camelhair', 'oillamp'], 1.8), 'crackle'], '我所做的事': [shine(s.jesus), 'light'], '差我來的父也為我作過見證': [ray(3.4, 0.7, 1), 'harp'] }], [39, 47, { '你們查考聖經': [pic('scroll', 2), 'scribble'], '給我作見證的就是這經': [board('給我作見證的就是這經', { small: true }), 'horn'], '不肯到我這裡來得生命': [face(s.people, 'glum'), 'low'], '你們所仰賴的摩西': [pic(['human:moses:down:wool', 'slab'], 1.8), 'drum'] }]] });

export const SCENES = [fivePorches, thatWasSabbath, deathToLife, scripturesTestify];

// 約翰福音第九章：往西羅亞池子裡去洗；是他，不是；盤問；主啊，我信
import { CENTRE, SKY, at, councilHall, pool, templeMount } from './gospel.js';
import { board, crowd, cure, dim, dusty, face, gleam, go, jesusAt, named, off, petal, pic, put, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { town } from './stages.js';

const SEEING = '看見了的人';
const washInSiloam = scene(
  { goal: '走在街上，看見一個人', set: () => { town('morning', 'salem'); return { jesus: jesusAt(3.4), man: put('生來瞎眼的人', 5.8, { left: true, face: 'sit' }), men: twelve([2, 5], -0.6, { spacing: at(0.95, 0.9) }) }; },
    tell: s => [[1, 5, { '看見一個人生來是瞎眼的': [named(s.man), 'breath'], '是誰犯了罪': [face(s.men, 'side'), 'low'], '顯出　神的作為來': [ray(5.8, 0.6), 'harp'], '黑夜將到': [dim(0.6, 0.5, 1.4), 'low'], '是世上的光': [dim(1.15, 1.05, 1.6), board('是世上的光'), shine(s.jesus, 1.6), 'light', 'horn'] }]] },
  { set: () => { town('morning', 'salem', { mood: 'still' }); return { jesus: jesusAt(4), man: put('生來瞎眼的人', 5.8, { left: true, face: 'sit', speed: 1.4 }) }; },
    tell: s => [[6, 6, { '用唾沫和泥': [face(s.jesus, 'bow'), dusty(5, 1, 10), 'tap'], '抹在瞎子的眼睛上': [face(s.jesus, 'side'), gleam(s.man, '#e8c890', 16, 1.2), pic(['hand', 'eye'], 1.7), 'harp'] }, 2]] },
  { set: () => { town('morning', 'salem', { mood: 'still' }); const water = pool(CENTRE + at(0.8, 1.4), { z: -2.2 }); return { water, man: put('生來瞎眼的人', -1, { speed: 1.4, z: -0.5 }) }; },
    tell: s => [[7, 7, { '往西羅亞池子裡去洗': [board('西羅亞', { tone: 'stone' }), go(s.man, 4.6, { pose: 'bow' }), 'step'], '他去一洗': [() => s.water.stir(1.8, 3), 'splash'], '回頭就看見了': [() => { cure(s.man, SEEING, 'up')(); }, sky('gold', 3), ray(4.6, 0.8), petal(60), tone('light'), 'light', 'horn'] }, 5]] });

const isItHe = scene(
  { goal: '走到他的鄰舍中間', set: () => { town('gold', 'salem'); const neighbours = crowd([4, 8], 6, { spacing: at(1, 1.05) }); neighbours.look('side', true); return { man: put(SEEING, 3.6), neighbours }; },
    tell: s => [[8, 12, { '他的鄰舍': [named(s.man), 'step'], '是他': [face(s.neighbours, 'side'), 'pop'], '是我': [board('是我'), face(s.man, 'pray'), 'chime'], '就看見了': [pic('eye', 1.9), gleam(s.man, '#ffe8b0', 24, 1.6), 'harp'], '我不知道': 'breath' }]] });

const nowISee = scene(
  { goal: '走到法利賽人那裡', set: () => { councilHall({ centre: CENTRE }); return { man: put(SEEING, 3), critics: ['法利賽人', '長老', '法利賽人'].slice(0, at(2, 3)).map((name, i) => put(name, 6.4 + i * 1.5, { left: true, z: -1.8, label: i ? '' : undefined })) }; },
    tell: s => [[13, 17, { '帶到法利賽人那裡': [named(s.critics[0]), 'step'], '安息日': 'low', '起了紛爭': [face(s.critics, 'side'), 'rumble'], '是個先知': [named(s.man), 'chime'] }]] },
  { set: () => { councilHall({ centre: CENTRE, mood: 'grief' }); return { parents: [put('瞎子的父親', 2.6, { face: 'glum' }), put('瞎子的母親', 3.8, { face: 'glum' })], critics: ['法利賽人', '長老', '法利賽人'].slice(0, at(2, 3)).map((name, i) => put(name, 6.6 + i * 1.5, { left: true, z: -1.8, label: i ? '' : undefined })) }; },
    tell: s => [[18, 23, { '叫了他的父母來': [named(s.parents), 'step'], '這是你們的兒子嗎': 'drum', '他是我們的兒子': [face(s.parents, 'side'), 'heart'], '是怕猶太人': [face(s.parents, 'glum'), dim(0.7, 0.6), 'low'], '你們問他吧': 'breath' }]] },
  { set: () => { councilHall({ centre: CENTRE }); return { man: put(SEEING, 3), critics: ['法利賽人', '長老', '法利賽人'].slice(0, at(2, 3)).map((name, i) => put(name, 6.4 + i * 1.5, { left: true, z: -1.8, label: i ? '' : undefined })) }; },
    tell: s => [[24, 27, { '第二次叫了': 'drum', '從前我是眼瞎的，如今能看見了': [named(s.man), board('從前我是眼瞎的，如今能看見了', { small: true, seconds: 6 }), rayUpon(s.man, 0.7), 'light', 'harp'], '也要作他的門徒嗎': 'chime' }], [28, 34, { '他們就罵他': [shake(0.08, 1.2), 'rumble'], '這真是奇怪': [face(s.man, 'up'), 'flute'], '從創世以來': [ray(3, 0.5), 'horn'], '於是把他趕出去了': [off(s.man, -1, 3), dim(0.6, 0.5), 'step', 'low'] }]] });

const lordIBelieve = scene(
  { goal: '走到殿外面', set: () => { templeMount({ ...SKY.dusk }, { temple: at(13.4, 16.4), mood: 'still' }); return { man: put(SEEING, 5.8, { face: 'glum', left: true }), jesus: jesusAt(0, { speed: 1.6 }), critics: ['法利賽人', '文士'].map((name, i) => put(name, 9 + i * 1.3, { left: true, z: -2.2, label: i ? '' : undefined })) }; },
    tell: s => [[35, 38, { '後來遇見他': [go(s.jesus, 4), named(s.jesus), 'step', 'harp'], '叫我信他呢': [face(s.man, 'up'), 'breath'], '現在和你說話的就是他': [shine(s.jesus, 1.8, 5), rayUpon(s.jesus, 0.8), 'light'], '主啊，我信': [board('主啊，我信！'), face(s.man, 'bow'), sky('gold', 3), petal(40), tone('light'), 'heart', 'horn'] }], [39, 41, { '叫不能看見的，可以看見': [pic('eye', 1.9), 'chime'], '難道我們也瞎了眼嗎': [named(s.critics[0]), 'low'], '所以你們的罪還在': [dim(0.7, 0.6), 'low'] }]] });

export const SCENES = [washInSiloam, isItHe, nowISee, lordIBelieve];

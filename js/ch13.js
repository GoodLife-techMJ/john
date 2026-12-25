// 約翰福音第十三章：倒水在盆裡；那時候是夜間了；新命令
import { CENTRE, at, towelAndBasin, upperRoom } from './gospel.js';
import { after, board, dim, face, gleam, jesusAt, named, off, one, pic, pos, put, ray, scene, shake, shine, tone } from './playbook.js';
import { lastSupper } from './passion.js';

const waterInBasin = scene(
  { goal: '走進樓上的房間', stand: { lane: 2.3 }, set: () => lastSupper(),
    tell: s => [[1, 5, { '就愛他們到底': [board('就愛他們到底'), shine(s.jesus), 'heart', 'harp'], '放在西門的兒子加略人猶大心裡': [() => face(s.find('猶大'), 'glum')(), dim(0.7, 0.6), 'low'], '就離席站起來': [face(s.jesus, 'side', true), dim(0.96, 0.86), 'step'], '拿一條手巾束腰': [pic('towel', 1.8, 3), 'breath'], '把水倒在盆裡': [pic(['ewer', 'basin'], 1.7, 4), 'splash', tone('still')], '就洗門徒的腳': 'splash' }, 1.4]] },
  { set: () => washingFeet(),
    tell: s => [[6, 11, { '你洗我的腳嗎': [named(s.peter), face(s.peter, 'glum'), 'low'], '後來必明白': [named(s.jesus), 'harp'], '你永不可洗我的腳': [face(s.peter, 'side'), 'breath'], '連手和頭也要洗': [pic('hand', 1.7, 3), face(s.peter, 'pray'), 'chime'], '全身就乾淨了': [() => s.pour(), 'splash', 'light'], '你們不都是乾淨的': [face(s.judas, 'glum'), 'low'] }]] },
  { set: () => lastSupper(),
    tell: s => [[12, 17, { '又坐下': [named(s.jesus), 'breath'], '你們也當彼此洗腳': [board('你們也當彼此洗腳', { small: true, seconds: 5 }), pic(['basin', 'towel'], 1.7), one(s.men, 0.1, man => gleam(man, '#c8ecff', 10, 1.4)), 'splash', 'harp'], '給你們作了榜樣': [shine(s.jesus, 1.4), 'light'], '若是去行就有福了': 'horn' }], [18, 20, { '用腳踢我': [dim(0.7, 0.6), 'low'], '就是接待我': [dim(0.96, 0.86), 'heart'] }]] });

const itWasNight = scene(
  { goal: '留在桌子旁邊', stand: { lane: 2.3 }, set: () => lastSupper({ mood: 'grief' }),
    tell: s => [[21, 25, { '心裡憂愁': [named(s.jesus), face(s.jesus, 'glum'), 'low'], '門徒彼此對看': [face(s.men, 'side'), 'breath'], '是耶穌所愛的': [() => s.find('約翰')?.named(2.4), 'harp'], '點頭對他說': [() => s.find('彼得')?.named(2), 'tap'], '主啊，是誰呢': 'breath' }], [26, 30, { '我蘸一點餅給誰': [() => s.bread.show(), 'low'], '遞給加略人': [after(0.3, () => s.bread.remove()), () => s.find('猶大')?.named(2.4), 'pop'], '撒但就入了他的心': [dim(0.56, 0.46), shake(0.06, 1.2), 'rumble'], '同席的人沒有一個知道': face(s.men, 'down'), '立刻就出去': [() => off(s.find('猶大'), 1, 2.4)(), 'step'], '那時候是夜間了': [board('那時候是夜間了', { tone: 'stone' }), dim(0.34, 0.28, 3), tone('void'), 'wind', 'low'] }, 5]] });

const newCommandment = scene(
  { goal: '走到還亮著燈的桌子旁邊', stand: { lane: 2.3 }, set: () => lastSupper({ names: at(['約翰', '彼得', '雅各', '安得烈', '腓力'], ['約翰', '彼得', '雅各', '安得烈', '腓力', '馬太', '巴多羅買', '多馬', '達太', '亞勒腓的兒子雅各', '奮銳黨的西門']), mood: 'still' }),
    tell: s => [[31, 35, { '如今人子得了榮耀': [named(s.jesus), ray('centre', 0.6), 'light'], '還有不多的時候': [face(s.men, 'glum'), 'breath'], '一條新命令': [board('彼此相愛', { seconds: 6 }), pic(['heart'], 2), shine(s.jesus, 1.6, 5), tone('light'), 'heart', 'harp'], '就認出你們是我的門徒': [one(s.men, 0.12, man => gleam(man, '#ffd0b0', 14, 1.5)), 'horn'] }], [36, 38, { '主往哪裡去': [() => s.find('彼得')?.named(2.4), 'breath'], '我願意為你捨命': [() => face(s.find('彼得'), 'pray')(), 'drum'], '雞叫以先': [pic('rooster', 1.7, 4), dim(0.66, 0.56), 'low'] }]] });

// 彼得坐著，耶穌彎下腰，盆子放在他腳前；.pour() 是水的亮光
function washingFeet() {
  upperRoom({ centre: CENTRE, mood: 'still' }); const basin = towelAndBasin(pos(at(5.7, 5.5)), 0.2), jesus = jesusAt(4.4, { z: -0.4, face: 'bow', glow: 0.5 }), peter = put('彼得', 6.7, { z: -0.6, face: 'sit', left: true }), others = ['約翰', '雅各', '安得烈', '馬太'].slice(0, at(2, 4)).map((name, i) => put(name, 8 + i * 1.15, { z: -1.6, face: 'sit', left: true, label: '' })), judas = put('猶大', 1.9, { z: -2, face: 'sit' });
  return { jesus, peter, others, judas, pour: () => { gleam(basin, '#c8ecff', 40, 0.8)(); gleam(peter, '#c8ecff', 24, 1)(); } };
}

export const SCENES = [waterInBasin, itWasNight, newCommandment];

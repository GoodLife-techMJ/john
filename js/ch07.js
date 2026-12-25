// 約翰福音第七章：住棚節；不可按外貌斷定是非；從哪裡來；活水的江河；差役空手回來
import { Actor, CENTRE, R, SKY, at, councilHall, onUpdate, templeMount } from './gospel.js';
import { after, board, crowd, dim, face, go, jesusAt, named, off, petal, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone } from './playbook.js';
import { P as sparks } from './stagecraft.js';
import { town } from './stages.js';

const festival = (sky, options = {}) => { templeMount({ ...sky }, { temple: at(12.4, 15), mood: 'city', ...options }); [-1.6, 2, 8.6].slice(0, at(2, 3)).forEach((k, i) => new Actor('booth', pos(k), -3.2 - i * 0.2, { scale: 0.62 })); };
const notMyTime = scene(
  { goal: '走進加利利的村子', set: () => { town('morning', 'north'); return { jesus: jesusAt(3.4), brothers: ['雅各', '約西', '猶大的兄弟'].slice(0, at(2, 3)).map((name, i) => put(['少年人', '同伴', '鄉下人'][i], 6 + i * 1.3, { left: true, label: i ? '' : '耶穌的弟兄' })), people: crowd([0, 4], 10.6, { z: -2.2 }) }; },
    tell: s => [[1, 5, { '猶太人的住棚節近了': [pic('booth', 1.9), 'chime'], '你離開這裡': [named(s.brothers), 'low'], '不信他': [face(s.brothers, 'glum'), 'breath'] }], [6, 9, { '我的時候還沒有到': [named(s.jesus), board('我的時候還沒有到'), 'harp'], '仍舊住在加利利': 'wind' }], [10, 13, { '他也上去過節': [off(s.brothers, 1, 2.4), after(1.6, go(s.jesus, 7)), sky('dusk', 4), 'step'], '尋找耶穌': 'low', '他是好人': 'chime', '因為怕猶太人': [dim(0.7, 0.6), 'low'] }]] });

const righteousJudgement = scene(
  { goal: '節期當中，走進殿裡', set: () => { festival(SKY.gold); const people = crowd([4, 9], 5.8, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(3.2, { face: 'down' }), people }; },
    tell: s => [[14, 18, { '上殿裡去教訓人': [named(s.jesus), 'horn'], '怎麼明白書呢': [face(s.people, 'side'), pic('scroll', 1.8, 3), 'low'], '那差我來者的': [ray(3.2, 0.7), 'harp'], '曉得這教訓': 'chime' }], [19, 24, { '摩西豈不是傳律法給你們': [pic(['human:moses:down:wool', 'slab'], 1.8), 'drum'], '你是被鬼附著': [shake(0.06, 1), 'rumble'], '叫一個人全然好了': [shine(s.jesus), 'light'], '不可按外貌斷定是非': [board('不可按外貌斷定是非', { small: true, seconds: 5 }), pic(['eye', 'heart'], 1.7), 'harp'] }]] });

const whereFrom = scene(
  { goal: '走到議論的人群裡', set: () => { festival(SKY.gold); const people = crowd([3, 8], 5.8, { spacing: at(1, 1.05) }); return { jesus: jesusAt(3.2, { face: 'down' }), people, officers: ['兵丁', '第二個兵丁'].map((name, i) => put(name, 13 + i * 1.2, { left: true, label: i ? '' : '差役', speed: 2.4, z: -2.4 })) }; },
    tell: s => [[25, 29, { '這不是他們想要殺的人嗎': [face(s.people, 'side', true), 'low'], '沒有人知道他從哪裡來': 'breath', '我來並不是由於自己': [named(s.jesus), ray(3.2, 0.8, 0.9), board('我來並不是由於自己', { small: true }), 'horn', 'light'] }], [30, 36, { '沒有人下手': [shake(0.06, 1.2), 'drum'], '信他的': [face(s.people, 'pray'), 'chime'], '打發差役去捉拿他': [go(s.officers, 8.4, { gap: 1.2 }), named(s.officers[0]), 'clang', 'step'], '回到差我來的那裡去': [ray(3.2, 0.5), 'breath', 'harp'], '這人要往哪裡去': [face(s.people, 'side'), 'low'] }]] });

// 活水：從耶穌站的地方，往兩邊流出去的光點
const livingRiver = (x, flow) => onUpdate(dt => { for (let i = 0; i < 3; i++) if (R() < dt * 26 * flow.k) { const side = R() < 0.5 ? -1 : 1; sparks().emit({ x: x + side * R() * 0.6, y: 0.9 + R() * 0.3, z: -0.4 + R() * 1.2, vx: side * (2 + R() * 3), vy: 0.3 + R() * 0.5, g: 0.6, life: 2.4, size: 0.08, color: ['#2c84b4', '#4ca4d0', '#a8dcf0'][i % 3], bright: 0.9 }); } });
const riversOfLivingWater = scene(
  { goal: '節期最大的那一日，走到殿前', set: () => { festival(SKY.gold, { mood: 'light' }); const people = crowd([4, 10], 0, { spacing: at(2.2, 1.2), z: -2.2 }), flow = { k: 0 }; const jesus = jesusAt(5, { face: 'down' }); livingRiver(jesus.p.x, flow); return { jesus, people, flow }; },
    tell: s => [[37, 39, { '就是最大之日': [petal(40), 'timbrel', 'horn'], '人若渴了': [named(s.jesus), face(s.people, 'side'), board('人若渴了，可以到我這裡來喝', { small: true, seconds: 5 }), tone('light'), 'harp'], '活水的江河': [() => { s.flow.k = 1.4; }, shine(s.jesus, 1.8, 6), 'splash', 'light'], '受聖靈說的': [pic('sky:dove', 1.8), 'wind'] }], [40, 44, { '這真是那先知': [face(s.people, 'pray'), () => { s.flow.k = 0.4; }, 'chime'], '伯利恆': [pic('human:david:down:royal', 1.8, 3), 'low'], '起了紛爭': [face(s.people, 'side'), shake(0.08, 1.2), 'rumble'], '只是無人下手': 'breath' }]] });

const neverSpokeLikeThis = scene(
  { goal: '走進公會的屋子', set: () => { councilHall({ centre: CENTRE }); return { officers: ['兵丁', '第二個兵丁'].map((name, i) => put(name, 2 + i * 1.3, { label: i ? '' : '差役' })), chiefs: ['祭司長', '法利賽人', '法利賽人'].slice(0, at(2, 3)).map((name, i) => put(name, 5.6 + i * 1.4, { left: true, z: -1.8, label: i > 1 ? '' : undefined })), nico: put('尼哥底母', at(9.4, 10), { left: true, z: -1.4 }) }; },
    tell: s => [[45, 49, { '為甚麼沒有帶他來': [named(s.chiefs[0]), 'drum'], '從來沒有像他這樣說話的': [named(s.officers[0]), board('從來沒有像他這樣說話的', { small: true }), 'harp'], '受了迷惑': 'low' }], [50, 52, { '內中有尼哥底母': [named(s.nico), go(s.nico, at(8.4, 9)), 'step'], '不先聽本人的口供': [rayUpon(s.nico, 0.4), 'horn'], '也是出於加利利嗎': [face(s.chiefs, 'side', false), 'low'] }]] });

export const SCENES = [notMyTime, righteousJudgement, whereFrom, riversOfLivingWater, neverSpokeLikeThis];

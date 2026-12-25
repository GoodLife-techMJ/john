// 每一章的劇本都從這裡拿零件；另外放幾個每一章都用得到的小動作
import { Actor, Beast, P2, S, bg, env, later, onUpdate, play, setMood, tween, tweenEnv } from './kit.js';
import { heaven } from './actors.js';
import { pictureHeight, pictureRow } from './visions.js';
import { plaque } from './names.js';
import { SKY } from './skies.js';
import { godText } from './story.js';
import { standAt } from './town.js';

export { Actor, Beast, R, bg, dustUp, fire, fly, later, onUpdate, petals, play, tally, tween } from './kit.js';
export { SKY } from './skies.js';
export { arrive, changeScene, close, standBy, tell } from './narrate.js';
export { cast, exit, holding, recast, sparkle } from './actors.js';
export { tremble, walkTo, weep } from './troupe.js';
export { bonfire, farTown, home, standAt, village } from './town.js';
export { openGround } from './kingdom.js';
export { quake, torchFor } from './battle.js';
export { lieDown, dot, lights } from './handy.js';
export { stones } from './deeds.js';
export { lampFor } from './citadel.js';
export { grainField, vineyard } from './land.js';
export { basketFor, boatAt, hillside, inTheBoat, jumpFish, lakeside, lakeTown, synagogue } from './galilee.js';
export { chamber, councilHall, gardenTomb, gethsemane, golgotha, portico, praetorium, templeMount, upperRoom } from './jerusalem.js';
export { royalEntry } from './parade.js';
export { charcoalFire, firstLight, growingVine, lazarusTomb, pool, stoneJars, towelAndBasin } from './signs.js';
export { sproutRow } from './parables.js';
export { angelAt, bearCross, comeNear, disciples, doveDescends, heal, lord, multitude } from './miracles.js';

export const CENTRE = 10.4; // 每一幕的中間；旅人站在左邊 5.5 的地方
export const at = (tall, wide) => P2() ? tall : wide; // 直的手機、橫的螢幕各放哪裡
// 天色慢慢變
export const turnSky = (name, seconds = 3, extra = {}) => bg(tweenEnv({ ...(typeof name === 'string' ? SKY[name] : name), ...extra }, seconds));
export const dimAll = (hemiI = 0.5, keyI = 0.4, seconds = 2) => bg(tweenEnv({ hemiI, keyI }, seconds));
// 天上亮起一排圖畫，過一會兒收起來
export function show(names, { seconds = 4, lift = 0, centre = CENTRE, size, cloud, spacing } = {}) { const row = pictureRow([].concat(names), centre, pictureHeight() + lift, { size, cloud, spacing }); row.show(); later(seconds, () => row.hide()); return row; }
// 天上一句話的牌子；「　神」會跟著設定變成「上帝」或「神」
export function sign(text, { x = CENTRE, y = pictureHeight() + 0.2, z = -3, tone = 'gold', seconds = 4, unit = P2() ? 0.05 : 0.056 } = {}) { const board = plaque(godText(text), x, y, z, { tone, unit }); bg(board.show(0.5, 1)); board.shine(); play('star'); if (seconds) later(seconds, () => bg(board.fade(0.8))); return board; }
// 從天上照下來的光
export function rayOn(x, { rest = 0.3, peak = 2.6, width = 0.46, ...options } = {}) { const day = env.hemiI > 1.15, soft = day ? 0.5 : 0.8; const light = heaven(x, { rest: Math.min(rest, 1) * soft, width: Math.min(width, day ? 0.7 : 1.1), ...options }); light.pulse(peak * soft); return light; } // 白天的光柱淡一點，才不會整片發白
// 走到水裡：水淹到腰
export function wade(person, x, z = -3, deep = -0.12) { const from = person.p.x, fromZ = person.p.z; play('wstep'); const state = { y: 0.75 }; standAt(person, 0.75); onUpdate(() => { person.p.y = state.y; }); return tween(1.2, t => { person.p.x = from + (x - from) * t; person.p.z = fromZ + (z - fromZ) * t; state.y = 0.75 + (deep - 0.75) * t; }).then(() => play('splash')); }
// 牲口慢慢走
export const beast = (kind, x, z = -2, options = {}) => new Beast(kind, x, z, { sp: 1.2, ...options });
export const thing = (art, x, z = -2, options = {}) => new Actor(art, x, z, { scale: 0.8, ...options });
export const isPart = number => S.part === number;
export { setMood as music };

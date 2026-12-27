/** Puts the interface on the page and connects its buttons. */
import * as A from '../art';
import { app, type Tab } from '../app';
import { LANDMARKS, UNITS, WIDEN_STAR, widenCost, type Landmark, type Role, type UnitType } from '../game/data';
import * as G from '../game/engine';
import { askInstall, installed, onInstallChange } from '../install';
import { LINK, makePostcard } from '../postcard';
import { importCode, prefs, savePrefs } from '../save';
import * as sound from '../sound';
import { aboveRoof, type ViewMode } from '../view/tower';
import { cardHTML } from './cards';
import { art, btn, cash, coin, esc, face, icon, signed, star, usd } from './kit';
import { MAP, sheetHTML } from './sheets';
import { tip, track } from './tips';

const VIEWS: [ViewMode, string, string][] = [['happy', 'Happiness', 'How happy each tenant is'], ['access', 'Access', 'Getting in and out. Elevators show how full they are'], ['quiet', 'Quiet', 'Noise from neighbors'], ['care', 'Care', 'Cleaning and repairs'], ['nearby', 'Nearby', 'Shops, laundries and other things people want close by'], ['rent', 'Rent', 'What each unit pays a day']];
let root: HTMLElement; const parts: Record<string, HTMLElement> = {}, shown: Record<string, string> = {};
/** Replace a region only when it changed, and keep scroll positions and focus. */
function put(k: string, html: string) {
  if (shown[k] === html) return; shown[k] = html;
  const el = parts[k], keep = new Map<string, [number, number]>(), focus = el.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset?.do : undefined;
  const scrollers = () => [el, ...el.querySelectorAll<HTMLElement>('[data-keep]')];
  for (const q of scrollers()) keep.set(q.dataset.keep ?? '', [q.scrollLeft, q.scrollTop]);
  el.innerHTML = html;
  for (const q of scrollers()) { const p = keep.get(q.dataset.keep ?? ''); if (p) { q.scrollLeft = p[0]; q.scrollTop = p[1]; } }
  if (focus) el.querySelector<HTMLElement>(`[data-do="${CSS.escape(focus)}"]`)?.focus({ preventScroll: true });
}

function top(): string {
  const s = app.s, net = G.money(s).net, h = G.average(s), p = G.people(s), sp = app.speed, held = app.paused && sp > 0;
  const go = sp === 0 || held ? '<svg viewBox="0 0 20 20" width="20" height="20"><rect x="4" y="3" width="4" height="14" rx="1.500"/><rect x="12" y="3" width="4" height="14" rx="1.500"/></svg>' : `<svg viewBox="0 0 20 20" width="16" height="16"><path d="M5 3l12 7-12 7z"/></svg><small>${sp}x</small>`;
  return `<button class="plate" data-do="rents" aria-label="Money: ${usd(s.cash)}, ${signed(net)} a day. Open rents">${coin(24)}<span><strong class="${s.cash < 0 ? 'poor' : ''}">${cash(s.cash)}</strong><small class="${net < 0 ? 'poor' : 'gain'}">${Math.abs(net) >= 9999.5 ? `${net < 0 ? '−' : '+'}$${Math.round(Math.abs(net) / 1000)}k` : signed(net)}/day</small></span></button>
<div class="plate dark"><button data-do="goals" aria-label="Day ${s.day}, ${s.star} stars. Open goals"><b>Day ${s.day}</b><span class="dots">${s.star >= 6 ? '<i class="crown">♛</i>' : [1, 2, 3, 4, 5].map((n) => star(n <= s.star, 11)).join('')}</span></button><button class="speed${sp === 0 || held ? ' held' : ''}" data-do="speed" aria-label="${sp === 0 ? 'Paused. Play' : `Speed ${sp}. Change speed`}">${go}</button><i id="clock"></i></div>
<button class="plate" data-do="view:happy" aria-label="${Math.round(h)} happiness, ${p} people. Show happiness">${face(p ? h : 60, 26)}<span><strong>${p ? Math.round(h) : '–'}</strong><small>${p} ${p === 1 ? 'person' : 'people'}</small></span></button>`;
}
function bottom(): string {
  const s = app.s, need = G.loads(s), short = (s.units.length > 8 || s.shafts.length > 0) ? (['cleaner', 'tech'] as Role[]).filter((r) => s.staff[r] < need[r as 'cleaner'] - 0.05).length : 0, leaving = s.units.filter((u) => { const d = G.leaving(u); return d && d <= 15; }).length;
  const b = (act: string, name: string, ic: A.IconName, badge = 0) => `<button data-do="${act}"><span class="round">${icon(ic, 24, A.C.paper)}${badge ? `<em>${badge}</em>` : ''}</span>${name}</button>`;
  return b('staff', 'Staff', 'staff', short) + `<button class="buildbtn" data-do="build"><span>${icon('build', 34)}</span>Build</button>` + b('goals', 'Goals', 'goal', leaving);
}
function bubble(): string {
  if (app.sheet || app.cards.length || app.mode !== 'none') { if (app.toast && app.now() < app.toast.until && !app.cards.length) return toastHTML(); return ''; }
  if (app.toast && app.now() < app.toast.until) return toastHTML();
  const t = tip(); if (!t) return '';
  return `<div class="tipbox">${art('por' + t.who, () => (t.who < 0 ? A.doorkeeper() : A.portrait(t.who)), 58)}<div><small>${t.name}</small><p>${t.says}</p><b>${t.does}</b>${t.button ? btn(t.button.label, t.button.act, 'small') : ''}</div>${t.skip ? '<button class="skip" data-do="skiptips">Skip tips</button>' : t.key ? `<button class="skip" data-do="tipno:${t.key}">Dismiss</button>` : ''}</div>`;
}
function toastHTML() { const t = app.toast!; return `<div class="toast ${t.tone ?? ''}" role="status"><span>${esc(t.text)}</span>${t.act ? `<button data-do="toast">${t.act.label}</button>` : ''}</div>`; }
function signs(): string {
  const s = app.s; if (app.sheet || app.mode !== 'none') return '';
  const f = G.nextFloor(s), w = s.w < 14;
  return (s.event && !app.cards.length ? `<button id="guest" data-do="guest" aria-label="A visitor is at the door. Talk to them">${art('por' + G.visitorLook(s), () => A.portrait(G.visitorLook(s)), 46)}<em>!</em></button>` : '') + (f.locked === 'full' ? '' : `<button id="hook" class="sign gold${f.locked ? ' off' : s.cash < f.total ? ' poor' : ''}${s.tut === 2 ? ' pulse' : ''}" data-do="addfloor"><b>Add floor ${s.floors + 1}</b><span>${f.locked ? `At ${s.star + 1} stars` : usd(f.total)}</span></button>`)
    + (w ? `<button id="lot" class="sign lot" data-do="widensign"><b>Widen</b><span>${s.star < WIDEN_STAR[s.w] ? `${WIDEN_STAR[s.w]} ${star(true, 14)}` : usd(widenCost(s.w, s.floors))}</span></button>` : '');
}
function views(): string {
  if (app.mode === 'none') return '';
  return `<div class="viewbar"><div class="row"><p><b>${VIEWS.find((v) => v[0] === app.mode)![1]}.</b> ${VIEWS.find((v) => v[0] === app.mode)![2]}</p><button class="x" data-do="viewoff" aria-label="Close views">✕</button></div><div class="chips" data-keep="chips">${VIEWS.map(([k, n]) => `<button class="${app.mode === k ? 'on' : ''}" aria-pressed="${app.mode === k}" data-do="view:${k}">${n}</button>`).join('')}</div><div class="key">${face(80, 18)} 70 or more ${face(65, 18)} 60 to 69 ${face(20, 18)} below 60</div></div>`;
}
function list(): string {
  const s = app.s;
  return `<h2>${esc(s.name)}, floor by floor</h2><ul>${Array.from({ length: s.floors }, (_, i) => s.floors - 1 - i).map((f) => `<li>Floor ${f + 1}: ${s.units.filter((u) => u.f === f).sort((a, b) => a.x - b.x).map((u) => `<button data-do="unit:${u.id}">${UNITS[u.t].family === 'amenity' ? UNITS[u.t].name : u.ten ? `${esc(u.name)}, ${UNITS[u.t].name}, happiness ${Math.round(u.H)}` : `${UNITS[u.t].name}, for rent`}</button>`).join(' ') || 'nothing built'}</li>`).join('')}</ul>`;
}
/** How far each row of building cards was scrolled, kept while the menu is closed. */
const rowAt: Record<string, number> = {}; let rowTab = '', rowPick: string | null = null, rowStar = 0;
let lastCard = '', touching = false, scrolled = 0, owed = false;
/** A repaint caused by the clock waits while a finger is down or a row is scrolling, so no tap is lost. */
const busy = () => touching || performance.now() - scrolled < 200;
function paint() {
  if (app.ticking && busy()) { owed = true; return; }
  owed = false;
  track();
  document.documentElement.classList.toggle('large', prefs.large); document.documentElement.classList.toggle('calm', app.calm);
  put('top', top()); put('bottom', app.sheet || app.mode !== 'none' ? '' : bottom()); put('signs', signs()); put('views', views());
  const sh = app.sheet; parts.sheet.dataset.k = sh?.k ?? ''; put('sheet', sheetHTML()); parts.sheet.classList.toggle('open', !!sh);
  // New buildings go to the front, so start there after a new star.
  if (app.s.star !== rowStar) { rowStar = app.s.star; for (const k in rowAt) delete rowAt[k]; }
  if (sh?.k === 'build') { app.noteBuild(); if (sh.tab !== rowTab || sh.pick !== rowPick) { const r = parts.sheet.querySelector<HTMLElement>('.cards'); if (r) { if (sh.tab !== rowTab) r.scrollLeft = rowAt[sh.tab] ?? 0; const on = r.querySelector<HTMLElement>('.card.on'), a = r.getBoundingClientRect(), c = on?.getBoundingClientRect(); if (c && (c.left < a.left || c.right > a.right)) r.scrollLeft += c.left - a.left - (a.width - c.width) / 2; } } }
  rowTab = sh?.k === 'build' ? sh.tab : ''; rowPick = sh?.k === 'build' ? sh.pick : null;
  const c = app.cards[0], html = c ? cardHTML(c) : ''; if (c && !html) { app.cards.shift(); paint(); return; }
  put('card', html ? `<div class="paper" role="dialog" aria-modal="true" data-keep="paper">${html}</div>` : ''); parts.card.classList.toggle('open', !!html);
  if (c?.k === 'postcard' && lastCard !== 'postcard') void drawPostcard(); lastCard = c?.k ?? '';
  put('bubble', bubble()); put('list', list());
  app.redraw();
}
function frame() {
  if (owed && !busy()) paint();
  if (app.toast && app.now() > app.toast.until) { app.toast = null; put('bubble', bubble()); }
  const v = app.view, s = app.s, cam = v.cam;
  const hook = document.getElementById('hook'), lot = document.getElementById('lot'), clock = document.getElementById('clock');
  if (hook) { const p = v.hook(s), w = hook.offsetWidth, x = Math.max(w / 2 + 6, Math.min(cam.w - w / 2 - 6, p.x)), y = Math.max(74 + parts.bubble.offsetHeight + (parts.bubble.offsetHeight ? 6 : 24), p.y + 26); const gone = p.y + 26 > cam.h - 150 || cam.sy(-s.floors * 68) < 96; hook.style.transform = `translate(${x - w / 2}px,${y}px)`; hook.style.setProperty('--rope', `${Math.max(0, Math.min(60, y - p.y))}px`); hook.style.visibility = gone ? 'hidden' : ''; }
  if (lot) { const w = lot.offsetWidth, x = Math.min(cam.w - w - (parts.strip.classList.contains('open') ? 34 : 4), cam.sx(s.w * 28 + 8)), y = cam.sy(0) - lot.offsetHeight + 26; lot.style.transform = `translate(${x}px,${y}px)`; lot.style.visibility = y > cam.h || y < 60 ? 'hidden' : ''; }
  // The visitor's bubble hangs over the front door, or waits by the bottom bar when the door is out of sight.
  const guest = document.getElementById('guest'); if (guest) { const y = cam.sy(-24) - 62, low = cam.h - parts.bottom.offsetHeight - 78, away = y > low || y < 130; guest.classList.toggle('away', away); guest.style.transform = away ? `translate(10px,${low}px)` : `translate(${Math.max(6, Math.min(cam.w - 62, cam.sx(4 * 28) - 28))}px,${y}px)`; }
  if (clock) clock.style.transform = `scaleX(${s.t})`;
  const tall = (s.floors * 68 + 120) * cam.z > cam.h * 0.86 && !app.sheet && app.mode === 'none' && !app.cards.length; parts.strip.classList.toggle('open', tall);
  if (tall) { const F = s.floors, a = Math.max(0, -cam.wy(cam.h - 100) / 68), b = Math.min(F, -cam.wy(100) / 68), w = parts.strip.firstElementChild!.children; (w[0] as HTMLElement).textContent = String(F); const win = w[1].firstElementChild as HTMLElement; win.style.bottom = `${(a / F) * 100}%`; win.style.height = `${(Math.max(0.6, b - a) / F) * 100}%`; }
}

// ---------------------------------------------------------------- sharing
let picture: Blob | null = null;
async function drawPostcard() {
  picture = null;
  try { picture = await makePostcard(); const box = document.getElementById('postcard'); if (box) { const im = new Image(); im.alt = 'A picture of your tower'; im.src = URL.createObjectURL(picture); box.replaceChildren(im); } }
  catch { const box = document.getElementById('postcard'); if (box) box.innerHTML = '<p>The picture could not be made on this phone.</p>'; }
}
async function sendPicture() {
  if (!picture) return;
  const file = new File([picture], 'my-tower.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], text: `My tower in Floorplay: ${LINK}` }); } catch { /* closed the share menu */ } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(picture); a.download = 'my-tower.png'; a.click(); app.say('Picture saved.', 'good');
}
async function copy(text: string, done: string) { try { await navigator.clipboard.writeText(text); app.say(done, 'good'); } catch { app.say('Copying is blocked here. Press and hold the text instead.', 'bad'); } }
async function invite() { if (navigator.share) { try { await navigator.share({ title: 'Floorplay', text: 'Build a tower with me:', url: LINK }); } catch { /* closed */ } } else await copy(LINK, 'Link copied.'); }

// ---------------------------------------------------------------- buttons
const keepName = () => { const el = document.getElementById('towername') as HTMLInputElement | null; if (el) { app.s.name = el.value.trim() || 'Floorplay Tower'; app.save(); } };
function run(what: string, el: HTMLElement) {
  const [k, a = '', b = ''] = what.split(':'), s = app.s, sh = app.sheet, n = Number(a);
  switch (k) {
    case 'close': keepName(); app.close(); break;
    case 'rents': case 'staff': case 'goals': case 'settings': case 'backup': if (k === 'rents') s.asked.plates = true; app.closeCardIfAny(); app.open({ k }); break;
    case 'build': app.resumeBuild(); break;
    case 'views': case 'view': sound.play('tap'); app.sheet = null; app.placing = null; app.mode = k === 'views' ? 'happy' : (a as ViewMode); paint(); break;
    case 'guest': if (s.event) { s.asked.guest = true; sound.play('tap'); app.cards.push({ k: 'event' }); paint(); } break;
    case 'go': app.openBuild(a as Tab, b || null); if (b === 'roof') { app.toRoof(); paint(); } break;
    case 'ledger': if (sh?.k === 'rents') { sh.ledger = !sh.ledger; paint(); } break;
    case 'alltypes': if (sh?.k === 'rents') { sh.types = true; paint(); } break;
    case 'buymark': { const m = a as Landmark; if (app.act(() => G.addLandmark(s, m), { done: `${LANDMARKS[m].name} built.`, undo: true, sfx: 'star' })) { app.close(); app.view.cam.above = aboveRoof(s); app.view.cam.go({ y: app.view.cam.roofY() }); } break; }
    case 'viewoff': app.mode = 'none'; paint(); break;
    case 'speed': sound.play('tap'); if (app.held) { if (sh) app.close(); break; } app.speed = app.speed === 0 ? 1 : app.speed === 1 ? 2 : app.speed === 2 ? 4 : 0; paint(); break;
    case 'addfloor': { const f = G.nextFloor(s); if (f.locked && !sh) app.say(`Floor ${s.floors + 1} opens at ${f.locked}. See Goals.`); else app.addFloor(); break; }
    case 'widensign': if (s.star < WIDEN_STAR[s.w]) app.say(`Your building can grow wider at ${WIDEN_STAR[s.w]} stars.`); else app.openBuild('lift', 'widen'); break;
    case 'widen': app.widen(); break;
    case 'tab': app.placing = null; app.shaftAt = null; app.sheet = { k: 'build', tab: a as Tab, pick: null }; sound.play('tap'); app.redraw(); paint(); break;
    case 'pick': sound.play('tap'); app.pick(a); break;
    case 'spot': { const q = app.placing; if (q?.at) { const i = (q.spots.indexOf(q.at) + n + q.spots.length) % q.spots.length; app.place(q.spots[i]); sound.play('tap'); paint(); } break; }
    case 'col': { const c = app.shaftColumns().sort((p, q) => p - q), i = c.indexOf(app.shaftAt!); app.shaftAt = c[(i + n + c.length) % c.length]; sound.play('tap'); app.redraw(); paint(); break; }
    case 'place': app.confirmPlace(); break;
    case 'buylift': { const x = app.shaftAt!; if (app.act(() => G.addShaft(s, x), { done: 'Elevator built.', undo: true, sfx: 'floor' })) { s.asked.lift = true; app.close(); } break; }
    case 'buyroof': if (app.act(() => G.addRoof(s), { done: 'The roof garden is open.', undo: true, sfx: 'build' })) { app.close(); app.view.cam.go({ y: app.view.cam.roofY() }); } break;
    case 'openlift': { const h = s.shafts.find((q) => q.id === n); if (h) app.openLift(h); break; }
    case 'unit': app.openUnit(n); break;
    case 'toast': { const t = app.toast; app.toast = null; t?.act?.run(); paint(); break; }
    case 'more': case 'less': if (sh?.k === 'unit') { sh.more = k === 'more'; sh.sure = false; paint(); } break;
    case 'scope': if (sh?.k === 'unit') { sh.all = !!n; paint(); } break;
    case 'rent': if (sh?.k === 'unit') { sh.rent = Math.round(G.clamp(sh.rent + n * 0.1, 0.7, 1.5) * 10) / 10; sound.play('tap'); paint(); } break;
    case 'setrent': if (sh?.k === 'unit') { const u = s.units.find((q) => q.id === sh.id)!; if (app.act(() => G.setRent(s, u, sh.rent, sh.all), { done: sh.all ? `Every ${UNITS[u.t].name} is now ${Math.round(sh.rent * 100)}% of market.` : 'New rent set.', undo: true, sfx: 'coin' })) app.close(); } break;
    case 'level': { const t = a as UnitType, us = s.units.filter((u) => u.t === t); app.act(() => G.setRent(s, us.find((u) => !u.ten || s.day >= u.lock) ?? us[0], Number(b), true), { done: `${UNITS[t].name} rents set to ${Math.round(Number(b) * 100)}%.`, undo: true, sfx: 'tap' }); break; }
    case 'move': if (sh?.k === 'unit') app.startMove(s.units.find((q) => q.id === sh.id)!); break;
    case 'renovate': if (sh?.k === 'unit') { const u = s.units.find((q) => q.id === sh.id)!; if (app.act(() => G.renovate(s, u), { done: 'Renovated.', undo: true, sfx: 'build' })) { sh.more = false; paint(); } } break;
    case 'demolish': if (sh?.k === 'unit') { if (!sh.sure) { sh.sure = true; paint(); break; } const u = s.units.find((q) => q.id === sh.id)!; if (app.act(() => G.demolish(s, u), { done: `${UNITS[u.t].name} demolished.`, undo: true, sfx: 'floor' })) app.close(); } break;
    case 'fix': fix(a, b as UnitType); break;
    case 'range': if (sh?.k === 'lift') { setHandle(a as 'lo' | 'hi', sh[a as 'lo' | 'hi'] + Number(b)); sound.play('tap'); } break;
    case 'setrange': if (sh?.k === 'lift') { const h = s.shafts.find((q) => q.id === sh.id)!; if (app.act(() => G.setRange(s, h, sh.lo, sh.hi), { done: `Now serves floors ${sh.lo + 1} to ${sh.hi + 1}.`, undo: true, sfx: 'build' })) paint(); } break;
    case 'uplift': if (sh?.k === 'lift') app.act(() => G.upgradeShaft(s, s.shafts.find((q) => q.id === sh.id)!), { done: 'Elevator upgraded.', undo: true, sfx: 'build' }); break;
    case 'droplift': if (sh?.k === 'lift') { if (!sh.sure) { sh.sure = true; paint(); break; } if (app.act(() => G.removeShaft(s, s.shafts.find((q) => q.id === sh.id)!), { done: 'Elevator removed.', undo: true, sfx: 'floor' })) app.close(); } break;
    case 'hire': app.act(() => G.hire(s, a as Role, Number(b) as 1 | -1), { sfx: 'tap' }); app.makeJobs(); paint(); break;
    case 'auto': s.autoRent = !s.autoRent; app.save(); paint(); break;
    case 'pref': { const p = a as 'sound' | 'calm' | 'large'; prefs[p] = !prefs[p]; savePrefs(); if (p === 'sound') prefs.sound ? sound.wake() : sound.sleep(); keepName(); paint(); break; }
    case 'tips': s.tut = 1; s.asked = {}; app.close(); break;
    case 'tipno': s.asked[a] = true; app.save(); paint(); break;
    case 'skiptips': s.tut = 7; app.save(); paint(); break;
    case 'tipgoals': s.tut = 7; app.save(); app.open({ k: 'goals' }); break;
    case 'tip': s.asked[a] = true; if (a === 'lift') app.openBuild('lift', 'lift'); else if (a === 'full') app.openLift(s.shafts.slice().sort((p, q) => G.fullness(q) - G.fullness(p))[0]); else app.open({ k: 'staff' }); break;
    // cards
    case 'begin': keepName(); s.tut = Math.max(1, s.tut); sound.wake(); app.nextCard(); void navigator.storage?.persist?.().catch(() => false); break;
    case 'nextcard': app.nextCard(); offerInstall(); break;
    case 'collect': sound.wake(); sound.play('coin'); app.nextCard(); break;
    case 'rescueok': app.nextCard(); app.open({ k: 'rents' }); break;
    case 'event': { const e = s.event, visit = e?.kind === 'critic' && n === 1 ? e.unit : undefined; G.answerEvent(s, n === 1); app.nextCard(); app.save(); if (visit) app.openUnit(visit); break; }
    case 'install': app.sheet = null; app.cards.push({ k: 'install' }); paint(); break;
    case 'doinstall': void askInstall().then((ok) => { if (ok) app.nextCard(); else paint(); }); break;
    case 'postcard': if (app.cards[0]) app.cards.shift(); app.sheet = null; app.cards.unshift({ k: 'postcard' }); paint(); break;
    case 'sendcard': void sendPicture(); break;
    case 'invite': void invite(); break;
    case 'copycode': void copy((document.getElementById('code') as HTMLTextAreaElement).value, 'Backup copied.'); break;
    case 'importcode': { const t = (document.getElementById('incode') as HTMLTextAreaElement).value; try { const next = importCode(t); app.replace(next); app.say(`Welcome back to ${next.name}.`, 'good'); } catch (e) { app.say((e as Error).message, 'bad'); } break; }
    case 'asknew': app.sheet = null; app.cards.push({ k: 'newgame' }); paint(); break;
    case 'backupfirst': app.cards.shift(); app.open({ k: 'backup' }); break;
    case 'restart': app.restart(); break;
  }
  void el;
}
function fix(what: string, t: UnitType) {
  const s = app.s, sh = app.sheet, u = sh?.k === 'unit' ? s.units.find((q) => q.id === sh.id) : undefined;
  if (what === 'access') { const h = s.shafts.find((q) => u && G.reaches(q, u)); if (u?.f === 0) app.say('Nothing to fix. It is on the ground floor.'); else if (h) app.openLift(h); else if (s.shafts.length) app.openLift(s.shafts[s.shafts.length - 1]); else app.openBuild('lift', 'lift'); }
  else if (what === 'quiet') { app.close(); app.mode = 'quiet'; paint(); }
  else if (what === 'care') app.open({ k: 'staff' });
  else if (what === 'want') { const f = u?.f ?? 0, i = UNITS[t]; app.openBuild(i.family as Tab, t); const q = app.placing; const best = q?.spots.filter((p) => { const r = i.range ?? 5; return G.apart({ t: t as UnitType, f: p.f }, u ?? { t: t as UnitType, f }) <= r; })[0]; if (best) { app.place(best); paint(); } }
  else if (what === 'roof') app.openBuild('amenity', 'roof');
  else if (what === 'people') app.say('More homes and offices mean more customers. So do more stars.');
  else app.say('Everything it wants is here already.');
}
function setHandle(k: 'lo' | 'hi', v: number) {
  const sh = app.sheet; if (sh?.k !== 'lift') return;
  if (k === 'lo') sh.lo = G.clamp(v, 1, sh.hi); else sh.hi = G.clamp(v, sh.lo, app.s.floors - 1); sh.sure = false; paint();
}
let asked = false;
/** Offer to install once, at a good moment: after the first new star. */
function offerInstall() { if (!asked && !installed() && !prefs.installSeen && app.s.star >= 2 && !app.cards.length) { asked = true; prefs.installSeen = true; savePrefs(); app.cards.push({ k: 'install' }); paint(); } }

export function mount(el: HTMLElement) {
  root = el;
  for (const [k, tag, cls] of [['signs', 'div', 'signs'], ['strip', 'div', 'strip'], ['top', 'div', 'top'], ['bubble', 'div', 'bubble'], ['bottom', 'nav', 'bottom'], ['views', 'div', 'views'], ['sheet', 'section', 'sheet'], ['card', 'div', 'cardwrap'], ['list', 'div', 'sr']] as const) { const d = document.createElement(tag); d.className = cls; root.append(d); parts[k] = d; }
  parts.sheet.setAttribute('role', 'dialog');
  parts.strip.innerHTML = '<div aria-hidden="true"><b></b><span><i></i></span><b>1</b></div><em></em>';
  root.addEventListener('click', (e) => { sound.wake(); const b = (e.target as Element).closest<HTMLElement>('[data-do]'); if (b && !(b as HTMLButtonElement).disabled) run(b.dataset.do!, b); });
  for (const t of ['pointerdown', 'touchstart']) root.addEventListener(t, () => { touching = true; }, { capture: true, passive: true });
  // The click comes just after the finger lifts, so let it land first. A scroll cancels the pointer but not the touch.
  const lift = () => { setTimeout(() => { touching = false; }, 0); };
  addEventListener('pointerup', lift, true); addEventListener('pointercancel', (e) => { if (e.pointerType !== 'touch') lift(); }, true);
  for (const t of ['touchend', 'touchcancel']) addEventListener(t, (e) => { if (!(e as TouchEvent).touches.length) lift(); }, { capture: true, passive: true });
  root.addEventListener('scroll', (e) => { scrolled = performance.now(); const k = (e.target as HTMLElement).dataset?.keep; if (k?.startsWith('cards') && rowTab === k.slice(5)) rowAt[rowTab] = (e.target as HTMLElement).scrollLeft; }, { capture: true, passive: true });
  root.addEventListener('focusin', (e) => { const t = e.target as HTMLElement; if (t.matches('input')) setTimeout(() => t.scrollIntoView({ block: 'center' }), 300); });
  root.addEventListener('change', (e) => { if ((e.target as HTMLElement).id === 'towername') keepName(); });
  // Swipe a sheet down to close it.
  let y0 = 0, dy = 0, on = false;
  parts.sheet.addEventListener('pointerdown', (e) => { on = !!(e.target as Element).closest('.grab,header,.tabrow') && !(e.target as Element).closest('button'); y0 = e.clientY; dy = 0; });
  parts.sheet.addEventListener('pointermove', (e) => { if (on) { dy = Math.max(0, e.clientY - y0); parts.sheet.style.transform = `translateY(${dy}px)`; } });
  const drop = () => { if (on) { on = false; parts.sheet.style.transform = ''; if (dy > 70) { keepName(); app.close(); } } };
  parts.sheet.addEventListener('pointerup', drop); parts.sheet.addEventListener('pointercancel', drop); parts.sheet.addEventListener('pointerleave', drop);
  // Drag the handles on the elevator map.
  let handle: 'lo' | 'hi' | null = null;
  parts.sheet.addEventListener('pointerdown', (e) => { const g = (e.target as Element).closest<HTMLElement>('[data-handle]'); if (g) { handle = g.dataset.handle as 'lo' | 'hi'; e.preventDefault(); } });
  addEventListener('pointermove', (e) => { if (!handle) return; const m = parts.sheet.querySelector('.map'); if (!m) return; const r = m.getBoundingClientRect(); setHandle(handle, Math.floor(((r.bottom - e.clientY) / r.height) * MAP.h / (MAP.h / app.s.floors))); });
  addEventListener('pointerup', () => { handle = null; }); addEventListener('pointercancel', () => { handle = null; });
  // Drag the floor strip to jump.
  let sliding = false; const label = parts.strip.lastElementChild as HTMLElement;
  const slide = (e: PointerEvent) => { const r = parts.strip.querySelector('span')!.getBoundingClientRect(), f = G.clamp(Math.floor((1 - (e.clientY - r.top) / r.height) * app.s.floors), 0, app.s.floors - 1), cam = app.view.cam; label.textContent = String(f + 1); label.style.top = `${e.clientY - parts.strip.getBoundingClientRect().top}px`; cam.go({ y: cam.clampY(cam.floorY(f, cam.z, 0.5)) }, true); app.redraw(); };
  parts.strip.addEventListener('pointerdown', (e) => { sliding = true; parts.strip.setPointerCapture(e.pointerId); parts.strip.classList.add('hold'); slide(e); });
  parts.strip.addEventListener('pointermove', (e) => { if (sliding) slide(e); });
  for (const t of ['pointerup', 'pointercancel'] as const) parts.strip.addEventListener(t, () => { sliding = false; parts.strip.classList.remove('hold'); });
  onInstallChange(paint); app.paint = paint; app.frameUI = frame;
}


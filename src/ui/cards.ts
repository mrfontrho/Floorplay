import * as A from '../art';
import { app, type Card } from '../app';
import { GOALS } from '../game/data';
import * as G from '../game/engine';
import { canInstall, insideApp, isApple } from '../install';
import { advise, goalBlock } from './sheets';
import { art, btn, esc, plural, star, usd } from './kit';

const scene = (kind: 'desk' | 'street' | 'party') => `<div class="scene ${kind}">${art('nb', () => A.neighbors(1), 250, 142, 'back')}${art('door', () => A.door(2), 150, 166, 'mid')}${art('v' + kind, () => (kind === 'desk' ? A.walker('mgr') : A.walker('visitor', 3)), 78, 82, 'who')}</div>`;
export interface EventText { title: string; text: string; yes: string; no: string; look: number }
export function eventText(s: G.State): EventText | null {
  const e = s.event; if (!e) return null;
  const look = G.visitorLook(s), u = s.units.find((q) => q.id === e.unit), name = u ? esc(u.name) : 'A tenant';
  switch (e.kind) {
    case 'fair': return { title: 'Street fair', text: `The block is planning a fair. Chip in ${usd(e.cost!)} and your shops get 50% more customers for 3 days.`, yes: `Chip in ${usd(e.cost!)}`, no: 'Not this time', look };
    case 'party': return { title: 'A loud party', text: `${name} on floor ${(u?.f ?? 0) + 1} played music until 2 in the morning.`, yes: `Give a warning. ${name} is 10 less happy for 2 days`, no: `Let it go. ${plural(e.near?.length ?? 0, 'neighbor')} 10 less happy for 2 days`, look };
    case 'cold': return { title: 'Cold snap', text: 'It is freezing outside. Turn up the heating for 3 days?', yes: 'Heat the building. Running costs go up 25%', no: 'Hand out blankets. Homes are 5 less happy', look };
    case 'lift': return { title: 'Elevator check', text: `An inspector noticed a worn cable. A service costs ${usd(e.cost!)}.`, yes: `Service it for ${usd(e.cost!)}`, no: 'Take the chance. It may stop for a day', look };
    case 'critic': return { title: 'A writer is coming', text: `A magazine will visit ${name} on floor ${(u?.f ?? 0) + 1} in 3 days. If the place is at 75 happy or more, you get ${usd(e.prize!)}. It is at ${Math.round(u?.H ?? 0)} now.`, yes: 'Show me the place', no: 'Fine, let them come', look };
    case 'favor': return { title: 'A good neighbor', text: `${name} wants to sell baked goods in your lobby. Lend ${usd(e.cost!)} and get ${usd(e.prize!)} back in 2 days.`, yes: `Lend ${usd(e.cost!)}`, no: 'No, thank you', look };
  }
}
function installCard(): string {
  const how = canInstall() ? `<p>Floorplay gets its own icon and plays without internet.</p>${btn('Install', 'doinstall')}`
    : insideApp() ? '<p>This page is open inside another app, which cannot install games. Open the menu and choose <b>Open in browser</b>, then try again.</p>'
    : isApple() ? `<p>Floorplay gets its own icon and plays without internet.</p><ol class="how"><li><span class="key"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 15V3M8 6.500L12 2.500l4 4M7 10H5v11h14V10h-2" fill="none" stroke="#2F77A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Tap <b>Share</b> in your browser. It may be under <b>•••</b></span></li><li><span class="key">＋</span><span>Choose <b>Add to Home Screen</b></span></li><li><span class="key">✓</span><span>Tap <b>Add</b></span></li></ol>`
    : '<p>Open your browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>.</p>';
  return `<div class="appicon"><img src="icon-192.png" alt="" width="96" height="96"></div><h2>Put Floorplay on your phone</h2>${how}${btn('Not now', 'nextcard', 'plain')}`;
}
export function cardHTML(c: Card): string {
  const s = app.s;
  switch (c.k) {
    case 'welcome': return `<div class="scene street">${art('nb', () => A.neighbors(1), 250, 142, 'back')}${art('wel', () => A.room('studio', { look: 1 }), 150, 166, 'mid')}${art('welv', () => A.walker('desk'), 78, 82, 'who')}</div><h2>You own a building</h2><p>It has one floor, one tenant and ${usd(s.cash)} in the bank. Turn it into the tallest tower in town.</p><label class="field"><b>Name your tower</b><input id="towername" maxlength="24" value="${esc(s.name)}" autocomplete="off"></label>${btn('Open the doors', 'begin')}`;
    case 'away': { const h = Math.floor(c.minutes / 60), m = Math.round(c.minutes % 60); return `${scene('desk')}<h2>While you were out</h2><p>${c.capped ? `More than ${plural(h, 'hour')}` : h ? plural(h, 'hour') + (m && h < 3 ? ` ${m} minutes` : '') : `${m} minutes`} away</p><p class="big">+${usd(c.amount)}</p><p><b>${plural(Math.max(1, Math.round(c.days)), 'day')} at ${c.rate === 0.5 ? 'half' : 'three quarters'} profit</b><br><small>Nobody moved out. Nothing broke.${c.capped ? ` Your tower earns for up to ${h} hours at a time.` : ''}</small></p>${GOALS[s.star + 1] ? `<div class="inset"><b>${star()} ${s.star === 5 ? 'Skyline Crown' : `${s.star + 1} stars`}</b>${goalBlock(s)}<p class="note"><b>Next step:</b> ${advise(s)}</p></div>` : ''}${btn(`Collect ${usd(c.amount)}`, 'collect')}`; }
    case 'rescue': return `${scene('desk')}<h2>The bank steps in</h2><p>You were in debt for 5 days. The bank lent you ${usd(c.amount)}, so you have $1,000 to work with. It takes 15% of your rent until the loan is paid back.</p><p><b>To get out of trouble:</b> check that rent covers your wages and running costs, and lower the rent of anything standing empty.</p>${btn('Show me the money', 'rescueok')}`;
    case 'star': { const g = GOALS[c.star], crown = c.star === 6; return `<div class="burst">${crown ? `<span class="crown">♛</span>` : Array.from({ length: c.star }, (_, i) => `<span style="animation-delay:${i * 0.12}s">${star(true, 52)}</span>`).join('')}</div><h2>${crown ? 'The Skyline Crown' : `${esc(s.name)} has ${c.star} stars`}</h2><p>${crown ? `Thirty floors, ${G.people(s)} people and the best address in town. It took you ${s.day} days.` : `Day ${s.day}. ${plural(G.people(s), 'person', 'people')} live and work here.`}</p>${c.bonus ? `<p class="big">+${usd(c.bonus)}</p>` : ''}${crown ? '' : `<div class="inset"><b>Now open</b><p>${g.unlocks[0].toUpperCase() + g.unlocks.slice(1)}</p></div>`}${crown ? `<p>Your roof has room for landmarks. Find them in Build, under Tower.</p>` : ''}${btn('Keep building', 'nextcard')}${btn('Share my tower', 'postcard', 'plain')}`; }
    case 'event': { const e = eventText(s); if (!e) return ''; const poor = !!s.event!.cost && s.cash < s.event!.cost; return `<div class="portrait">${art('por' + e.look, () => A.portrait(e.look), 96)}</div><h2>${e.title}</h2><p>${e.text}</p>${btn(e.yes, 'event:1', 'main text', poor)}${btn(e.no, 'event:0', 'plain')}${poor ? '<p><small>You do not have enough money for the first choice.</small></p>' : ''}`; }
    case 'critic': return `<div class="portrait">${art('por4', () => A.portrait(4), 96)}</div><h2>${c.ok ? 'A glowing review' : 'A lukewarm review'}</h2><p>${c.ok ? `The writer loved ${esc(c.name)}. You get ${usd(c.amount)}.` : `${esc(c.name)} was not happy enough to impress the writer. No harm done.`}</p>${btn('OK', 'nextcard')}`;
    case 'install': return installCard();
    case 'postcard': return `<h2>Your tower postcard</h2><div id="postcard" class="postcard"><p>Drawing your tower…</p></div>${btn('Share picture', 'sendcard')}${btn('Close', 'nextcard', 'plain')}`;
    case 'newgame': return `<h2>Start a new tower?</h2><p>${esc(s.name)} has ${plural(s.floors, 'floor')} and is on day ${s.day}. It will be gone for good unless you copy a backup first.</p>${btn('Copy a backup first', 'backupfirst')}${btn('Start over', 'restart', 'plain danger')}${btn('Cancel', 'nextcard', 'plain')}`;
    case 'problem': return `<h2>Your saved tower could not be opened</h2><p>The save on this phone is damaged. If you made a backup, you can bring it back in Settings. The damaged save has been kept, not deleted.</p>${btn('OK', 'nextcard')}`;
  }
}


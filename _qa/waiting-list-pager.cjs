const fs = require('fs');
const src = fs.readFileSync('investor.html', 'utf8');

/* pull the renderer out of the page, verbatim */
const a = src.indexOf('function askRuWlRender() {');
const b = src.indexOf('\nfunction fmtDay(iso) {');
if (a < 0 || b < 0 || b < a) { console.error('  ABORT: renderer not found'); process.exit(1); }
const fnSrc = src.slice(a, b);

/* the page's own helpers, as the renderer sees them */
const host = { innerHTML: '' };
const env = {
  $: (id) => (id === 'a-wl-list' ? host : null),
  esc: (x) => String(x),
  fmtDay: () => '1 Dec',
  Math,
  window: {},
};
env.window.__askRuWl = null;
const make = new Function('$', 'esc', 'fmtDay', 'window', fnSrc + '; return askRuWlRender;');
const render = make(env.$, env.esc, env.fmtDay, env.window);

const people = Array.from({ length: 54 }, (_, i) => ({ name: 'P' + (i + 1), email: 'e', language: 'english', joined: null }));
const ranks = () => [...host.innerHTML.matchAll(/<td class="wl-rank">(\d+)<\/td>/g)].map((m) => +m[1]);
const dis = (label) => new RegExp('<button[^>]*>' + label + '<').test(host.innerHTML) === false;
const disabledOn = (label) => new RegExp('<button[^>]*disabled>' + label + '<').test(host.innerHTML);

let fail = 0;
const ok = (c, msg) => { if (!c) { fail++; console.log('  🔴 ' + msg); } };

env.window.__askRuWl = { people, total: 54, page: 0, per: 25 };
render();
let r = ranks();
ok(r.length === 25, 'page 1 drew ' + r.length + ' rows, want 25');
ok(r[0] === 1 && r[24] === 25, 'page 1 numbered ' + r[0] + '..' + r[24] + ', want 1..25');
ok(disabledOn('Previous'), 'Previous is not disabled on page 1');
ok(!disabledOn('Next'), 'Next is disabled on page 1');
ok(/<details class="wl-drop"/.test(host.innerHTML), 'the table is not inside a dropdown');
ok(/Showing 1–25 of 54/.test(host.innerHTML), 'the pager note is wrong: ' + (host.innerHTML.match(/Showing[^<]*/) || [''])[0]);

env.window.__askRuWl.page = 1; render(); r = ranks();
ok(r[0] === 26 && r[24] === 50, '🔴 page 2 numbered ' + r[0] + '..' + r[24] + ', want 26..50 — numbering restarted');

env.window.__askRuWl.page = 2; render(); r = ranks();
ok(r.length === 4, 'page 3 drew ' + r.length + ' rows, want 4');
ok(r[0] === 51 && r[3] === 54, 'page 3 numbered ' + r[0] + '..' + r[3] + ', want 51..54');
ok(disabledOn('Next'), 'Next is not disabled on the last page');

/* page beyond the end clamps, it does not blank */
env.window.__askRuWl.page = 9; render();
ok(ranks().length === 4, 'paging past the end blanked the table instead of clamping');

/* a 200-capped list still discloses the cap */
env.window.__askRuWl = { people: people.slice(0, 50), total: 54, page: 0, per: 25 };
render();
ok(/most recent of 54/.test(host.innerHTML), 'the "most recent of total" disclosure is gone when the list is capped');
ok(ranks()[0] === 5, 'a capped list must start at its true position, got ' + ranks()[0]);

console.log('  ' + (fail ? fail + ' FAILED' : 'all 13 checks passed'));

/* 🔵 CONTROL: the bug the file warns about — per-page numbering */
const broken = fnSrc.replace('esc(String(firstPos + i))', 'esc(String(i - from + 1))');
const render2 = (new Function('$', 'esc', 'fmtDay', 'window', broken + '; return askRuWlRender;'))(env.$, env.esc, env.fmtDay, env.window);
env.window.__askRuWl = { people, total: 54, page: 1, per: 25 };
render2();
const br = ranks();
console.log('  🔵 control (per-page numbering planted): page 2 reads ' + br[0] + '..' + br[br.length - 1] + ' — ' + (br[0] === 1 ? 'CAUGHT by the page-2 check' : '🔴 control did not reproduce'));

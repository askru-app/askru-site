// The countdown to the hour at which the Yearly Report can be bought. The hour comes from the server. So does the clock, where the server tells its own; if not, the visitor's counts.
// It fills every .gnt on the page, in both languages, and asks the server again once the hour has come.
const ZONE = 'Asia/Kolkata', DAY_PART = [[4, 'raat'], [12, 'subah'], [16, 'dopahar'], [20, 'shaam'], [24, 'raat']], UNITS = [[864e5, 'day days', 'din'], [36e5, 'hour hours', 'ghanta ghante'], [6e4, 'minute minutes', 'minute'], [1e3, 'second seconds', 'second']];
const two = (en, hi) => `<span class="e" lang="en">${en}</span><span class="h" lang="hi-Latn">${hi}</span>`;
/** Of two words the first stands for one, the second for any other number. */
const word = (words, n) => words.split(' ').at(n === 1 ? 0 : -1);
/** How long we ask again, in milliseconds. At first not everybody at the same moment. */
const AGAIN = () => [Math.random() * 4e3, 5e3, 1e4, 2e4, 6e4];
const STYLE = `.gnt{display:grid;justify-items:center;gap:11px;padding:15px 10px 16px;border-radius:20px;text-align:center;box-shadow:inset 0 0 0 1.5px #d9a441;background:#d9a44114}.gnt[hidden]{display:none}
.gnt p{margin:0;font-size:18px;line-height:1.32;text-wrap:balance;color:inherit}.gnt p b{font-weight:600}.gnt>div{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,76px);justify-content:center;width:100%;gap:7px;font-variant-numeric:lining-nums tabular-nums}
.gnt i{display:grid;gap:3px;padding:8px 2px 7px;border-radius:13px;font-style:normal;background:#d9a44126}.gnt i b{font-weight:600;font-size:28px;line-height:1}.gnt small{display:block;font-size:min(14.5px,3.9vw);font-weight:400;line-height:1.2;color:inherit}`;

function hourOf(at) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(at).map(x => [x.type, x.value])), h = +p.hour, clock = `${h % 12 || 12}:${p.minute}`, NB = '\u00a0';
  const away = new Date(at).toLocaleString('en-GB') !== new Date(at).toLocaleString('en-GB', { timeZone: ZONE });
  return { en: `${p.day} ${p.month}, ${clock}${NB}${h < 12 ? 'AM' : 'PM'}${away ? ' (India time)' : ''}`, hi: `${p.day} ${p.month}, ${DAY_PART.find(([to]) => h < to)[1]}${NB}${clock}`, away };
}

let run = 0;
/** `at`: the hour. `ahead`: how far the server's clock is ahead of this one. `ask` asks the server, shows what it says, and answers whether the sale is open. */
export function ginti(at, ahead, ask) {
  const mine = ++run, w = hourOf(at); let timer; if (!document.getElementById('gnt')) document.head.append(Object.assign(document.createElement('style'), { id: 'gnt', textContent: STYLE }));
  const line = { wait: two(`You can get it from <b>${w.en}</b>.`, `Report <b>${w.hi}</b> se le sakte hain${w.away ? ' (Bharat ka samay)' : ''}.`), open: two('<b>Opening now.</b>', '<b>Bas, khul raha hai.</b>') };
  const show = (left, what) => {
    const parts = UNITS.map(([ms], n) => Math.floor((n ? left % UNITS[n - 1][0] : left) / ms)), from = parts[0] ? 0 : 1, shape = `${what} ${from}`;
    for (const box of document.querySelectorAll('.gnt')) {
      if (box.dataset.s !== shape || !box.firstChild) { box.dataset.s = shape; box.innerHTML = `<p>${line[what]}</p><div role="timer">${'<i><b></b><small></small></i>'.repeat(UNITS.length - from)}</div>`; box.hidden = false; }
      box.querySelectorAll('i').forEach((e, n) => {
        const many = parts[n + from], [, en, hi] = UNITS[n + from], [b, small] = e.children, s = String(many).padStart(n + from ? 2 : 1, '0'), one = String(many === 1);
        if (b.textContent !== s) b.textContent = s;
        if (e.dataset.one !== one) { e.dataset.one = one; small.innerHTML = two(word(en, many), word(hi, many)); }
      });
    }
  };
  const opened = async () => { show(0, 'open'); for (const ms of AGAIN()) { await new Promise(ok => setTimeout(ok, ms)); if (mine !== run || await ask()) return; } };
  const tick = () => {
    clearTimeout(timer); if (mine !== run) return document.removeEventListener('visibilitychange', tick);
    const left = at - Date.now() - ahead; if (left <= 0) { document.removeEventListener('visibilitychange', tick); return opened(); }
    show(Math.ceil(left / 1e3) * 1e3, 'wait'); if (!document.hidden) timer = setTimeout(tick, left % 1e3 + 15);
  };
  document.addEventListener('visibilitychange', tick); tick();
}

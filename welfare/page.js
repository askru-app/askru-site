(async () => {
  const hi = document.documentElement.lang === 'hi-Latn', { url, anonKey } = window.ASKRU || {}, at = url + '/functions/v1/askru-welfare', z = document.getElementById('rep'), AT_A_TIME = 3;
  const r = await fetch(at, { headers: { apikey: anonKey, Authorization: 'Bearer ' + anonKey } }).then(x => x.json()).catch(() => null), months = r?.ok && r.months || [], all = r?.ok && r.total; if (!all && !months.length) return;
  const el = (tag, words, cls) => { const e = document.createElement(tag); if (words) e.textContent = words; if (cls) e.className = cls; return e; };
  const rs = p => '₹' + (p / 100).toLocaleString('en-IN', { minimumFractionDigits: p % 100 ? 2 : 0 });
  const day = (d, o) => d.toLocaleDateString('en-GB', { ...o, month: 'long', year: 'numeric', timeZone: 'UTC' }), month = (m, later) => { const [y, n] = m.split('-').map(Number); return day(new Date(Date.UTC(y, n - 1 + later, 1))); };
  const two = s => { const d = el('dl', '', 'two'); for (const [k, v] of [[hi ? 'Jama hua' : 'Collected', s.aside], [hi ? 'Diya gaya' : 'Given', s.given]]) { const x = el('div'); x.append(el('dt', k), el('dd', rs(v))); d.append(x); } return d; };
  const gift = (a, g) => {
    a.append(el('h4', g.title), el('p', day(new Date(g.on + 'T12:00:00Z'), { day: 'numeric' }), 'sm'));
    for (const p of g.photos) { const i = el('img'); i.src = at + '?photo=' + encodeURIComponent(p.id); i.alt = p.alt; i.loading = 'lazy'; a.append(i); }
    if (g.words) a.append(el('p', g.words));
    a.append(el('p', (hi ? 'Kisko diya: ' : 'Given to: ') + g.to + (g.paise ? ', ' + rs(g.paise) : '')));
  };
  z.append(el('h2', hi ? 'Teatalz, hum sab milkar' : 'Teatalz, all of us together'));
  if (all) { const a = el('article', '', 'rp'); a.append(el('h3', hi ? 'Ab tak' : 'So far'), two(all)); z.append(a); }
  const more = el('button', hi ? 'Aur dekhiye' : 'See more', 'bt'); more.type = 'button'; let n = 0;
  /* What January brought stands under February. */
  const next = () => {
    for (const m of months.slice(n, n += AT_A_TIME)) { const a = el('article', '', 'rp'); a.append(el('h3', month(m.month, 1)), el('p', hi ? month(m.month, 0) + ' ka hisaab' : 'Of ' + month(m.month, 0), 'sm'), two(m)); for (const g of m.gifts) gift(a, g); z.append(a); }
    if (n < months.length) z.append(more); else more.remove();
  };
  more.onclick = next; next(); z.hidden = false;
})();

(async () => {
  const hi = document.documentElement.lang === 'hi-Latn', { url, anonKey } = window.ASKRU || {}, at = url + '/functions/v1/askru-welfare', z = document.getElementById('rep');
  const r = await fetch(at, { headers: { apikey: anonKey, Authorization: 'Bearer ' + anonKey } }).then(x => x.json()).catch(() => null); if (!r?.ok || !r.gifts?.length) return;
  const el = (tag, words, cls) => { const e = document.createElement(tag); if (words) e.textContent = words; if (cls) e.className = cls; return e; };
  const pc = bp => bp / 100 + '%', rs = p => '₹' + (p / 100).toLocaleString('en-IN', { minimumFractionDigits: p % 100 ? 2 : 0 });
  for (const g of r.gifts) {
    const a = el('article', '', 'rp'); a.append(el('h2', g.title), el('p', new Date(g.on + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), 'sm'));
    for (const p of g.photos) { const i = el('img'); i.src = at + '?photo=' + encodeURIComponent(p.id); i.alt = p.alt; i.loading = 'lazy'; a.append(i); }
    if (g.words) a.append(el('p', g.words));
    a.append(el('p', (hi ? 'Kisko diya: ' : 'Given to: ') + g.to + (g.paise ? ', ' + rs(g.paise) : '')));
    if (r.donationBp) a.append(el('p', hi ? `Har donation ka ${pc(r.donationBp)} welfare mein jaata hai. Baaki ${pc(1e4 - r.donationBp)} GST aur chalane ke kharch mein.` : `Of every donation, ${pc(r.donationBp)} goes to welfare. The other ${pc(1e4 - r.donationBp)} covers GST and running costs.`, 'sm'));
    z.append(a);
  }
  z.hidden = false;
})();

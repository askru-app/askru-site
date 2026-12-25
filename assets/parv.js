/* A big festival dresses the website from two days before it until one day after, by itself, and then goes. Which days, how long, which dress and which words: assets/parv/list.json.
   What falls, falls over every page that loads this file; the chain, what stands and who walks belong to the home page. askru.in/?parv=christmas shows a dress on any day.
   Without the list, or outside those days, every page is left exactly as it is. */
(async () => {
  const at = new URL('parv/', document.currentScript.src), hero = document.querySelector('.hero'), pn = hero?.querySelector('.pn');
  const list = await fetch(new URL('list.json', at)).then((r) => r.json()).catch(() => null); if (!list) return;
  const day = (s) => Date.parse(s + 'T00:00:00Z') / 864e5, today = day(new Intl.DateTimeFormat('en-CA', { timeZone: list.zone }).format(new Date()));
  const near = list.days.filter((d) => today >= day(d.on) - list.before && today <= day(d.on) + list.after).sort((a, b) => Math.abs(day(a.on) - today) - Math.abs(day(b.on) - today))[0];
  const name = Object.keys(list.dress).find((k) => k === new URLSearchParams(location.search).get('parv')) ?? near?.dress, it = list.dress[name]; if (!it) return;
  const put = (cls, inner = '', tag = 'div') => { const e = Object.assign(document.createElement(tag), { className: cls, innerHTML: inner }); if (tag === 'div') e.setAttribute('aria-hidden', 'true'); return e; };
  const pictures = { fall: it.falls, chain: name, 'chain-lit': name + '-lights', stands: it.stands, 'stands-lit': it.stands && it.stands + '-lights', walks: it.walks };
  const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('parv.css', at).href });
  css.onload = () => {
    for (const [slot, file] of Object.entries(pictures)) if (file) document.documentElement.style.setProperty('--pv-' + slot, `url("${new URL(file + '.svg', at)}")`);
    if (it.falls) {
      /* Far ones are small, soft and slow, near ones large and quick. Each has its own slant; they start as far to the left as the slant carries them, so that the whole window is filled evenly. */
      const fall = put('pv-fall', '<i></i>'.repeat(matchMedia('(min-width:760px)').matches ? 78 : 42)), part = (n, by) => n * by % 1;
      [...fall.children].forEach((e, n) => { const d = n % 3, t = [19, 14, 10][d] + 4 * part(n, .73); e.className = ['far', 'mid', 'near'][d]; e.style.cssText = `--k:${part(n, .7549).toFixed(3)};--dx:${(34 + 22 * part(n, .29)).toFixed(1)}vh;--z:${([4, 7, 13][d] + [2, 3, 6][d] * part(n, .37)).toFixed(1)}px;animation-duration:${t.toFixed(1)}s;animation-delay:-${(t * part(n, .5698)).toFixed(1)}s`; });
      document.body.append(fall);
    }
    if (!pn) return;
    const [en, hi] = it.words, walks = it.walks && put('pv-walks', '<b></b>');
    hero.querySelector('.g').before(...[it.stands && put('pv-stands'), walks].filter(Boolean));
    pn.prepend(put('pv-chain'), put('pv-words', `<span class="e" lang="en">${en}</span><span class="h" lang="hi-Latn">${hi}</span>`, 'p'));
    /* A third of his own height each second, on every width: then his feet do not slide. */
    if (walks) walks.style.animationDuration = (hero.clientWidth + walks.clientWidth) / (walks.clientHeight * .35) + 's';
  };
  document.head.append(css);
})();

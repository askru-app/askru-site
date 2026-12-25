/* A big festival dresses the home page from two days before it until one day after, by itself, and then goes. Which days, how long, which dress and which words: assets/parv/list.json.
   askru.in/?parv=christmas shows a dress on any day. Without the list, or outside those days, the page is left exactly as it is. */
(async () => {
  const at = new URL('parv/', document.currentScript.src), hero = document.querySelector('.hero'), pn = hero?.querySelector('.pn');
  const list = await fetch(new URL('list.json', at)).then((r) => r.json()).catch(() => null); if (!list || !pn) return;
  const day = (s) => Date.parse(s + 'T00:00:00Z') / 864e5, today = day(new Intl.DateTimeFormat('en-CA', { timeZone: list.zone }).format(new Date()));
  const near = list.days.filter((d) => today >= day(d.on) - list.before && today <= day(d.on) + list.after).sort((a, b) => Math.abs(day(a.on) - today) - Math.abs(day(b.on) - today))[0];
  const name = Object.keys(list.dress).find((k) => k === new URLSearchParams(location.search).get('parv')) ?? near?.dress, it = list.dress[name]; if (!it) return;
  const put = (tag, cls, inner = '') => Object.assign(document.createElement(tag), { className: cls, innerHTML: inner });
  const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('parv.css', at).href });
  css.onload = () => {
    hero.style.setProperty('--pv', `url(${new URL(name + '.svg', at)})`); hero.style.setProperty('--pl', `url(${new URL(name + '-lights.svg', at)})`);
    const fall = put('div', 'pv-f ' + it.falls, '<i></i>'.repeat(14)), chain = put('div', 'pv'), [en, hi] = it.words;
    [...fall.children].forEach((i, n) => { const t = 9 + n * 5 % 8; i.style.cssText = `left:${(n * 37 + 6) % 100}%;scale:${.5 + (n * 7 % 10) / 14};animation-duration:${t}s;animation-delay:-${(t * (n * .382 % 1)).toFixed(1)}s`; });
    fall.setAttribute('aria-hidden', 'true'); chain.setAttribute('aria-hidden', 'true'); hero.querySelector('.g').before(fall); pn.prepend(chain, put('p', 'pv-g', `<span class="e" lang="en">${en}</span><span class="h" lang="hi-Latn">${hi}</span>`));
  };
  document.head.append(css);
})();

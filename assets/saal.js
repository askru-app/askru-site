
(() => {
  const W = {"saal":2027,"pata":"yearly-2027/","pic":[["/yearly-2027/a/p-rohan-kundli.webp","/yearly-2027/a/p-rohan-cover.webp"],["/yearly-2027/a/p-naina-kundli.webp","/yearly-2027/a/p-naina-cover.webp"]],"ruko":25,"page":8,"s":["Yearly Report 2027","Yearly Report 2027"],"h":["Your 2027, month by month","Aapka 2027, mahine dar mahine"],"p":["Ru reads your cards and your birth chart, and writes your whole year. A PDF on your email within {ygh} hours.","Ru aapke card aur kundli padhkar poora saal likhti hai. PDF {ygh} ghante ke andar aapke email par."],"go":["Get your yearly report","Apni yearly report lijiye"],"kupon":["with the launch coupon","launch coupon se"],"na":["Not now","Abhi nahi"],"band":["Close","Band karein"]}, d = document, H = d.documentElement, K = 'askru.saal.' + W.saal, hi = () => +(H.dataset.l === 'hi' || H.lang.startsWith('hi')), t = k => W[k][hi()];
  const yaad = v => { try { return v ? localStorage.setItem(K, v) : localStorage.getItem(K); } catch { return 1; } };
  if (yaad() || /[?&](o|razorpay_\w+)=/.test(location.search)) return;
  const kitna = v => { try { return v === undefined ? +sessionStorage.getItem(K) || 0 : sessionStorage.setItem(K, v); } catch { return 0; } };
  let kul = kitna(), yahan = 0, taiyaar = null, host = null, aaya = 0, chhua = 0;
  const pata = () => window.ASKRU ? Promise.resolve() : new Promise((ok, no) => d.head.append(Object.assign(d.createElement('script'), { src: '/assets/config.js', onload: ok, onerror: no })));
  const poochho = () => pata().then(() => fetch(ASKRU.url + '/functions/v1/yearly-order', { headers: { apikey: ASKRU.anonKey, Authorization: 'Bearer ' + ASKRU.anonKey } })).then(r => r.json()).then(b => b.ok && b.open && b.offer ? b : null).catch(() => null);
  const likhRahe = () => /^(INPUT|TEXTAREA|SELECT)$/.test(d.activeElement?.tagName ?? ''), adhura = () => { try { return !!d.querySelector('#q')?.value.trim() || !!localStorage.getItem('askru_try_pending'); } catch { return false; } };
  const upar = r => [...d.querySelectorAll('#fm,#ant .btn,#saal')].some(e => { const x = e.getBoundingClientRect(); return x.width && x.bottom > r.top - 8 && x.top < r.bottom && x.right > r.left && x.left < r.right; });
  const ghadi = setInterval(async () => {
    if (d.hidden) return; yahan++; kitna(++kul); if (kul < W.ruko || yahan < W.page || 'khula' in H.dataset || likhRahe() || adhura()) return;
    if (!taiyaar) { taiyaar = 1; const b = await poochho(); if (!b) return clearInterval(ghadi); taiyaar = b; banao(b); return; }
    if (taiyaar === 1 || !host || yaad()) return;
    const h = host.offsetHeight, w = host.offsetWidth, x = host.offsetLeft, r = { top: innerHeight - h - 10, bottom: innerHeight, left: x, right: x + w }; if (h > innerHeight * .64 || upar(r)) return;
    clearInterval(ghadi); H.dataset.saalc = ''; host.setAttribute('on', ''); aaya = performance.now();
  }, 1e3);
  function banao(b) {
    host = d.createElement('div'); host.setAttribute('role', 'region'); const S = host.attachShadow({ mode: 'open' }), daam = '₹' + ((b.codePaise ?? b.offer.paise) / 100).toLocaleString('en-IN');
    const likho = () => { host.setAttribute('aria-label', t('s')); S.innerHTML = `<style>
:host{all:initial;position:fixed;z-index:30;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));max-width:440px;margin:0 auto;visibility:hidden;transition:visibility 0s .6s}:host([on]){visibility:visible;transition:none}
*{box-sizing:border-box;margin:0;font-variant-ligatures:none!important;font-variant-numeric:lining-nums!important}
.c{position:relative;overflow:hidden;display:grid;grid-template-columns:92px minmax(0,1fr);gap:0 16px;padding:14px 16px 6px;border-radius:24px;color:#fbeef4;font:400 16.5px/1.36 Saal,Georgia,serif;background:radial-gradient(1.5px 1.5px at 42% 9%,#fff9,#0000),radial-gradient(1.5px 1.5px at 83% 46%,#fff8,#0000),radial-gradient(2px 2px at 93% 70%,#fff6,#0000),radial-gradient(1.5px 1.5px at 37% 71%,#fff7,#0000),linear-gradient(168deg,#451540,#74244f 70%,#9c3557);box-shadow:inset 0 0 0 1.5px #d9a44199,0 22px 48px -14px #000c;transform:translateY(calc(100% + 60px));transition:transform .36s cubic-bezier(.2,.75,.3,1)}
:host([on]) .c{transform:none}
.f{position:relative;height:132px;margin-top:10px}.f img{position:absolute;left:50%;top:50%;width:64px;height:auto;aspect-ratio:420/747;border-radius:7px;background:#211a2e;box-shadow:0 0 0 1px #ffffff33,0 10px 20px -8px #000c;transform:translate(-68%,-50%) rotate(-8deg)}.f img+img{transform:translate(-32%,-46%) rotate(6deg)}
.s{grid-column:1/-1;padding-right:36px;font-size:16px;font-weight:600;color:#ffd98a}.h{grid-column:1/-1;margin-top:2px;font:600 24px/1.1 SaalH,Georgia,serif;text-wrap:balance}.b{align-self:center;margin-top:8px}.d{margin-top:6px;font-size:17.5px}.d b{font-size:20px;font-weight:600}
.g,.n,.x{-webkit-tap-highlight-color:transparent;cursor:pointer}.g{grid-column:1/-1;display:flex;align-items:center;justify-content:center;min-height:52px;margin-top:12px;padding:8px 18px;border-radius:17px;font-size:18.5px;font-weight:600;line-height:1.2;text-align:center;text-decoration:none;color:#3a1238;background:linear-gradient(135deg,#ffe3a1,#f3bd55)}
.n{grid-column:1/-1;justify-self:center;min-height:46px;padding:4px 26px;border:0;background:none;color:#fbeef4;font:inherit;font-size:17px;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.x{position:absolute;z-index:1;right:5px;top:5px;display:grid;place-items:center;width:46px;height:46px;border:0;border-radius:50%;background:none;color:#fbeef4}
:focus-visible{outline:3px solid #ffd98a;outline-offset:2px}
@media(max-height:560px){.f,.p{display:none}.b{grid-column:1/-1}.d{margin-top:0}}
@media(min-width:760px){:host{left:auto;right:26px;bottom:26px;width:440px}.c{grid-template-columns:112px minmax(0,1fr);padding:18px 20px 8px}.h{font-size:30px}.f{height:160px}.f img{width:78px}}
@media(prefers-reduced-motion:reduce){.c{transition:none}}
</style><div class="c"><button class="x" type="button" aria-label="${t('band')}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><p class="s">${t('s')}</p><p class="h">${t('h')}</p><div class="f" aria-hidden="true">${W.pic[hi()].map(u => `<img src="${u}" width="420" height="747" alt="">`).join('')}</div><div class="b"><p class="p">${t('p').replace('{ygh}', b.offer.hours)}</p><p class="d"><b>${daam}</b>${b.taxPaise ? ' + GST' : ''}${b.codePaise ? ' ' + t('kupon') : ''}</p></div><a class="g" href="/${W.pata}?l=${hi() ? 'hi' : 'en'}">${t('go')}</a><button class="n" type="button">${t('na')}</button></div>`; };
    likho(); d.head.append(Object.assign(d.createElement('style'), { textContent: [['Saal', 400, 's4'], ['Saal', 600, 's6'], ['SaalH', 600, 'c6']].map(([n, w, f]) => `@font-face{font-family:${n};font-weight:${w};font-display:swap;src:url(/f/${f}.woff2) format("woff2")}`).join('') + 'html[data-saalc] .mt{visibility:hidden}html[data-saalc] .stk{transform:translateY(150%);visibility:hidden}' })); d.body.append(host);
    const chhup = () => { if (!host.hasAttribute('on')) return; host.removeAttribute('on'); delete H.dataset.saalc; setTimeout(() => host.remove(), 700); }, band = () => { yaad('band'); chhup(); };
    addEventListener('pointerdown', () => { chhua = performance.now(); }, true);
    S.addEventListener('click', e => { const x = e.target.closest('.x,.n,.g'); if (!x) return; if (e.detail && chhua < aaya + 700) return e.preventDefault();  if (x.matches('.g')) yaad('dekha'); else band(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && host.hasAttribute('on') && !('khula' in H.dataset)) band(); });
    d.addEventListener('focusin', e => { if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) chhup(); });
    new MutationObserver(m => { if ('khula' in H.dataset) chhup(); else if (m.some(x => x.attributeName !== 'data-khula')) likho(); }).observe(H, { attributes: true, attributeFilter: ['data-khula', 'data-l', 'lang'] });
  }
})();

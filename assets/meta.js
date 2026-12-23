
(() => {
  const ID = '3933602676781012', W = {"p":["May we tell Meta (Facebook and Instagram) that you visited? It shows us which of our ads work. Your name, birth details, question, email and phone are never sent.","Kya hum Meta (Facebook, Instagram) ko bata dein ki aap yahan aaye? Isse pata chalta hai ki hamara kaunsa ad kaam ka hai. Aapka naam, janm ki jaankari, sawaal, email ya phone kabhi nahi jaata."],"haan":["Yes, that’s fine","Haan, theek hai"],"na":["No, thanks","Nahi"],"badlo":["Meta ads: change your choice","Meta ads: apni pasand badliye"],"naam":["Meta ads","Meta ads"]}, K = 'askru.meta', d = document, H = d.documentElement, t = k => W[k][+(H.dataset.l === 'hi' || H.lang.startsWith('hi'))];
  if (new URLSearchParams(location.search).has('o')) return;
const RUKO = 1000, { thahro, dikhne, lagaKab } = (() => {
  const PAAS = 48, LAMBI = 600, SAATH = 2000, HADD = 5000;
  let x = -1e4, y = -1e4, jx = x, jy = y, jt = 0, badla = 0, dikha = 0, naya = true, n = 0, aaya = 0, laga = 0, aakhri = -1e4, rok = 0;
  const waqt = e => { const ab = performance.now(), t = e.timeStamp; return t > 0 && t < ab && ab - t < HADD ? t : ab; }, ungliKa = e => e.detail && waqt(e) - aakhri < SAATH;
  const dikhne = f => requestAnimationFrame(() => requestAnimationFrame(f));
  const dekho = e => {
    const up = e.type === 'pointerup'; if (e.type === 'click') { if (!ungliKa(e)) return; } else aakhri = waqt(e);
    if (e.type === 'pointerdown') {
      const d = Math.min(dikha, badla + HADD), hadd = (naya ? d : jt) + RUKO; aaya = performance.now(); laga = aakhri;
      rok = naya && laga < d ? 2 : laga < hadd && Math.hypot(e.clientX - jx, e.clientY - jy) < PAAS ? 1 : 0;
      if (rok < 2) { if (rok) e.preventDefault(); return; }
    } else if (up && rok === 1 && aakhri - laga > LAMBI) rok = 0;
    if (rok || badla > aaya) { e.preventDefault(); e.stopImmediatePropagation(); if (up) e.target.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: e.pointerId })); }
    else if (up) { x = e.clientX; y = e.clientY; }
  };
  for (const t of ['pointerdown', 'pointerup', 'click']) addEventListener(t, dekho, true);
  return { dikhne, lagaKab: e => ungliKa(e) ? laga : waqt(e), thahro(nayaKadam = true) { const m = ++n; naya = nayaKadam; jx = x; jy = y; jt = laga; badla = performance.now(); dikha = Infinity; dikhne(() => { if (m === n) dikha = performance.now(); }); } };
})();
  const yaad = v => { try { return v ? localStorage.setItem(K, v) : localStorage.getItem(K); } catch { return null; } };
  function chalu() {
    if (window.fbq) return; const n = window.fbq = window._fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = []; n.disablePushState = true;
    const s = d.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; d.head.append(s); fbq('set', 'autoConfig', false, ID); fbq('init', ID); fbq('track', 'PageView');
  }
  if (yaad() === 'haan') chalu();
  d.head.append(Object.assign(d.createElement('style'), { textContent: `.mt{position:fixed;z-index:29;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));box-sizing:border-box;max-width:460px;padding:14px 16px 15px;border-radius:20px;background:#fffbf0;color:#3b2f47;font:400 15.5px/1.4 Spec,Spectral,Georgia,serif;text-align:left;box-shadow:0 0 0 1.4px #d9a441,0 20px 44px -14px #000b;transform:translateY(130%);visibility:hidden;transition:transform .28s,visibility .28s}.mt.on{transform:none;visibility:visible}.mt p{margin:0;padding:0;font-size:inherit;color:inherit;max-width:none}.mt div{display:flex;gap:10px;margin-top:11px}.mt button{flex:1;min-height:44px;padding:5px 14px 7px;border:0;border-radius:14px;font:600 16px/1.2 Spec,Spectral,Georgia,serif;color:#3b2f47;background:#f3e6cb;box-shadow:inset 0 0 0 1.4px #cba968;cursor:pointer}.mt button:focus-visible,.mtb:focus-visible{outline:3px solid #5b3fc0;outline-offset:3px}html[data-khula] .mt{visibility:hidden}html[data-mt] .stk{transform:translateY(150%);visibility:hidden}.mtb{display:block;margin:10px auto 0;min-height:44px;padding:0 12px;border:0;background:none;color:inherit;font:inherit;font-size:15px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}@media(min-width:760px){.mt{left:auto;right:20px;bottom:20px}}@media(prefers-reduced-motion:reduce){.mt{transition:none}}@media print{.mt,.mtb{display:none}}` }));
  const b = d.createElement('div'), link = d.createElement('button'); b.className = 'mt'; b.setAttribute('role', 'region'); link.className = 'mtb'; link.type = 'button'; let khuli = !yaad();
  const likho = () => { b.setAttribute('aria-label', t('naam')); b.innerHTML = `<p>${t('p')}</p><div><button type="button" data-m="haan">${t('haan')}</button><button type="button" data-m="nahi">${t('na')}</button></div>`; link.textContent = t('badlo'); };
  let aayi = 0; const on = v => { if (v && !b.classList.contains('on')) { aayi = Infinity; dikhne(() => { aayi = performance.now(); }); } b.classList.toggle('on', v); H.toggleAttribute('data-mt', v); };
  const dekho = () => { const h = b.offsetHeight, w = b.offsetWidth, y = innerHeight - h - 24, x = innerWidth >= 760 ? innerWidth - w - 30 : 0; on(khuli && ![...d.querySelectorAll('#fm,#ant .btn')].some(e => { const r = e.getBoundingClientRect(); return r.width && r.bottom > y && r.top < innerHeight && r.right > x; })); };
  let ruka = 0; const phir = () => { if (!ruka) ruka = requestAnimationFrame(() => { ruka = 0; dekho(); }); };
  likho(); d.body.append(b); (d.querySelector('footer .ft') || d.querySelector('footer') || d.body).append(link); new MutationObserver(() => { likho(); phir(); }).observe(H, { attributes: true, attributeFilter: ['lang', 'data-l'] });
  b.addEventListener('click', e => { const m = e.target.closest('[data-m]')?.dataset.m; if (!m || lagaKab(e) < aayi + RUKO) return;  const pehle = yaad(); yaad(m); khuli = false; dekho(); thahro(); if (m === 'haan') chalu(); else if (pehle === 'haan') location.reload(); });
  link.addEventListener('click', () => { khuli = true; dekho(); thahro(); if (b.classList.contains('on')) b.querySelector('button').focus(); else { scrollTo(0, H.scrollHeight); setTimeout(() => { on(true); b.querySelector('button').focus(); }, 60); } });
  addEventListener('scroll', phir, { passive: true }); addEventListener('resize', phir); setTimeout(dekho, 1200);
})();

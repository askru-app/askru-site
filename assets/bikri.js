// The sale of the Yearly Report as the pages tell it. When it opens, as long as the server names no hour of its own that is still to come; the price with the
// launch coupon, as long as the server does not tell it; and from when and where the coupon is found. The coupon's code stands nowhere on the site: only the server knows it.
window.BIKRI = (() => {
  const OPENS = '2026-12-31T11:59:00+05:30', COUPON = 39900, FOUND_FROM = '2026-12-31T18:00:00+05:30';
  const WHERE = [
    ['Instagram', 'https://www.instagram.com/reel/DhnSSW1BKtk/', '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>'],
    ['Facebook', 'https://www.facebook.com/profile.php?id=61595831228428', '<path d="M16.5 4H15a3.5 3.5 0 0 0-3.5 3.5V21M8 12.5h7.5"/>'],
  ];
  const two = (en, hi) => `<span class="e" lang="en">${en}</span><span class="h" lang="hi-Latn">${hi}</span>`, rupees = p => '₹' + (p / 100).toLocaleString('en-IN');
  const STYLE = `.kpn{display:grid;width:min(430px,100%);margin-top:16px;text-align:center;line-height:1.3;color:#3a1238;filter:drop-shadow(0 8px 13px #3a123833)}.kpn[hidden]{display:none}.yt .kpn{width:100%}.kpn p{margin:0;color:inherit}
.kpn>div{position:relative;padding:16px 14px 14px;background:linear-gradient(135deg,#fff3d2,#ffe09a);--m:radial-gradient(10px at 0 var(--at),#0000 95%,#000) left/51% 100% no-repeat,radial-gradient(10px at 100% var(--at),#0000 95%,#000) right/51% 100% no-repeat;-webkit-mask:var(--m);mask:var(--m)}
.kpn .kt{--at:100%;border-radius:20px 20px 0 0}.kpn .kt p{font-size:18px;font-weight:600;text-wrap:balance}.kpn .kt .rs{margin-top:3px;font-size:19px}.kpn .rs b{font:600 50px/1 var(--se);font-variant-numeric:lining-nums;color:#6b2c5e}.kpn .kt .bn{margin-top:5px;font-size:16px;font-weight:400}
.kpn .kw{--at:0%;padding-top:15px;border-radius:0 0 20px 20px}.kpn .kw::before{content:"";position:absolute;left:18px;right:18px;top:-1px;border-top:2px dashed #b9741c99}.kpn .kw p{font-size:16.5px;text-wrap:balance}.kpn .kw p b{font-weight:600}
.kpn .kl{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:9px}.kpn a{display:flex;align-items:center;justify-content:center;gap:7px;min-height:46px;padding:4px 6px;border-radius:15px;font-size:16.5px;font-weight:600;color:#fff;background:#6b2c5e;text-decoration:none}.kpn a:hover{background:#823a73}`;
  const DAY_PART = [[4, 'raat'], [12, 'subah'], [16, 'dopahar'], [20, 'shaam'], [24, 'raat']];
  return {
    WHERE,
    /** From when the coupon can be found, in both languages: "31 December, 6 PM" and "31 December, shaam 6 baje". Nothing once that hour has come. */
    from(now) {
      const at = Date.parse(FOUND_FROM); if (now >= at) return null;
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', hour: 'numeric', hourCycle: 'h23' }).formatToParts(at).map(x => [x.type, x.value])), h = +p.hour, day = `${p.day}\u00a0${p.month}`, clock = h % 12 || 12;
      return [`${day}, ${clock}\u00a0${h < 12 ? 'AM' : 'PM'}`, `${day}, ${DAY_PART.find(([to]) => h < to)[1]} ${clock}\u00a0baje`];
    },
    /** The hour at which the sale opens, in milliseconds. 0 when it is open, or when no hour is still to come. For a moment after the hour too, while it opens. */
    hour: (sale, now) => sale.open ? 0 : [sale.offer?.opens_at, OPENS].map(at => Date.parse(at)).find(at => at > now - 9e4) || 0,
    /** What the report costs with the launch coupon, in paise. 0 when no coupon is taken. */
    coupon: (sale, waits) => { const paise = waits || sale.open && sale.takesCode ? sale.codePaise ?? COUPON : 0; return paise < sale.offer?.paise ? paise : 0; },
    /** Fills the ticket: the price with the coupon, the price without it, and from when and where the coupon is found. */
    ticket(box, paise, full, gst, now) {
      if (!box) return; box.hidden = !paise; const from = this.from(now), said = paise && `${paise} ${full} ${!!gst} ${from}`; if (box.dataset.said === `${said}`) return; box.dataset.said = said; clearTimeout(box.later); if (!paise) return;
      if (from) { const found = Date.parse(FOUND_FROM); box.later = setTimeout(() => this.ticket(box, paise, full, gst, found), found - now); } // a page that stays open changes its line at that hour too
      if (!document.getElementById('kpn')) document.head.append(Object.assign(document.createElement('style'), { id: 'kpn', textContent: STYLE }));
      const tax = gst ? ' + GST' : '';
      box.innerHTML = `<div class="kt"><p>${two('Use the launch coupon and get your report for', 'Launch coupon lagaiye aur apni report paiye')}</p><p class="rs">${two('only', 'sirf')} <b>${rupees(paise)}</b>${two(tax, tax + ' mein')}</p><p class="bn">${two('Without the coupon:', 'Bina coupon ke:')} ${rupees(full)}${tax}</p></div>
<div class="kw"><p>${from ? two(`Coupon available from <b>${from[0]}</b>, on Ask Ru’s social pages`, `Coupon <b>${from[1]}</b> se Ask Ru ke social page par milega`) : two('Find the coupon on Ask Ru’s social pages', 'Coupon Ask Ru ke social page par milega')}</p><div class="kl">${WHERE.map(([name, at, icon]) => `<a href="${at}" target="_blank" rel="noopener"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>${name}</a>`).join('')}</div></div>`;
    },
  };
})();

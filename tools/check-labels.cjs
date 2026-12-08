/**
 * 🔴 ONE ACCESSIBLE NAME PER FIELD — run this before publishing the site.
 *
 *     node tools/check-labels.cjs .
 *
 * Exits 1 if any form element carries BOTH a `<label for>` and an `aria-label`,
 * or if a `<label for>` points at an id that does not exist.
 *
 * ── WHY THIS FILE EXISTS, 8 December 2026 ──────────────────────────────────
 *
 * An explicit `aria-label` WINS over a `<label for>`. A field carrying both
 * therefore says one thing to the eye and another to the ear, and the two are
 * free to drift apart unnoticed — so voice control on the words a person can
 * see may match nothing at all (WCAG 2.5.3, label-in-name).
 *
 * Four fields on the home page carried both. Fixing them one at a time is how
 * a sibling gets missed, which is why this is a sweep and not a checklist.
 *
 * ⚠️ `.sr-only` in this site is the clip pattern (`position:absolute;
 * clip:rect(0 0 0 0)`), NOT `display:none`, so a visually hidden `<label for>`
 * IS still announced and is a complete accessible name on its own. If that CSS
 * is ever changed to `display:none`, removing an aria-label stops being safe
 * and this comment is wrong — check the rule, not this sentence.
 *
 * 🔴 AN ELEMENT WITH NO `<label for>` IS NOT REPORTED, ON PURPOSE. An
 * aria-label is the right and only name for a control that has no visible
 * label — the music toggle and the tarot cards both use one correctly. What is
 * wrong is TWO names, not one in the wrong place.
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.argv[2] || '.';
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === 'tools' || e.name.startsWith('.')) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.html?$/i.test(e.name)) files.push(p);
  }
})(ROOT);

if (files.length === 0) {
  console.error('check-labels: no .html files found under ' + ROOT + ' — pass the site root.');
  process.exit(1);
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const failures = [];
let labels = 0;

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/<label([^>]*)for=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/label>/g)) {
    labels += 1;
    const id = m[2];
    const srOnly = /sr-only/.test(m[1] + m[3]);
    const visible = m[4].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    const el = new RegExp('<(input|select|textarea|button)[^>]*id=["\']' + esc(id) + '["\'][^>]*>').exec(src);
    if (!el) {
      failures.push(f + '  #' + id + '  — a <label for> pointing at no element: it names nothing');
      continue;
    }
    const aria = /aria-label=["']([^"']*)["']/.exec(el[0]);
    if (aria) {
      const inName = aria[1].toLowerCase().includes(visible.toLowerCase());
      failures.push(
        f + '  #' + id + '  — TWO names. visible ' + JSON.stringify(visible) +
        ' vs aria ' + JSON.stringify(aria[1]) +
        (inName
          ? ' (they agree today, so nothing is broken yet — but the aria-label wins and the label is dead markup)'
          : ' 🔴 THEY DISAGREE: the visible words are not inside the spoken name, so voice control cannot match them — WCAG 2.5.3') +
        (srOnly ? ' [label is sr-only]' : ''),
      );
    }
  }
}

console.log(files.length + ' html file(s), ' + labels + ' <label for>.');
if (failures.length === 0) {
  console.log('OK — every labelled field has exactly one accessible name.');
  process.exit(0);
}
for (const line of failures) console.error('  ' + line);
console.error('\n' + failures.length + ' field(s) with more than one name. Remove the aria-label: the visible label is the name.');
process.exit(1);

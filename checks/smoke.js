// smoke.js: the page's core promises, one PASS or FAIL line each.
const D = A.docs, by = (id) => document.getElementById(id);
const union = (l) => l.reduce((a, r) => ({ left: Math.min(a.left, r.left), right: Math.max(a.right, r.right), top: Math.min(a.top, r.top), bottom: Math.max(a.bottom, r.bottom) }));
await settle();
const rows = [...document.querySelectorAll('#list [data-part]')].map((b) => b.dataset.part);
ok(rows.length === D.PARTS.length, `the parts list has a row for each of ${D.PARTS.length} parts (${rows.length})`);
ok(D.PARTS.every((p) => A.piecesOf.get(p.id)?.length), 'every documented part is drawn');
ok(!A.toVerify && by('banner').hidden, 'no value waits to be verified');

// Every level frames whole, and every part can be picked with the pointer somewhere.
const c = document.querySelector('canvas').getBoundingClientRect(), seen = new Set();
const sweep = (step, until) => { for (let y = c.top + 4; y < c.bottom; y += step) for (let x = c.left + 4; x < c.right; x += step) { const h = A.pickAt(x, y); if (h) { seen.add(h.part); if (h.part === until) return; } } };
for (const l of A.levels) {
  A.setLevel(l.id); A.setMode('full'); await settle();
  const all = union([...new Set(A.onLevel())].map((id) => A.screenRectOf(id)));
  ok(inside(all, freeRect()), `${l.id}: home frames everything ${fmt(all)} in ${fmt(freeRect())}`);
  ok(document.getElementById('schematic').textContent.startsWith('Schematic'), `${l.id}: the view says it is schematic`);
  A.setMode('cut'); await settle(); sweep(8);
}
const hidden = D.PARTS.filter((p) => !seen.has(p.id)).map((p) => p.id);
for (const id of hidden) {
  const ph = A.phases.find((p) => A.partIn(id, p.id)); if (ph) A.setPhase(ph.id);
  A.inspect(id); await settle(); sweep(6, id); A.endInspect(); await settle();
}
const missed = D.PARTS.filter((p) => !seen.has(p.id)).map((p) => p.id);
ok(!missed.length, `every part can be picked (${missed.length ? `not ${missed.join(', ')}` : `${hidden.length} only when inspected`})`);

// Select writes the record and the address; a missing value says so and shows no number.
A.select(FX.awaiting); await settle();
const part = D.PARTS.find((p) => p.id === FX.awaiting);
ok(document.querySelector('#record h2')?.textContent.includes(part.name), 'select shows the part record');
ok(location.hash.includes(`select=${FX.awaiting}`), `select is in the address (${location.hash})`);
const wait = [...document.querySelectorAll('#record td.num')].find((td) => td.querySelector('.chip.awaiting'));
ok(wait && wait.textContent.trim() === 'Not found', `an unknown value reads "Not found" (${wait ? wait.textContent.trim() : 'none'})`);

// Inspect, take apart, keep a sheet, and come back from the link.
A.inspect(FX.inspect); await settle();
ok(A.iso.part === FX.inspect && !by('isobar').hidden, 'inspect opens the isolation bar');
ok(inside(A.screenRectOf(FX.inspect), freeRect()), `inspect frames the part ${fmt(A.screenRectOf(FX.inspect))}`);
A.setApart(true); await settle(); A.setStep(2); await settle();
const steps = D.ORDER[FX.inspect].steps.length, cap = by('stepCap');
ok(!cap.hidden && cap.textContent.startsWith(`Step 2 of ${steps}`), `the step caption reads "${cap.textContent.slice(0, 40)}"`);
ok(/Assumed/.test(cap.textContent), 'an assumed order says so');
A.keep(FX.order[0]); await settle();
const ln = by('leader'), end = [+ln.getAttribute('x2'), +ln.getAttribute('y2')], hit = A.pickAt(end[0], end[1]);
ok(ln.getAttribute('visibility') === 'visible' && hit?.sub === FX.order[0], `a kept sheet's line ends on its own piece (${hit ? hit.sub : 'nothing'})`);
const link = location.hash;
A.endInspect(); await settle(); A.applyLink(link); await settle();
ok(A.iso.part === FX.inspect && A.iso.apart && A.iso.step === 2 && A.iso.pins.includes(FX.order[0]) && location.hash === link, `the link restores the same state (${link})`);

// Themes.
ok(A.shipped.join(',') === 'lab,greyscale,blueprint,dark', `4 themes (${A.shipped.join(', ')})`);
const cube = by('bLook'), cam = JSON.stringify(A.goal);
cube.click();
for (let i = 0; i < 4; i++) {
  document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })); await settle();
  const t = document.activeElement.dataset.look;
  ok(t && document.documentElement.dataset.theme === t && location.hash.includes(`theme=${t}`) && JSON.stringify(A.goal) === cam && A.iso.step === 2, `arrow keys switch to ${t} and keep the camera and the part`);
}
document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
ok(by('looks').hidden && document.activeElement === cube, 'Escape closes the theme menu and returns focus');
A.setTheme('lab'); await settle();
return out;

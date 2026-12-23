// study.js: levels, steps of the shot, story, company claims and the Lawson chart.
const D = A.docs, by = (id) => document.getElementById(id);
const key = (k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
const pixels = () => { const e = document.createElement('canvas'); e.width = 180; e.height = 112; const x = e.getContext('2d', { willReadFrequently: true }); x.drawImage(by('canvas'), 0, 0, 180, 112); return x.getImageData(0, 0, 180, 112).data; };
const differ = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) n++; return n; };
await settle();
A.setMode('cut'); await settle();

// Steps of the shot: the bar walks through all of them, across the levels, and each step has its own picture.
let last = null; const same = [];
for (const [i, p] of A.phases.entries()) {
  if (i) by('bPhaseNext').click(); else A.setPhase(p.id);
  await settle();
  if (A.state.phase.id !== p.id || A.state.phase.level !== p.level) ok(false, `step ${i + 1} should be ${p.id} on ${p.level}, got ${A.state.phase.id} on ${A.state.phase.level}`);
  if (!by('phasebar').textContent.includes(p.name) || !by('phasebar').textContent.includes(p.say.slice(0, 20))) ok(false, `the bar does not say "${p.name}"`);
  const now = pixels(); if (last && differ(last, now) < 40) same.push(p.id); last = now;
}
ok(!same.length, `every step of the shot changes the picture (${same.length ? same.join(', ') : A.phases.length})`);
ok(by('bPhaseNext').disabled && !by('bPhasePrev').disabled, 'the last step has no next');
key('PageUp'); await settle(); ok(A.state.phase.id === A.phases.at(-2).id, 'Page Up goes one step back');
const link = A.linkOf(); A.setPhase(A.phases[0].id); await settle(); A.applyLink(link); await settle();
ok(A.state.phase.id === A.phases.at(-2).id, `a link keeps the step of the shot (${link})`);
if (A.levels.length > 1) { const was = A.state.phase.level; key('s'); await settle(); ok(A.state.phase.level !== was, 'S changes the scale'); }

// Light: the glow switch and the exploded view hide it, and it is really in the picture in every theme.
const [glow, when] = FX.glow; A.setPhase(when); A.setMode('cut'); A.setPlasma(true); await settle();
const lit = () => A.piecesOf.get(glow).some((pc) => pc.children.some((m) => m.visible));
for (const t of ['greyscale', 'blueprint', 'dark', 'lab']) {
  A.setTheme(t); A.setPlasma(true); await settle(); const on = pixels(); A.setPlasma(false); await settle();
  const n = differ(on, pixels()); ok(n > 25, `${t}: the glow is visible (${n} sampled pixels)`);
}
A.setPlasma(true); A.setMode('explode'); await settle(); { const keeps = !!A.levels.find((l) => l.id === A.state.phase.level).signs; ok(!!lit() === keeps, `the exploded view ${keeps ? 'keeps the plasma at this scale' : 'leaves the glow out'}`); }
A.setMode('cut'); await settle(); ok(lit(), 'the glow returns in the cutaway');

// Story: every step opens, moves the model as it says, and cites its sources.
by('tsStory').click(); await settle();
const cards = [...document.querySelectorAll('#inspBody .chapter')];
ok(cards.length === D.STORY.length, `the story shows its ${D.STORY.length} steps (${cards.length})`);
for (const [i, s] of D.STORY.entries()) {
  if (!s.show) continue;
  A.applyShow(s.show); await settle();
  const good = (!s.show.phase || A.state.phase.id === s.show.phase) && (!s.show.part || A.state.select === s.show.part || A.iso.part === s.show.part) && (!s.show.mode || (s.show.mode === 'explode') === !!A.state.explode);
  if (!good) ok(false, `story step ${i + 1} does not show what it says`);
}
ok(true, 'story steps drive the model');
A.select(null); A.endInspect(); A.showPane('story'); await settle();
const claims = [...document.querySelectorAll('#inspBody .chip.claim')];
const marked = D.STORY.filter((s) => s.claim).length;
ok(marked ? claims.length >= marked : !A.claims.length || !claims.length, `company claims are marked in the story (${marked} steps, ${claims.length} chips)`);

// Lawson chart: one mark and one table row for each point, inside the plot, with labels that do not collide.
by('tsChart').click(); await settle();
const view = by('chartView'), svg = view.querySelector('svg[role=group]'), marks = [...svg.querySelectorAll('.pt')];
ok(marks.length === D.LAWSON.points.length, `the chart draws ${D.LAWSON.points.length} points (${marks.length})`);
ok(svg.querySelectorAll('.pt.own').length === D.LAWSON.points.filter((p) => p.own).length, 'this machine is marked');
const box = svg.getBoundingClientRect(); ok(marks.every((m) => inside(m.getBoundingClientRect(), box)), 'every point is inside the chart');
const names = [...svg.querySelectorAll('.pname, .cname')], hits = [];
for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) if (meets(names[i].getBoundingClientRect(), names[j].getBoundingClientRect())) hits.push(`${names[i].textContent} / ${names[j].textContent}`);
ok(!hits.length, `chart labels do not overlap (${hits.join('; ') || names.length})`);
const over = names.flatMap((n) => marks.filter((m) => meets(n.getBoundingClientRect(), m.querySelector('.mark').getBoundingClientRect())).map((m) => `${n.textContent} on ${m.getAttribute('aria-label').slice(0, 18)}`));
ok(!over.length, `no chart label covers a point (${over.join('; ') || 0})`);
ok(names.every((n) => inside(n.getBoundingClientRect(), box)), 'chart labels are not cut off');
ok(document.querySelectorAll('#inspBody .points tr').length - 1 === D.LAWSON.points.length, 'the table lists the same points');
marks[0].focus(); await frames(2);
ok(!view.querySelector('.ch-tip').hidden, 'keyboard focus shows the values of a point');
key('Escape'); await settle(); ok(view.hidden, 'Escape closes the chart');
A.setPhase(A.phases[0].id); A.setMode('full'); await settle();
return out;

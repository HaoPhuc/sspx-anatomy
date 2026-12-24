// regress.js: bugs found in review that must not come back. Needs common.js and fixture.js.
const press = (key) => document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
const framed = (what) => { const v = document.querySelector('canvas').getBoundingClientRect(), r = A.onLevel().map((id) => A.screenRectOf(id)).filter(Boolean);
  const box = { l: Math.min(...r.map((x) => x.left)), r: Math.max(...r.map((x) => x.right)) }, wide = (box.r - box.l) / v.width, mid = ((box.l + box.r) / 2 - v.left) / v.width;
  ok(A.goal.zoom > 0.25 && wide > 0.15 && wide < 1.3 && mid > 0.25 && mid < 0.75, `${what}: the model is framed (zoom ${A.goal.zoom.toFixed(2)}, ${Math.round(wide * 100)}% of the width)`); };
// Leaving inspection and moving the camera in the same moment used the old bar sizes: the model left the screen.
const other = A.phases.find((p) => p.level !== A.phases[0].level) || A.phases.at(-1);
for (const [what, go] of [['inspect, then Page Down', () => press('PageDown')], ['inspect, then another scale or step', () => A.setPhase(other.id)], ['inspect, then a story view', () => A.applyShow({ phase: A.phases[0].id, view: [35, 25] })]]) {
  A.setPhase(A.phases[0].id); A.inspect(A.docs.PARTS.find((p) => A.partIn(p.id, A.phases[0])).id); await settle();
  go(); await settle(); if (A.iso.part) A.endInspect(); await settle(); framed(what);
}
// The keyboard must not change the step behind the chart.
A.setPhase(A.phases[0].id); A.setChart(true); await settle(); press('PageDown'); await settle();
ok(A.state.chart && A.state.phase.id === A.phases[0].id, 'Page Down does nothing behind the chart');
A.setChart(false); await settle();
// The chart opened on the first click only when nothing was inspected.
A.inspect(A.docs.PARTS[0].id); await settle(); document.getElementById('tsChart').click(); await settle();
ok(A.state.chart && !document.getElementById('chartView').hidden && !A.iso.part, 'The chart opens from an inspected part');
A.setChart(false); await settle();
// Back leaves the chart and the story.
const backTo = async () => { const p = new Promise((r) => addEventListener('popstate', r, { once: true })); history.back(); await Promise.race([p, new Promise((r) => setTimeout(r, 1500))]); await settle(); };
for (const [name, open, isOpen] of [['chart', () => A.setChart(true), () => A.state.chart], ['story', () => A.showPane('story'), () => A.state.story]]) {
  const before = location.hash; open(); await settle(); await backTo();
  ok(!isOpen() && location.hash === before, `Back closes the ${name} and returns to the same view`);
}
// The shared tools: Install, the small chart, zooming to a sub-part and typed commands.
const id = (x) => document.getElementById(x), J = A.joints.JOINTS;
A.setChart(true); await settle(); A.openInstall(); await settle();
ok(A.install.open && !A.state.chart && !id('install').hidden, 'Install closes the large chart');
ok(/schematic/i.test(id('install').textContent.slice(0, 600)), 'Install says at the top that it is schematic');
const kit = A.kitOf(J.map((j) => j.id)), seen = new Map();
for (const j of J) for (const k of j.kit) { const key = k.from.join('|'), n = k.qty * j.places; seen.set(key, k.share ? (seen.get(key) || 0) + n : Math.max(seen.get(key) || 0, n)); }
ok(kit.length === seen.size && kit.every((L) => L.total > 0) && kit.reduce((n, L) => n + L.total, 0) === [...seen.values()].reduce((a, b) => a + b, 0), `the kit counts each drawn component once (${kit.length} lines)`);
ok(J.every((j) => j.kit.every((k) => A.piecesOf.get(k.from[0])?.some((pc) => pc.userData.label === k.from[1] && pc.children.some((m) => m.userData.sub === k.from[2])))), 'every kit line is a drawn component');
press('Escape'); await settle(); ok(!A.install.open, 'Escape closes Install');
const lost = [];
for (const j of J) { A.openInstall(); A.openJoint(j.id); [...document.querySelectorAll('#instDoc button')].find((b) => /3D view/.test(b.textContent)).click(); await settle(); if (A.install.open || A.iso.part !== j.pieces[0][0]) lost.push(j.id); }
ok(!lost.length, `Show in the 3D view works for all ${J.length} interfaces ${lost.join(', ')}`);
A.endInspect(); await settle();
A.inspect(FX.inspect); A.setApart(true); await settle(); const far = A.goal.zoom; A.showMe(FX.order[0]); await settle();
ok(A.goal.zoom > far && location.hash.includes('show='), 'Zoom to a sub-part moves closer and is in the link');
const near = location.hash; A.endInspect(); await settle(); A.applyLink(near); await settle(); ok(A.hud.zoom === FX.order[0], 'the link restores the zoom');
press('Escape'); await settle(); ok(A.iso.part && !A.hud.zoom, 'Escape first leaves the zoom');
A.endInspect(); await settle(); id('tChart').click(); await settle(); const small = location.hash;
A.showPane('machine'); await settle(); A.applyLink(small); await settle();
ok(document.querySelector('#inspBody svg.lawson') && !A.state.chart, 'the small chart is in the link');
A.showPane('machine');
const say = async (text) => { id('bVoice').click(); const i = document.querySelector('#dialog input'); i.value = text; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await settle(); };
const target = A.docs.PARTS[0]; await say('inspect ' + target.name); ok(A.iso.part === target.id, 'a typed command inspects a part');
await say('install'); ok(A.install.open, 'a typed command opens Install'); A.closeInstall();
await say('story'); ok(A.state.story && !A.install.open, 'a typed command opens the story'); A.endInspect(); A.showPane('machine'); await settle();
return out;

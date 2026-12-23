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
return out;

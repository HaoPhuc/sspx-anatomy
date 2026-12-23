// explode.js: at every scale the exploded view is framed whole, also at the widest spread.
await settle();
ok(A.state.explode, 'a link can open exploded');
const whole = () => [...new Set(A.onLevel())].filter((id) => A.piecesOf.get(id).some((pc) => pc.children.some((m) => m.visible))).map((p) => A.screenRectOf(p)).reduce((a, r) => ({ left: Math.min(a.left, r.left), right: Math.max(a.right, r.right), top: Math.min(a.top, r.top), bottom: Math.max(a.bottom, r.bottom) }));
for (const l of A.levels) for (const s of [1, 2.5]) { A.setLevel(l.id); A.setMode('explode'); A.setSpread(s); await settle(); ok(inside(whole(), freeRect()), `${l.id} at spread ${s} is framed ${fmt(whole())} in ${fmt(freeRect())}`); }
A.setSpread(1.6); A.setLevel(A.levels[0].id); await settle(); return out;

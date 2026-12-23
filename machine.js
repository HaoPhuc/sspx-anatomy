// machine.js: the schematic SSPX. The layout follows the section drawing in S8 (Fig. 1), which shows the machine as it
// was in about 2006 and 2007. Sizes that a source states are set in D with the source beside them. The others are read
// off that drawing (about 1 to 2 cm) or chosen for the picture; data.js says which.
// All sizes below are in cm. z = 0 is the middle of the flux conserver, z points up, and the gun is on top.
window.MachineGeometry = {
  D: {
    cm: 0.3,                           // 1 unit = 0.3 cm
    mid: 35,                           // this height sits at the middle of the picture
    rWall: 50, wall: 1.2,              // flux conserver radius (S10) and copper thickness (S3)
    floor: -25, slot: 2.5,             // height 50 cm (S10); slot about 5 cm high (S8)
    rIn: 34, bottom: 24,               // inner electrode; the gap of 16 cm follows from S3
    axis: 31, a: 17,                   // magnetic axis and minor radius (S10)
    throat: 15,                        // divertor opening (S8)
    cut: [-128, -8],                   // the sector the cutaway removes; the home view looks at its middle
  },

  build(THREE, paint) {
    const D = this.D, K = window.ModelKit(THREE, paint), { V, RAD, box, tube, block, merge, cone, revolve, matrixAt } = K;
    const k = 1 / D.cm, Z = (cm) => (cm - D.mid) * k, cut = D.cut, L = 'machine', { rWall: rw, wall: t, rIn: ri } = D;
    const O = (list) => list.map(([r, z]) => [r * k, Z(z)]), B = (r0, r1, z0, z1) => box(r0 * k, r1 * k, Z(z0), Z(z1));
    const at = (r, deg, z) => V(r * k * Math.cos(deg * RAD), r * k * Math.sin(deg * RAD), Z(z));
    const front = (a) => { const x = ((a + 180) % 360 + 360) % 360 - 180; return x > cut[0] && x < cut[1]; };
    // Exploded, the pieces stand in three columns: what sits inside the gun, the shell, and what stands outside it.
    const right = [Math.cos(22 * RAD), Math.sin(22 * RAD)];
    const piece = (id, label, side = 0, up = 0, o = {}) => K.piece(id, label, { level: L, apart: [side * right[0] * k, side * right[1] * k, up * k], ...o });
    const turned = (pc, o, tone, sub, x = {}) => K.turned(pc, o, tone, sub, { cut, seg: 120, ...x });
    const each = (pc, g, degs, tone, sub, o = {}) => { for (const f of [false, true]) { const m = degs.filter((a) => front(a) === f).map((a) => matrixAt(0, 0, 0, a)); if (m.length) K.addInst(pc, g, tone, sub, m, { ...o, mode: f ? 'front' : undefined }); } };
    const ring = (n, first = 0) => Array.from({ length: n }, (_, i) => first + i * 360 / n);
    const bend = (r, z, rad, a0, a1, n = 9) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * RAD; return [r + rad * Math.cos(a), z + rad * Math.sin(a)]; });
    // A shell that follows a line in (r, z), from `a` to `b` cm outside it. Both sides must have the same bends.
    const shell = (line, a, b) => O([...line(a), ...line(b).reverse()]);

    // ================= The shell round the plasma =================
    const upper = (d) => [[60, D.slot + d], [rw + 2 + 0, D.slot + d], ...(d < 1 ? [[rw + d, D.slot + 2]] : [[rw + d, D.slot + 2.4]]), [rw + d, 25]];
    const lower = (d) => [[60, -D.slot - d], [rw + 2, -D.slot - d], [rw + d, -D.slot - 2 - d * 0.3], ...bend(33, -8, 17 + d, 0, -90, 12), ...bend(21, -31, 6 - d, 90, 180, 7), [D.throat + d, -47]];
    const up = piece('conserver', 'Upper half', 0, 0), lo = piece('conserver', 'Lower half', 0, -34);
    turned(up, shell(upper, 0.35, t), 'copper', 'Copper shell'); turned(up, shell(upper, 0, 0.35), 'tungsten', 'Tungsten layer');
    turned(lo, shell(lower, 0.35, t), 'copper', 'Copper shell'); turned(lo, shell(lower, 0, 0.35), 'tungsten', 'Tungsten layer');

    const outer = piece('outer', 'Outer electrode', 0, 26);
    const gun = (d) => [[rw + d, 25], [rw + d, 72], [44 + d, 80], [44 + d, 113]];
    turned(outer, shell(gun, 0.35, t), 'copper', 'Copper wall'); turned(outer, shell(gun, 0, 0.35), 'tungsten', 'Tungsten layer');
    turned(outer, B(44, 56, 113, 118), 'steel2', 'Top flange', { ex: [0, 0, 90] });
    const gas = piece('gas', 'Gas inlets', 0, 26), slope = V(8, 0, 6).normalize();
    const nozzle = (s0, s1, r) => { const p = (s) => V((47.8 + slope.z * s) * k, 0, Z(76 + slope.x * s)); return tube([p(s0), p(s1)], r * k, { straight: true, steps: 1, sides: 20 }); };
    each(gas, merge([nozzle(0.8, 8, 1.6), nozzle(8, 9.6, 3.4)]), ring(4, 22), 'steel', 'Inlets');

    const slot = piece('slot', 'Slot posts', 0, -16);
    each(slot, block(3 * k, 3 * k, 2 * D.slot * k, [58 * k, 0, Z(0)]), ring(32, 10.75), 'gold', 'Posts'); // 32 squares on slide 6 of S10

    // ================= The gun =================
    const inner = piece('inner', 'Inner electrode', -150, -36);
    const skin = (d) => [[0, D.bottom + d], ...bend(24, 34, 10 - d, -90, 0, 12), [ri - d, 143]];
    turned(inner, shell(skin, 0, 1.6), 'steel', 'Electrode');
    turned(inner, O([[24.6, 34.6], [24.6, 143], [22.6, 143], [22.6, 34.6], [20.5, 34.6], [20.5, 30.8], [15, 30.8], [15, 26.6], [30, 26.6], [30, 34.6]]), 'steel2', 'Coil support', { ex: [0, 0, 420] });
    turned(inner, B(ri, 56, 121.2, 127), 'steel2', 'Top flange', { ex: [0, 0, 60] });
    const brk = piece('break', 'Insulating break', 0, 44);
    turned(brk, B(44, 56, 118, 121.2), 'insulator', 'Ring');
    const sol = piece('solenoid', 'Solenoid', -150, 42);
    turned(sol, B(25, 27, 64, 137), 'bronze', 'Winding');

    // ================= The other bias coils: one ring each =================
    const coil = (id, label, side, lift, r0, r1, z0, z1, sub = 'Windings') => { const pc = piece(id, label, side, lift); turned(pc, B(r0, r1, z0, z1), 'bronze', sub); return pc; };
    coil('guncoils', 'Large gun coil', -150, -62, 25, 29, 35, 39); coil('guncoils', 'Small gun coil', -150, -72, 17, 19, 31, 33);
    coil('sidecoils', 'Upper outside coil', 175, 62, 98, 105, 39, 45); coil('sidecoils', 'Lower outside coil', 175, 60, 98, 105, 19, 24);
    coil('lowcoils', 'Ring in the vessel', 175, 72, 76, 81, -26, -19);
    const flat = piece('lowcoils', 'Flat coil', 0, -62);
    for (const [a, b] of [[22.5, 26.5], [27.5, 31.5], [32.5, 36.5], [37.5, 41.5]]) turned(flat, B(a, b, -31, -27.4), 'bronze', 'Windings');
    const div = piece('lowcoils', 'Divertor coils', 0, -72);
    turned(div, B(19, 26, -41, -31.4), 'bronze', 'Windings'); turned(div, B(19, 26, -53, -42.6), 'bronze', 'Windings');

    // ================= Vessel and power =================
    const vessel = piece('vessel', 'Vacuum vessel', 175, -62), portAt = ring(16, 22);
    turned(vessel, B(84, 86, 8.1, 50), 'steel2', 'Wall'); turned(vessel, B(84, 86, -60, -8.1), 'steel2', 'Wall');
    for (const c of portAt) { // the wall between two ports, split where the cutaway opens it
      const a0 = c + 5.4, a1 = c + 17.1, marks = [a0, ...[cut[0] + 360, cut[1] + 360, cut[0], cut[1]].filter((x) => x > a0 && x < a1), a1];
      for (let i = 0; i + 1 < marks.length; i++) K.add(vessel, revolve(B(84, 86, -8.1, 8.1), marks[i], marks[i + 1], { seg: 120 }), 'steel2', 'Wall', { mode: front((marks[i] + marks[i + 1]) / 2) ? 'front' : undefined });
    }
    turned(vessel, B(51.6, 94, 50, 55), 'steel2', 'Top plate', { ex: [0, 0, 150] });
    const pipe = (r0, r1, h0, h1) => { const g = revolve(box(r0 * k, r1 * k, h0 * k, h1 * k), 0, 360, { seg: 40 }); g.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2)); g.translate(0, 0, Z(0)); return g; };
    each(vessel, merge([pipe(8, 11.5, 84.2, 87.2), pipe(8, 9.4, 87.2, 92), pipe(8, 11.6, 92, 94)]), portAt, 'steel', 'Ports');

    const yard = new THREE.Group(); yard.rotation.z = -22 * RAD; yard.position.set(196 * right[0] * k, 196 * right[1] * k, 0); K.root.add(yard); K.root.updateMatrixWorld(true);
    const bank = piece('bank', 'Capacitor banks', 0, 0, { parent: yard, apart: [115 * k, 104 * k, 0] }), low = -60;
    const cube = (x, y, z, sx, sy, sz) => block(sx * k, sy * k, sz * k, [x * k, y * k, Z(z)]);
    K.add(bank, merge([-44, -22].map((y) => cube(-22, y, low + 21, 24, 20, 42))), 'teal', 'Formation bank');
    K.add(bank, merge([4, 26, 48].map((y) => cube(-22, y, low + 21, 24, 20, 42))), 'blue', 'Sustainment bank');
    const mods = [], stand = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 10; j++) { const x = (12 + i * 11) * k, y = (-48 + j * 11) * k; mods.push(tube([[x, y, Z(low + 24)], [x, y, Z(low + 40)]], 3.6 * k, { straight: true, steps: 1, sides: 18 })); }
    stand.push(cube(23, 1.5, low + 22, 36, 112, 4)); for (const x of [8, 38]) for (const y of [-50, 53]) stand.push(cube(x, y, low + 10, 4, 4, 20));
    K.add(bank, merge(mods), 'gold', 'Modular bank'); K.add(bank, merge(stand), 'bolt', 'Table');
    const cable = (y, side, z, x = -22, h = 42) => { // from a box to a flange of the gun; the far end is given in the machine's own directions
      const gunSide = (r, h) => yard.worldToLocal(V((r * right[0] - side * right[1]) * k, (r * right[1] + side * right[0]) * k, Z(h)));
      return tube([V(x * k, y * k, Z(low + h)), V(x * k, y * k, Z(low + 88)), gunSide(118, z + 6), gunSide(82, z + 2), gunSide(54, z)], 1.6 * k, { steps: 48, sides: 12 });
    };
    K.add(bank, merge([cable(-44, -14, 124), cable(4, -4, 124), cable(-15, 6, 124, 12, 40)]), 'bolt', 'Cables', { ex: [0, 0, 120] });
    K.add(bank, merge([cable(-22, 4, 115.5), cable(26, 14, 115.5), cable(18, 24, 115.5, 12, 40)]), 'bolt', 'Cables', { ex: [0, 0, 120] });

    // ================= Plasma, one glow for each step of the shot. Shapes, brightness and colour are illustrative. =================
    const plasma = piece('plasma', 'Plasma'), core = { r: (ri - 0.3) * k, z0: Z(D.bottom + 0.4), z1: Z(143) };
    const clamp01 = (x) => Math.min(1, Math.max(0, x)), bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
    const rMax = (z) => (z > 80 ? 44 : z > 72 ? 50 - (z - 72) * 0.75 : z > -8 ? rw : z > -25 ? 33 + Math.sqrt(Math.max(0, 289 - (z + 8) ** 2)) : z > -31 ? 21 - Math.sqrt(Math.max(0, 36 - (z + 31) ** 2)) : D.throat);
    const rMin = (z) => (z > 34 ? ri : z > 24 ? 24 + Math.sqrt(Math.max(0, 100 - (34 - z) ** 2)) : 0);
    const room = (r, z) => clamp01((rMax(z) - r) / 2) * (z > 24 ? clamp01((r - rMin(z)) / 2) : 1);
    const pl = (sub, phases, f, o = {}) => K.glow(plasma, sub, { R: rw * k, z0: Z(-47), z1: Z(112), ref: 110, core, edge: '#d1409b', hot: '#ffc2dd', ...o,
      f: (r, z) => { const R = r * D.cm, h = z * D.cm + D.mid; return room(R, h) * f(R, h); }, heat: o.heat ? (r, z) => o.heat(r * D.cm, z * D.cm + D.mid) : undefined }, { phases });
    pl('Hydrogen gas', ['gas'], (r, z) => (z > 26 ? 0.9 * bump(z, 68, 20) : 0), { edge: '#5f7fae', hot: '#9db8dd', gain: 1.2 });
    pl('First plasma', ['spark'], (r, z) => (z > 26 ? 0.95 * bump(z, 62, 9) + 0.12 * bump(z, 62, 26) : 0), { heat: (r, z) => bump(z, 62, 8), gain: 1.9 });
    const bub = (r, z) => Math.hypot(r / 45, (z - 26) / 25);
    pl('Moving bubble', ['push'], (r, z) => (z > 26 ? 0.3 * clamp01((84 - z) / 12) : 0.85 * bump(bub(r, z), 0.88, 0.13) + (bub(r, z) < 0.9 ? 0.1 : 0)), { heat: (r, z) => (z < 26 ? bump(bub(r, z), 0.88, 0.1) : 0), gain: 1.7 });
    const thin = (z) => 9 + 0.012 * (z - 2) ** 2; // the open column widens toward the electrode and the floor
    pl('Central column', ['column'], (r, z) => (z > 26 ? 0.1 * clamp01((84 - z) / 12) : z > -25 ? 0.85 * bump(r, 0, thin(z)) + 0.05 : 0.3), { heat: (r, z) => (z < 26 ? bump(r, 0, 7) : 0), gain: 1.5 });
    const rho = (r, z) => Math.hypot((r - D.axis) / (D.a + 1), (z - 1) / 21);
    const ringOf = (s) => (r, z) => (z > 26 ? 0.05 * clamp01((70 - z) / 20) : s * bump(rho(r, z), 0, 0.6) + (z > -25 ? 0.07 * bump(r, 0, 8) : 0.04));
    pl('Spheromak', ['ring'], ringOf(1), { heat: (r, z) => bump(rho(r, z), 0, 0.42), gain: 1.05 });
    pl('Fading spheromak', ['fade'], ringOf(0.5), { heat: (r, z) => 0.4 * bump(rho(r, z), 0, 0.4), gain: 1.05 });

    // ================= Lines and arrows, just in front of the two cut faces =================
    const face = (f, off = 0.9) => (r) => { const d = Math.min(20, off / Math.max(r, 0.5) / RAD); return f ? cut[1] - d : cut[0] + d; };
    const line = (pts, angle, rad = 1.5, o = {}) => tube(pts.map(([r, z]) => at(r, angle(r), z)), rad, { steps: Math.max(24, pts.length * 5), sides: 8, ...o });
    const both = [face(0), face(1)], behind = [112, 172, 52].map((a) => () => a);
    const seed = piece('seed', 'Seed field'), sg = [];
    // From the bottom of the inner electrode down and out to the wall, as in the calculated field of S8 (Fig. 1b).
    for (const pts of [[[5, 24], [8, 0], [11, -25], [13.5, -46]], [[12, 24], [17, 5], [24, -13], [30, -24.6]], [[20, 24], [28, 9], [38, -7], [46, -18.5]], [[27, 24.6], [35, 14], [43, 4.5], [50, -3.5]], [[31.5, 27.5], [38, 23.5], [44, 19], [50, 13.5]]]) for (const f of [...both, ...behind]) sg.push(line(pts, f, 1.3));
    K.add(seed, merge(sg), 'field', 'Field lines', { sign: true, phases: ['seed', 'gas', 'spark'] });

    const closed = piece('closed', 'Closed field'), cg = [];
    const loopAt = (s, n = 40) => Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n; return [D.axis + (D.a + 0.6) * s * Math.cos(a) * (1 - 0.06 * s * Math.sin(a) ** 2), 1 + 21 * s * Math.sin(a)]; });
    for (const f of both) for (const s of [0.3, 0.62, 0.95]) cg.push(line(loopAt(s), f, 1.3, { closed: true }));
    K.add(closed, merge(cg), 'field', 'Short way round', { sign: true, phases: ['ring', 'fade'] });
    // The long way round: counter-clockwise from above, because the gun current runs up the axis.
    const tg = [], n = 60; tg.push(tube(Array.from({ length: n }, (_, i) => at(D.axis, i * 360 / n, 1)), 2, { closed: true, steps: 180, sides: 8 }));
    for (const a of ring(9, 12)) tg.push(cone(at(D.axis, a, 1), at(D.axis, a + 5, 1).sub(at(D.axis, a - 5, 1)), 5.5, 16));
    K.add(closed, merge(tg), 'field', 'Long way round', { sign: true, phases: ['ring', 'fade'] });
    const open = piece('open', 'Open field'), og = [];
    for (const pts of [[[4, 24], [2.6, 10], [2.6, -8], [5, -28], [9, -46]], [[14, 24], [8.5, 14], [7.6, 0], [9, -14], [17, -22], [30, -23.4], [42, -16], [48.6, -6], [50, 1]]]) for (const f of [...both, ...behind]) og.push(line(pts, f, 1.1));
    K.add(open, merge(og), 'open', 'Open lines', { sign: true, phases: ['ring', 'fade'] });

    // Conventional current: down the outer electrode, across the plasma, and up the inner electrode, the cathode (S6).
    const loop = piece('loop', 'Current path');
    const down = [[55, 115.5], [44.6, 115.5], [44.6, 80], [50.6, 72]], upward = [[33.2, 124], [55, 124]];
    const path = (list, phases, s = 1) => { // s: thinner arrows for a smaller current
      const g = [];
      for (const f of both) {
        const pts = list.map(([r, z]) => at(r, f(r), z));
        for (let i = 0; i + 1 < pts.length; i++) {
          const d = pts[i + 1].clone().sub(pts[i]), len = d.length(), m = len > 210 ? 2 : len > 34 ? 1 : 0;
          g.push(tube([pts[i], pts[i + 1]], 1.7 * s, { straight: true, steps: 1, sides: 8 }));
          for (let j = 0; j < m; j++) g.push(cone(pts[i].clone().addScaledVector(d, (j + 0.5) / m), d, 5 * s, 14 * s));
        }
      }
      K.add(loop, merge(g), 'drive', 'Current arrows', { sign: true, cutOnly: true, phases });
    };
    path([...down, [50.6, 62], [33.2, 62], ...upward], ['spark']);
    path([...down, [50.6, 20], [40, 4], [24, 1.4], [10, 8], [9, 25], [25, 25], [33.2, 34], ...upward], ['push']);
    path([...down, [50.6, -8], [45.2, -20.2], [33, -25.6], [21, -25.6], [3, -20]], ['column', 'ring']);
    path([[3, 24.8], [25, 24.8], [33.2, 34], ...upward], ['column', 'ring']);
    // The return along the axis. In the Column step it bends into a corkscrew: the kink.
    const back = (wide, phases, turns, s = 1) => {
      const p = Array.from({ length: 41 }, (_, i) => { const u = i / 40, a = 2 * Math.PI * turns * u - 1.2, w = wide * Math.sin(Math.PI * u); return V(w * k * Math.cos(a), w * k * Math.sin(a), Z(-20 + 44 * u)); });
      K.add(loop, merge([tube(p, 2.6 * s, { steps: 120, sides: 10 }), ...[11, 24, 35].map((i) => cone(p[i], p[i + 1].clone().sub(p[i - 1]), 7 * s, 18 * s))]), 'drive', 'Current arrows', { sign: true, cutOnly: true, phases });
    };
    back(7, ['column'], 1); back(0, ['ring'], 1);
    path([...down, [50.6, -8], [45.2, -20.2], [33, -25.6], [21, -25.6], [3, -20]], ['fade'], 0.62);
    path([[3, 24.8], [25, 24.8], [33.2, 34], ...upward], ['fade'], 0.62); back(0, ['fade'], 1, 0.62);

    // The small line drawing beside the title: the gun above the round shell, and the doughnut in it.
    const drawing = { box: '-150 -170 300 340', svg: '<g opacity=".6"><path d="M-88-160V-90L-100-76V60Q-100 116-44 116H-30V150M88-160V-90L100-76V60Q100 116 44 116H30V150"/><path d="M-68-160V0Q-68 18-50 18H50Q68 18 68 0V-160"/></g><g class="bands"><ellipse cx="-62" cy="66" rx="32" ry="40"/><ellipse cx="62" cy="66" rx="32" ry="40"/><ellipse cx="-62" cy="66" rx="14" ry="18"/><ellipse cx="62" cy="66" rx="14" ry="18"/></g>' };
    return { root: K.root, pieces: K.pieces, drawing };
  },
};

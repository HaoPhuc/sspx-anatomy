// kit.js: small geometry helpers for the schematic models. Everything is a closed solid wound outward, so a cut face
// shows as a surface and a back face never does. Classic script: window.ModelKit(THREE, paint) returns the helpers.
(function () {
  const RAD = Math.PI / 180;
  window.ModelKit = function (THREE, paint) {
    const root = new THREE.Group(), pieces = [];
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const area = (p) => p.reduce((s, [r, z], i) => { const [r2, z2] = p[(i + 1) % p.length]; return s + r * z2 - r2 * z; }, 0) / 2;

    // Turn a closed (r, z) outline about z, from a0 to a1 degrees. `to` is a second outline with the same number of
    // points: the mesh then carries a `target` attribute, and the viewer can morph the first shape into the second.
    function revolve(outline, a0 = 0, a1 = 360, o = {}) {
      let P = outline, T = o.to || null;
      if (area(P) < 0) { P = [...P].reverse(); if (T) T = [...T].reverse(); }
      const full = a1 - a0 >= 359.999, n = Math.max(3, Math.ceil((a1 - a0) / 360 * (o.seg || 96)));
      const pos = [], nor = [], tar = [], idx = [];
      const put = (r, z, a, nr, nz, r2, z2) => { const c = Math.cos(a), s = Math.sin(a); pos.push(r * c, r * s, z); nor.push(nr * c, nr * s, nz); if (T) tar.push(r2 * c, r2 * s, z2); };
      const slope = P.map(([r, z], i) => { const [r2, z2] = P[(i + 1) % P.length], l = Math.hypot(r2 - r, z2 - z) || 1; return [(z2 - z) / l, -(r2 - r) / l]; });
      const crease = Math.cos((o.crease ?? 32) * RAD);
      for (let i = 0; i < P.length; i++) {
        const j = (i + 1) % P.length, [r1, z1] = P[i], [r2, z2] = P[j], e = slope[i];
        if (Math.hypot(r2 - r1, z2 - z1) < 1e-9 || (r1 < 1e-9 && r2 < 1e-9)) continue;
        // Average the normal with the neighbour's across a shallow corner, keep a hard edge otherwise.
        const soft = (q) => { const d = e[0] * q[0] + e[1] * q[1]; if (d < crease) return e; const x = e[0] + q[0], y = e[1] + q[1], l = Math.hypot(x, y); return [x / l, y / l]; };
        const na = soft(slope[(i + P.length - 1) % P.length]), nb = soft(slope[j]), base = pos.length / 3;
        for (let k = 0; k <= n; k++) {
          const a = (a0 + (a1 - a0) * k / n) * RAD;
          put(r1, z1, a, na[0], na[1], ...(T ? T[i] : [])); put(r2, z2, a, nb[0], nb[1], ...(T ? T[j] : []));
        }
        for (let k = 0; k < n; k++) {
          const p = base + 2 * k;
          if (r1 > 1e-9) idx.push(p, p + 2, p + 3);
          if (r2 > 1e-9) idx.push(p, p + 3, p + 1);
        }
      }
      if (!full) {
        // o.ladder: the outline runs up one side and down the other, point for point (a wall that changes shape), so the
        // cut face is a ladder of quads that stays the right way round in both shapes.
        const L = P.length - 1, tris = o.ladder ? Array.from({ length: P.length / 2 - 1 }, (_, i) => [[i, i + 1, L - i - 1], [i, L - i - 1, L - i]]).flat()
          : THREE.ShapeUtils.triangulateShape(P.map(([r, z]) => new THREE.Vector2(r, z)), []);
        for (const [ang, flip] of [[a0, false], [a1, true]]) {
          const a = ang * RAD, base = pos.length / 3, sgn = flip ? 1 : -1;
          P.forEach(([r, z], i) => { const c = Math.cos(a), s = Math.sin(a); pos.push(r * c, r * s, z); nor.push(-s * sgn, c * sgn, 0); if (T) tar.push(T[i][0] * c, T[i][0] * s, T[i][1]); });
          for (const [x, y, w] of tris) {
            const ar = (P[y][0] - P[x][0]) * (P[w][1] - P[x][1]) - (P[w][0] - P[x][0]) * (P[y][1] - P[x][1]);
            if (Math.abs(ar) < 1e-9) continue;
            const ccw = ar > 0;
            idx.push(...(ccw !== flip ? [base + x, base + y, base + w] : [base + x, base + w, base + y]));
          }
        }
      }
      return geometry(pos, nor, idx, T && tar);
    }
    function geometry(pos, nor, idx, tar) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      if (tar) g.setAttribute('target', new THREE.Float32BufferAttribute(tar, 3));
      g.setIndex(idx);
      return g;
    }
    const box = (r0, r1, z0, z1) => [[r0, z0], [r1, z0], [r1, z1], [r0, z1]]; // the outline of a plain ring or disc

    // A round bar along a path of points; closed: a loop.
    function tube(points, radius, o = {}) {
      const pts = points.map((p) => (p.isVector3 ? p : V(...p)));
      const curve = o.straight ? new THREE.CurvePath() : new THREE.CatmullRomCurve3(pts, !!o.closed, 'centripetal');
      if (o.straight) for (let i = 0; i + 1 < pts.length; i++) curve.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
      const t = new THREE.TubeGeometry(curve, o.steps || Math.max(12, pts.length * 6), radius, o.sides || 12, !!o.closed);
      if (o.closed) return strip(t);
      // Close the ends, so the bar is a solid.
      const parts = [strip(t)];
      for (const [u, s] of [[0, -1], [1, 1]]) parts.push(disc(curve.getPointAt(u), curve.getTangentAt(u).multiplyScalar(s), radius, o.sides || 12));
      return merge(parts);
    }
    function disc(at, normal, r, n) {
      const q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), normal.clone().normalize()), pos = [], nor = [], idx = [];
      const put = (x, y) => { const p = V(x, y, 0).applyQuaternion(q).add(at); pos.push(p.x, p.y, p.z); nor.push(normal.x, normal.y, normal.z); };
      put(0, 0);
      for (let i = 0; i < n; i++) put(r * Math.cos(2 * Math.PI * i / n), r * Math.sin(2 * Math.PI * i / n));
      for (let i = 0; i < n; i++) idx.push(0, 1 + i, 1 + (i + 1) % n);
      return geometry(pos, nor, idx);
    }
    function cone(from, dir, r, h, n = 14) { // an arrow head
      const d = dir.clone().normalize(), g = new THREE.ConeGeometry(r, h, n);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d)); g.translate(from.x + d.x * h / 2, from.y + d.y * h / 2, from.z + d.z * h / 2);
      return strip(g);
    }
    function block(sx, sy, sz, at = [0, 0, 0]) { const g = new THREE.BoxGeometry(sx, sy, sz); g.translate(...at); return strip(g); }
    // Keep position, normal and index only, and drop triangles whose corners lie in a line.
    function strip(g) {
      const p = g.attributes.position, idx = g.index ? [...g.index.array] : [...Array(p.count).keys()], keep = [];
      const a = V(), b = V(), c = V();
      for (let i = 0; i < idx.length; i += 3) {
        a.fromBufferAttribute(p, idx[i]); b.fromBufferAttribute(p, idx[i + 1]).sub(a); c.fromBufferAttribute(p, idx[i + 2]).sub(a);
        const x = b.dot(b) * c.dot(c), y = b.dot(c) ** 2;
        if (x - y > x * 1e-8) keep.push(idx[i], idx[i + 1], idx[i + 2]);
      }
      return geometry([...p.array], [...g.attributes.normal.array], keep);
    }
    function merge(list) {
      const pos = [], nor = [], idx = [];
      for (const g of list) {
        const base = pos.length / 3;
        for (const v of g.attributes.position.array) pos.push(v);
        for (const v of g.attributes.normal.array) nor.push(v);
        for (const i of g.index.array) idx.push(base + i);
      }
      return geometry(pos, nor, idx);
    }
    const turnZ = (g, deg) => { const c = g.clone(); c.applyMatrix4(new THREE.Matrix4().makeRotationZ(deg * RAD)); return c; };

    // One piece of a part: a group that moves by `apart` when exploded and by `detach` when inspected.
    function piece(part, label, o = {}) {
      const g = new THREE.Group();
      Object.assign(g.userData, { part, label, level: o.level, apart: V(...(o.apart || [0, 0, 0])), detach: V(...(o.detach || [0, 0, 0])), front: !!o.front });
      (o.parent || root).add(g); pieces.push(g);
      return g;
    }
    // `ex` is how far the sub-part moves when the piece is taken apart.
    function add(pc, g, tone, sub, o = {}) {
      const m = paint(g, tone, { part: pc.userData.part, glow: o.glow });
      Object.assign(m.userData, { sub, ex: V(...(o.ex || [0, 0, 0])), mode: o.mode, phases: o.phases ? new Set(o.phases) : undefined, morph: o.morph, noInk: !!o.noInk, sign: !!o.sign, cutOnly: !!o.cutOnly });
      pc.add(m);
      return m;
    }
    function addInst(pc, g, tone, sub, matrices, o = {}) {
      const m = paint.instanced(g, tone, matrices, { part: pc.userData.part });
      Object.assign(m.userData, { sub, ex: V(...(o.ex || [0, 0, 0])), mode: o.mode, phases: o.phases ? new Set(o.phases) : undefined });
      pc.add(m);
      return m;
    }
    // A turned solid in two meshes: the front sector, which the cutaway takes away, and the rest.
    function turned(pc, outline, tone, sub, o = {}) {
      const [c0, c1] = o.cut || [0, 0];
      if (c1 <= c0) return [add(pc, revolve(outline, 0, 360, o), tone, sub, o)];
      return [add(pc, revolve(outline, c1, c0 + 360, o), tone, sub, o), add(pc, revolve(outline, c0, c1, o), tone, sub, { ...o, mode: 'front' })];
    }
    // A glow about the piece's z axis; g gives R, z0, z1 and f(r, z). See glowMesh in index.html.
    function glow(pc, sub, g, o = {}) {
      return add(pc, revolve(box(0, g.R, g.z0, g.z1), 0, 360, { seg: 48 }), 'plasma', sub, { ...o, glow: g });
    }
    const matrixAt = (x, y, z, deg = 0) => new THREE.Matrix4().makeRotationZ(deg * RAD).setPosition(x, y, z);
    return { root, pieces, V, RAD, revolve, box, tube, disc, cone, block, merge, strip, turnZ, piece, add, addInst, turned, glow, matrixAt, geometry };
  };
})();

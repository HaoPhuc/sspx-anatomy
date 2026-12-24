// lawson.js: temperature against density times confinement time, both axes logarithmic.
// Classic script: window.LawsonChart. The curves are worked out here, not traced from a figure:
//   reactivity of D-T: the Bosch-Hale fit;
//   magnetic confinement: Wurzel and Hsu 2022, equation 16, with 20 % of the fusion power in charged particles and
//     bremsstrahlung as the radiated loss;
//   hot-spot ignition of inertial fusion: Wurzel and Hsu 2025, equation 2.
// checks/lawson.js tests the minima of the curves against the values printed in the papers.
(function () {
  const C = [1.17302e-9, 1.51361e-2, 7.51886e-2, 4.60643e-3, 1.35e-2, -1.0675e-4, 1.366e-5], BG = 34.3827, MC2 = 1124656;
  const KEV = 1.602176634e-16, E_F = 17600 * KEV, E_A = 3500 * KEV, CB = 5.34e-37;
  function reactivity(T) { // m³/s, T in keV
    const th = T / (1 - (T * (C[1] + T * (C[3] + T * C[5]))) / (1 + T * (C[2] + T * (C[4] + T * C[6]))));
    const xi = Math.cbrt((BG * BG) / (4 * th));
    return C[0] * th * Math.sqrt(xi / (MC2 * T ** 3)) * Math.exp(-3 * xi) * 1e-6;
  }
  // n·τE for a fuel gain Q in an ideal plasma: even temperature and density, no impurities, all heating absorbed. A real
  // machine needs more, so a point just above this curve is not a proof of breakeven. null where bremsstrahlung alone exceeds the heating.
  function magnetic(T, Q) {
    const d = (0.2 + 1 / Q) * reactivity(T) * E_F / 4 - CB * Math.sqrt(T);
    return d > 0 ? 3 * T * KEV / d : null;
  }
  const hotSpot = (T) => (2 * 1.4 / 0.93) * 12 * T * KEV / (reactivity(T) * E_A);
  const CURVES = [
    { id: 'q1', name: 'Fuel gain 1, ideal', f: (T) => magnetic(T, 1), dash: '' },
    { id: 'ign', name: 'Ignition, ideal', f: (T) => magnetic(T, Infinity), dash: '9 5' },
    { id: 'hot', name: 'Hot-spot ignition, inertial', f: hotSpot, dash: '2 5' },
  ];
  const X = [0.05, 100], Y = [1e15, 1e23];
  const sup = (n) => String(n).replace(/./g, (c) => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c]));
  const num = (v) => String(+v.toPrecision(3));
  const sci = (v) => { const e = Math.floor(Math.log10(v) + 1e-9), m = +(v / 10 ** e).toPrecision(2); return `${m === 1 ? '' : `${m} × `}10${sup(e)}`; };
  const NS = 'http://www.w3.org/2000/svg';
  const s = (tag, at = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(at)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
  const SHAPE = { magnetic: (r) => `M${-r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, pulsed: (r) => `M0 ${-r * 1.25}L${r * 1.25} 0L0 ${r * 1.25}L${-r * 1.25} 0z` };

  function draw(host, points, o) {
    const w = Math.max(280, o.width), h = Math.max(300, o.height), small = w < 560;
    const head = o.compact ? 96 : small ? 104 : 92, m = { l: small ? 52 : 74, r: small ? 14 : 34, t: head, b: small ? 52 : 62 };
    const x = (T) => m.l + (Math.log10(T / X[0]) / Math.log10(X[1] / X[0])) * (w - m.l - m.r);
    const y = (n) => h - m.b - (Math.log10(n / Y[0]) / Math.log10(Y[1] / Y[0])) * (h - m.t - m.b);
    host.replaceChildren();
    const title = document.createElement('div'); title.className = 'ch-head';
    title.innerHTML = (o.compact ? '' : '<h2>How close to a burning plasma?</h2>') + '<p class="ch-legend"></p>';
    const lg = title.querySelector('p');
    const key = (cls, d, text) => { const k = document.createElement('span'), v = s('svg', { viewBox: '-9 -9 18 18', 'aria-hidden': 'true' }); v.append(s('path', { d, class: cls })); k.append(v, text); lg.append(k); };
    key('own', SHAPE[points.find((p) => p.own).kind](6), 'This machine'); key('ref', SHAPE.magnetic(5), 'Others, magnetic: τ of energy'); key('ref', SHAPE.pulsed(5), 'Others, pulsed: τ of the pulse');
    host.append(title);
    const g = s('svg', { class: 'lawson', viewBox: `0 0 ${w} ${h}`, width: w, height: h, role: 'group', 'aria-label': 'Temperature against density times confinement time. The table beside the chart has the same values.' });
    for (let e = -1; e <= 2; e++) { const T = 10 ** e, px = x(T); g.append(s('line', { class: 'grid', x1: px, x2: px, y1: m.t, y2: h - m.b }), s('text', { class: 'tick', x: px, y: h - m.b + 18, 'text-anchor': 'middle' }, num(T))); }
    for (let e = 15; e <= 23; e += small ? 2 : 1) { const py = y(10 ** e); g.append(s('line', { class: 'grid', x1: m.l, x2: w - m.r, y1: py, y2: py }), s('text', { class: 'tick', x: m.l - 9, y: py + 4, 'text-anchor': 'end' }, `10${sup(e)}`)); }
    g.append(s('text', { class: 'axis', x: (m.l + w - m.r) / 2, y: h - 12, 'text-anchor': 'middle' }, 'Ion temperature T (keV)'));
    g.append(s('text', { class: 'axis', x: small ? 12 : 24, y: m.t - 12, 'text-anchor': 'start' }, 'Density × time n·τ (m⁻³ s)'));
    const clipId = o.compact ? 'lawson-clip-small' : 'lawson-clip', clip = s('clipPath', { id: clipId }); clip.append(s('rect', { x: m.l, y: m.t, width: w - m.l - m.r, height: h - m.t - m.b })); g.append(clip);
    for (const c of CURVES) {
      let d = '', pen = false;
      for (let i = 0; i <= 260; i++) { const T = X[0] * (X[1] / X[0]) ** (i / 260), n = c.f(T); if (n == null || n > 1e26) { pen = false; continue; } if (!pen && i) d += `M${x(T).toFixed(1)} -2000`; d += `${pen || i ? 'L' : 'M'}${x(T).toFixed(1)} ${Math.max(-2000, y(n)).toFixed(1)}`; pen = true; }
      g.append(s('path', { class: `curve ${c.id}`, d, 'stroke-dasharray': c.dash, 'clip-path': `url(#${clipId})` }));
    }
    // Curve names sit at the hot end, where the three curves are apart.
    const name = (T, n, dx, dy, anchor, text) => g.append(s('text', { class: 'cname', x: x(T) + dx, y: y(n) + dy, 'text-anchor': anchor }, text));
    name(100, magnetic(100, 1), -4, small ? 60 : 48, 'end', small ? 'Fuel gain 1' : 'Fuel gain 1, ideal');
    name(100, magnetic(100, Infinity), -4, small ? 40 : 50, 'end', small ? 'Ignition' : 'Ignition, ideal');
    name(100, hotSpot(100), -4, -14, 'end', small ? 'Hot spot' : 'Hot-spot ignition, inertial');
    const tip = document.createElement('div'); tip.className = 'ch-tip'; tip.hidden = true;
    const labels = [], marks = [];
    for (const p of [...points].sort((a, b) => !!a.own - !!b.own)) {
      const r = p.own ? 7.5 : 5.5, px = x(p.T), py = y(p.nt), at = (small && p.atSmall) || p.at || [12, 4, 'start'];
      const mk = s('g', { class: `pt ${p.own ? 'own' : 'ref'}${p.projected ? ' projected' : ''}`, transform: `translate(${px.toFixed(1)} ${py.toFixed(1)})`, tabindex: 0, role: 'img', 'aria-label': `${p.name}${p.year ? `, ${p.year}` : ''}: ${num(p.T)} keV, ${sci(p.nt)} per cubic metre second. ${p.note || ''}` });
      mk.append(s('circle', { class: 'hit', r: 16 }), s('path', { class: 'mark', d: SHAPE[p.kind](r) }));
      const show = () => {
        tip.replaceChildren();
        const add = (tag, text) => { const e = document.createElement(tag); e.textContent = text; tip.append(e); };
        add('b', p.name + (p.year ? ` (${p.year})` : '')); add('span', `T ${num(p.T)} keV · n·τ ${sci(p.nt)} m⁻³ s`); add('span', `n·T·τ ${sci(p.nt * p.T)} keV m⁻³ s`);
        if (p.note) add('span', p.note); add('small', o.label(p.tags));
        tip.hidden = false;
        tip.style.left = `${Math.max(8, Math.min(w - tip.offsetWidth - 8, px + 16))}px`; tip.style.top = `${py + tip.offsetHeight + 24 > h ? py - tip.offsetHeight - 14 : py + 14}px`;
      };
      const hide = () => { tip.hidden = true; };
      mk.addEventListener('pointerenter', show); mk.addEventListener('pointerleave', hide); mk.addEventListener('focus', show); mk.addEventListener('blur', hide); mk.addEventListener('click', show);
      if (!(small && p.quiet)) labels.push(s('text', { class: `pname${p.own ? ' own' : ''}`, x: px + at[0], y: py + at[1], 'text-anchor': at[2] || 'start' }, small && p.short ? p.short : p.label || p.name));
      marks.push(mk);
    }
    g.append(...labels, ...marks); host.append(g, tip);
  }
  window.LawsonChart = { draw, reactivity, magnetic, hotSpot, num, sci, X, Y };
})();

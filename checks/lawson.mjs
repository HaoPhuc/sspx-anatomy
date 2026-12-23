// lawson.mjs: the curves of lawson.js against the values printed in the papers they come from.
//   node checks/lawson.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const ctx = vm.createContext({}); ctx.window = ctx;
for (const f of ['lawson.js', 'data.js']) vm.runInContext(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), ctx);
const L = ctx.LawsonChart; let bad = 0;
const near = (name, got, want, tol) => { const good = Math.abs(got / want - 1) <= tol; if (!good) bad++; console.log(`${good ? 'PASS' : 'FAIL'} ${name}: ${got.toExponential(3)}, published ${want}`); };
const low = (f) => { let b = [0, Infinity]; for (let T = 3; T < 90; T += 0.1) { const n = f(T); if (n && n < b[1]) b = [T, n]; } return b; };
near('reactivity at 10 keV (Bosch and Hale 1992), m3/s', L.reactivity(10), 1.136e-22, 0.01);
const q1 = low((T) => L.magnetic(T, 1)), ig = low((T) => L.magnetic(T, Infinity)), hs = low(L.hotSpot);
near('magnetic Q = 1 minimum, m-3 s (Wurzel and Hsu 2022, Table II)', q1[1], 2.5e19, 0.05); near('  at, keV', q1[0], 26, 0.05);
near('magnetic ignition minimum (same table)', ig[1], 1.6e20, 0.05); near('  at, keV', ig[0], 26, 0.05);
near('hot-spot curve at 10 keV: 2 f/theta x 12 T/(<sv> E), f 1.4, theta 0.93 (2025, Eq. 2)', L.hotSpot(10), 2 * 1.4 / 0.93 * 12 * 10 / (1.136e-22 * 3500), 0.02);
for (const p of ctx.MACHINE_DOCS.LAWSON.points) if (!(p.T > L.X[0] && p.T < L.X[1] && p.nt > L.Y[0] && p.nt < L.Y[1])) { bad++; console.log(`FAIL ${p.name} is outside the axes`); }
console.log(bad ? `${bad} FAIL` : 'All curve checks pass'); process.exit(bad ? 1 : 0);

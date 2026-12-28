# AGENTS.md

Read this before the first edit of a session.

## What this is

A study page about SSPX as it was in about 2006 and 2007. Sources were read on 2026-12-22. It is built on the workbench of the `fusion-machine-anatomy` skill. `README.md` says what is real, what is schematic and which gaps are open.

## Rules

- No invented machine data. Every value row in `data.js` has a tag: a source id, `derived`, `assumed`, `awaiting` (no value) or `verify` (not yet read; `--release` fails on it).
- Open the source before you change a value, and update `docs/evidence.md` with it.
- Geometry without a published size stays labelled schematic. Keep "Reference only".
- Do not add photos, drawings or CAD from sources.
- No push, publish or deploy unless the user asks in that session.
- No personal names of users, e-mail addresses or local paths in commits, code or docs.

## How the model is organised

- `MACHINE.levels` in `data.js` lists the scales; `cmPerUnit` sets each one. `machine.js` builds them with Z up.
- Every drawn sub-part needs a sheet in `data.js`. `ORDER` gives the take-apart steps.
- `PHASES` drive the step bar. A mesh with `phases` shows only in those steps.
- Glows are light. Field lines and arrows use `sign: true`. **Glow** hides both.
- `joints.js` lists the drawn joints for Install. A side names a part, piece and sub-part of the model. A source tag means the source describes the connection. Do not add joint hardware that nobody published.
- `checks/parity.json` tests the features that every machine in the hub shares. The `parity` files are unchanged copies from the skill: do not edit them here. `exempt.json` lists gate checks that do not apply to Install, with the reason.
- `checks/fixture.js` holds the few machine-specific test inputs. The suites read the rest from the page.
- The viewer (`index.html`, `kit.js`, `lawson.js`, `study.css`, `checks/`) is a near copy of the one in `z-machine-anatomy` and `fuze-anatomy`. Fix a shared bug in all three.

## Checks

Node 18+ and Chrome, Chromium or Edge. No packages. Run browser suites one at a time.

```bash
node checks/check-data.mjs data.js joints.js --cite-file index.html --release
node checks/lawson.mjs
node checks/check.mjs . checks/parity.json out/parity
ONLY=smoke,regress node checks/check.mjs . checks/smoke.json out/smoke
ONLY=study node checks/check.mjs . checks/smoke.json out/study
ONLY=workspace,exploded,vessel node checks/check.mjs . checks/smoke.json out/workspace
ONLY=study-phone,phone node checks/check.mjs . checks/smoke.json out/phone
ONLY=tablet,motion node checks/check.mjs . checks/smoke.json out/motion
node checks/pack.mjs && node checks/check.mjs . checks/offline.json out/offline
node checks/gate/matrix.mjs --themes lab,greyscale --quick --states checks/gate/states-1.json --links "#tab=chart" --exempt checks/gate/exempt.json > out/g1.json
node checks/check.mjs . out/g1.json out/g1
node checks/gate/matrix.mjs --themes blueprint,dark --states checks/gate/states-2.json --exempt checks/gate/exempt.json > out/g2.json
node checks/check.mjs . out/g2.json out/g2
```

All passed on 2026-12-24. Look at screenshots too: the suites do not judge the drawing.

Hub renders: `node hub/render.mjs` (needs Python with Pillow). Remake and look at them after every change to the model.

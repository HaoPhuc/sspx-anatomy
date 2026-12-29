# SSPX · Interactive anatomy

A study page about SSPX, the Sustained Spheromak Physics Experiment at Lawrence Livermore National Laboratory (1999 to 2007). It tells the story of one pulse, shows a simplified 3D model, and gives the machine its place on the Lawson chart.

Open `index.html` in a browser. There is no build step and nothing to install. `node checks/pack.mjs` writes one portable file, `SSPX.html`.

**Reference only.** This is a study model, not an engineering model.

## Using the page

| To do this | Do this |
| --- | --- |
| Turn, move, zoom | Drag, right-drag, scroll. On a phone: drag, two fingers, pinch |
| Follow a pulse | The arrows in the bar under the model, or Page Down: 7 steps, from the seed field to the fading ring |
| Open the model | **Cutaway** (C), **Explode** (E), with a slider for the spread |
| Show or hide the light | **Glow** (P) in the cutaway: gas, plasma, current and field lines |
| Read about a part | Click it, then **Inspect component**, or press I |
| Find a part | `/`, then type |
| Open data sheets | While inspecting, click a sub-part. S shows or hides all sheets, L tidies them, Z zooms to a sub-part |
| Take a part apart | **Take apart** (T) while inspecting, then the step arrows |
| Read the story or the chart | **Story** and **Lawson chart** (L) in the top bar. On small phones, use the tabs of the panel |
| List the joints | **Install**: 15 places where drawn parts meet, with counts from the drawing |
| Use voice or a hand | V and X. Both are off until you switch them on |
| Change the look | The cube menu: Colour, Greyscale, Blueprint, Hologram |
| Share a view | **Copy link** |

## What is real and what is schematic

| Published | Read off a drawing, to 1 or 2 cm | Illustrative |
| --- | --- | --- |
| Flux conserver, 0.5 m radius and height, 1.2 cm copper | Inner and outer electrode, all bias coils | Gas inlets, insulating break |
| Tungsten lining, 0.1 mm (drawn thicker) | Vessel, slot, 32 posts, 16 ports | Capacitor banks and cables |
| Ring radius 0.31 m, half thickness 0.17 m | Shape of the field lines | Plasma colour, glow and brightness |

Glows, field lines and arrows are illustrations, not simulations.

Install is a reference and not a work instruction. Seals, fasteners and torques read "Awaiting owner data".

Voice uses the speech service of the browser, which may send audio off the device. Hand control downloads MediaPipe when you enable the camera. The video stays on the device.

## Evidence

Every value in `data.js` carries a tag. The page shows it as a chip; a source chip links to the source. `docs/evidence.md` gives the page, table or figure behind each value, and where sources disagree.

| Tag | Meaning |
| --- | --- |
| `S1`, `S2`, … | A source that was opened and read |
| `derived` | Calculated or counted from published material |
| `assumed` | Chosen for the drawing |
| `awaiting` | No public value was found. The page shows "Not found" |

The chart curves are computed in `lawson.js` from published formulas. The points come from the tables of Wurzel and Hsu (S13). `node checks/lawson.mjs` tests the curves against published values.

No photograph, drawing or CAD file from a source is included.

## Open gaps

- Inner electrode: material.
- Bias coils: turns and currents.
- Gas inlets: number and position. 4 are drawn.
- Insulating break: material and size.
- Vessel: material and height. The drawing stops above the bottom, so the bottom is left open.
- Seed field: direction. Its lines have no arrow heads.
- Why SSPX closed: no source read here says.

## Files

| File | Holds |
| --- | --- |
| `index.html` | Viewer: camera, drawing, controls, links |
| `data.js` | All text, values, sources, steps, story and chart points |
| `machine.js`, `kit.js` | The model and its geometry helpers |
| `lawson.js` | The Lawson chart |
| `joints.js` | The drawn joints for Install |
| `workspace.css`, `study.css`, `fonts.css` | Look, layout, embedded fonts |
| `vendor/` | Three.js r160 (MIT) |
| `checks/` | Test suites, see `AGENTS.md` |
| `hub/` | Transparent renders and the hub entry |

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- [EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy)
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- [GDT](https://github.com/HaoPhuc/gdt-anatomy)
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- [JET](https://github.com/HaoPhuc/jet-anatomy)
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- [MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy)
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- [SPARC](https://github.com/HaoPhuc/sparc-anatomy)
- **[SSPX](https://github.com/HaoPhuc/sspx-anatomy) (this repository)**
- [STEP](https://github.com/HaoPhuc/step-anatomy)
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- [ZETA](https://github.com/HaoPhuc/zeta-anatomy)

<!-- fusion-anatomy-machines:end -->

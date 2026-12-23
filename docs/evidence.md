# SSPX evidence file

Sustained Spheromak Physics Experiment, Lawrence Livermore National Laboratory (LLNL).
All sources read 2026-12-22. Every value below was read in an opened document unless it is marked **derived** (my arithmetic) or **read off figure** (measured by eye/pixels on a drawing).
Coordinates: r = distance from the vertical machine axis, z = height above the midplane of the flux conserver (middle of the diagnostic slot, z = 0). Up is positive; the gun is at the top.

---

## 1. Source ledger

Rights note for the LLNL/UCRL documents (S1-S9): each carries the standard "work sponsored by an agency of the United States Government" disclaimer and an LLNL contract number (W-7405-Eng-48 or DE-AC52-07NA27344). None of them states an open licence such as CC-BY. Treat as: cite and redraw, do not copy figures or photos.

| id | citation | opened at | kind |
|---|---|---|---|
| S1 | E.B. Hooper, *Sustained Spheromak Physics Experiment, SSPX* (proposal), UCRL-ID-126275, 15 May 1997, OSTI 568022 | https://www.osti.gov/servlets/purl/568022 | lab report (scan, poor OCR). DESIGN values, before construction |
| S2 | E.B. Hooper et al., *Sustained Spheromak Physics Experiment*, 17th IAEA Fusion Energy Conf., Yokohama, Oct 1998, UCRL-JC-132034, OSTI 2394 | https://www.osti.gov/servlets/purl/2394 | conference preprint. DESIGN / as-built just before operation |
| S3 | D.N. Hill et al., *Spheromak Formation Studies in SSPX*, 18th IAEA Fusion Energy Conf., Sorrento, 4-10 Oct 2000, UCRL-JC-137828 (29 Sept 2000), OSTI 15005850 | https://www.osti.gov/servlets/purl/15005850 | conference preprint |
| S4 | E.B. Hooper et al., *Reactor Opportunities for the Spheromak*, UCRL-JC-151387, 18 Apr 2003 | https://digital.library.unt.edu/ark:/67531/metadc1408746/m2/1/high_res_d/15005037.pdf | conference preprint |
| S5 | S. Woodruff et al., *Controlled and Spontaneous Magnetic Field Generation in a Gun-Driven Spheromak*, UCRL-JRNL-207051, 5 Oct 2004, OSTI 15016404 (journal version: Phys. Plasmas 12, 052502 (2005), citation as given in S8 ref. 11) | https://www.osti.gov/servlets/purl/15016404 | journal manuscript |
| S6 | R.D. Wood et al., *Improved Operation of the SSPX Spheromak*, UCRL-JRNL-214703, 19 Aug 2005 (journal version: Nucl. Fusion 45, 1582 (2005)). Earlier conference version: IAEA FEC 2004 paper EX/9-5, cited here as **S6b** | https://digital.library.unt.edu/ark:/67531/metadc892449/m2/1/high_res_d/883741.pdf ; https://www-pub.iaea.org/MTCD/Meetings/PDFplus/fusion-20-preprints/EX_9-5.pdf | journal manuscript; S6b conference |
| S7 | R.D. Wood et al., *Spheromak Buildup in SSPX using a Modular Capacitor Bank*, 33rd EPS, Rome, June 2006, UCRL-CONF-222117 | https://digital.library.unt.edu/ark:/67531/metadc880893/m2/1/high_res_d/896568.pdf | conference |
| S8 | B. Hudson et al., *Energy confinement and magnetic field generation in the SSPX spheromak*, LLNL-JRNL-401290, 12 Feb 2008 (journal version: Phys. Plasmas 15, 056112 (2008)) | https://digital.library.unt.edu/ark:/67531/metadc897283/m2/1/high_res_d/944329.pdf | journal manuscript (invited) |
| S9 | E.B. Hooper et al., *Aspect Ratio Effects in the Driven, Flux-Core Spheromak*, LLNL-JRNL-411044, 4 Mar 2009, OSTI 958176 | https://www.osti.gov/servlets/purl/958176 | journal manuscript |
| S10 | H.S. McLean, *Final Results from the SSPX Spheromak Program*, APS-DPP, Dallas, 17-21 Nov 2008, LLNL-PRES-406603, OSTI 1581436 | https://www.osti.gov/servlets/purl/1581436 | conference slides. **Best single summary: old/new parameter table on slide 13** |
| S11 | K. Walter, *A Dynamo of a Plasma*, Science & Technology Review (LLNL), Sept 2005, pp. 4-11, OSTI 881897 | https://www.osti.gov/servlets/purl/881897 | lab magazine. **"(c) 2005 The Regents of the University of California. All rights reserved"**; written permission needed to reuse. Link only |
| S12 | S.E. Wurzel, S.C. Hsu, *Progress toward fusion energy breakeven and gain as measured against the Lawson criterion*, Phys. Plasmas 29, 062103 (2022), doi 10.1063/5.0083990, arXiv:2105.10954 | https://arxiv.org/pdf/2105.10954 | peer-reviewed; arXiv copy under arXiv non-exclusive licence (NOT CC) |
| S13 | S.E. Wurzel, S.C. Hsu, *Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria*, Phys. Plasmas 32, 112106 (2025), doi 10.1063/5.0297357, arXiv:2505.03834 | https://arxiv.org/pdf/2505.03834 | peer-reviewed; arXiv copy under arXiv non-exclusive licence (NOT CC) |
| S14 | S.E. Wurzel, code and data for S12/S13, github.com/swurzel/lawson-criterion-paper | LICENSE, README.md, lib/reactions.ini, lib/reactivity.py | code; **MIT licence** (c) 2022 S.E. Wurzel |

Page numbers for S8 are the printed "n of 29". The S12/S13 rows were checked on a rendered page image, because plain text extraction scrambles the columns (it wrongly puts 0.396 or 2.28 keV on the SSPX row).

---

## 2. Value table

### 2a. Two operating periods, side by side (S10 slide 13, "Typical SSPX Parameters")

The slide warns that the "New" values were **not simultaneous**. "New" means with the modular capacitor bank; the slide does not date the columns.

| quantity | Old | New* |
|---|---|---|
| flux conserver radius x height | 0.5 x 0.5 m | 0.5 x 0.5 m |
| radius of magnetic axis | 0.31 m | 0.31 m |
| minor radius | 0.17 m | 0.17 m |
| max formation current | 550 kA | > 800 kA |
| max sustaining current | 275 kA | 550 kA |
| toroidal current | 500 kA | 800 kA |
| peak toroidal field on axis | 0.6 T | 1.1 T |
| edge poloidal field | 0.3 T | 0.6 T |
| magnetic energy | 24.4 kJ | 84.5 kJ |
| plasma duration | < 4 ms | < 12 ms |
| plasma density | 0.7e20 m^-3 | 1-2e20 m^-3 |
| peak Te | 350 eV | 500 eV |
| maximum gun flux | 35 mWb | 75 mWb |

### 2b. Geometry: published in words or numbers

| quantity | value | period | source + place | confidence |
|---|---|---|---|---|
| flux conserver diameter | 1 m (radius 50 cm) | whole life | S2 Sec. 1 and 2; S8 Fig. 1 caption; S10 slide 13 | high |
| flux conserver height | 0.5 m | Apr 1999 - Aug 2007 | S10 slides 13, 18, 19; S11 p. 8 caption | high |
| flux conserver height, extended | 0.6 m (length/radius 1.2) | 1-18 Sept 2007 only | S10 slides 18-19; S9 (length made by lengthening the midplane slot) | high |
| wall thickness | 1.2 cm copper | 2000 | S3 Sec. 2 | high |
| wall coating | tungsten, plasma-sprayed, 100 um | | S3 Sec. 2 (sprayed); S6 Sec. 2 (100 um) | high |
| build accuracy | 1 mm | | S2 Sec. 1 | good |
| gun gap (inner to outer electrode) | 0.16 m, **derived** from lambda_inj = pi/gap = 19.6 m^-1 | | S3 Sec. 2 | high; agrees with drawings (0.50 - 0.34) |
| outer electrode | same piece, electrically, as the outer flux conserver | | S6 Sec. 2 | high |
| polarity | inner electrode is the cathode (negative), about -7 to -10 kV applied | | S6 Sec. 2 | high |
| gun position | on top; pushes plasma **downward**; divertor opening at the bottom | | S11 pp. 7-8; S2 Fig. 1; S8 Fig. 1 | high |
| bias coils | 9, independently programmable | 2004 and final | S5 Sec. II; S10 slide 4 | high |
| bias flux from solenoid | up to 34 mWb | design 1998 | S2 Fig. 1 caption | see conflicts |
| maximum gun flux | ~70 mWb (S8 Fig. 1 caption); 75 mWb (S10) | late | | good |
| inner electrode current area | ~0.5 m^2; outer ~1.5 m^2 | shot 17524 | S8 Fig. 1b | good (estimate by authors) |
| gas | about 2 Torr-litre of hydrogen into the coaxial region, ~0.25 ms before the formation bank | early | S3 Sec. 2 | high |
| other gases | D2 tried, similar Te (S6b Sec. 3); He used in shot 10074 (S4 Fig. 3) | | | good |
| wall conditioning | bake 165 C (~100 h), hydrogen glow discharge, helium shots, titanium gettering every 3-4 shots | ~2005 | S6 Sec. 3 | high |
| base pressure | as low as 1e-9 Torr | ~2004 | S5 Sec. II | good |

### 2c. Geometry: read off figures

Main drawing: **S8 Fig. 1** (printed p. 18, PDF p. 20). Fig. 1b has printed axes in metres. Fig. 1a has no scale bar; I scaled it with the 1 m flux conserver diameter (667 px/m on my render) and checked it against Fig. 1b. Estimated uncertainty: +/-0.01 m for electrodes and flux conserver, +/-0.02 m for vessel, coils and flanges. This is the **late configuration (about 2006-2007)**.

| part | r (m) | z (m) | note |
|---|---|---|---|
| inner electrode, outer surface | 0.34 | from +0.24 (flat bottom) up to about +1.05 | bottom corner rounded, radius ~0.1; hollow inside |
| outer electrode / flux conserver, inner surface | 0.50 | about -0.05 up to +0.72 | straight cylinder; no step between gun and flux conserver |
| outer electrode, narrowed top | 0.44 | +0.80 up to about +1.05 | cone between z = 0.72 and 0.80 |
| flux conserver floor | from ~0.35 inward | -0.25 | large rounded corner from r = 0.50 to floor |
| divertor throat, inner surface | 0.15 | about -0.32 to -0.47 | rounded lip where floor meets throat |
| diagnostic slot | outward from 0.50 to ~0.60 | +/-0.025 | all round the midplane; the flange ends at r ~0.59 |
| vacuum vessel wall | inner 0.84, outer 0.86 | top plate +0.50 to +0.55; bottom not drawn | so vessel inner diameter ~1.7 m |
| vessel top plate | out to 0.94 | +0.50 to +0.55 | flux conserver/gun passes through it |
| midplane ports on vessel | 0.84 to ~0.93 | +/-0.08 opening | several around the circumference (S10 slide 6) |
| solenoid | 0.25-0.27 | +0.64 to about +1.37 | inside the inner electrode |
| gun coil, large | 0.25-0.29 | +0.35 to +0.39 | near the inner electrode's bottom |
| gun coil, small | 0.17-0.19 | +0.31 to +0.33 | near the inner electrode's bottom |
| external coil, upper | 0.98-1.05 | +0.39 to +0.45 | outside the vacuum vessel |
| external coil, lower | 0.98-1.05 | +0.19 to +0.24 | outside the vacuum vessel |
| in-vessel ring coil (boxed) | ~0.76-0.81 | -0.19 to -0.26 | inside vessel, outside flux conserver |
| flat coil under the floor | ~0.22-0.42, in segments | -0.27 to -0.32 | |
| divertor coils, two stacked | 0.19-0.26 | -0.31 to -0.41 and -0.43 to -0.53 | around the throat |
| X-point (example) | 0.42 | +0.44 | example equilibrium in the gun |
| magnetic axis (example) | 0.33 | +0.03 | example equilibrium |

Coil count: solenoid 1, gun coils 2, external 2, in-vessel 1, flat under floor 1, divertor 2 = 9. This matches the published "9", but the grouping is **my own count from the drawing**; no source lists the nine by name.

**Early configuration differs.** S2 Fig. 1 (1998) and S3 Fig. 1 show the same electrodes, flux conserver and vessel, but a different set of outer coils: one tall coil outside the vessel just below the top plate, two flat rings **inside** the vessel at about z = +0.2 and -0.2, a thinner divertor coil and another ring low outside the vessel. S3 says new bias coils were still to come. Use one configuration, preferably the late one, and say so.

S2 Fig. 1b (axes in metres) independently gives inner electrode r ~0.34, bottom z ~+0.25, outer r 0.50, floor ~-0.25, slot at z = 0.

### 2d. Power supplies and shot

| quantity | value | period | source + place |
|---|---|---|---|
| formation bank | 0.5 MJ, 10 kV (10 mF) | all | S3 Sec. 2; S7 Intro; 10 mF: S10 slide 5 |
| sustainment bank | 1.5 MJ, 5 kV (120 mF), pulse-forming network | all | S3; S7; 120 mF: S10 slide 5 |
| sustainment flat top | ~200 kA for ~2 ms (S5 Sec. II); 3 ms (S6 Sec. 2); 3.5 ms (S7 Intro) | upgraded over time | as listed |
| modular bank | 30 modules, each 4 mF, 5 kV, 50 kJ, max 50 kA, light-triggered thyristor; 1.5 MJ total | 15 modules in June 2006, 30 by the end | S7; S10 slide 5 |
| all banks | 3.5 MJ | final | S10 slide 5 |
| long formation pulse | 500 us, 540 kA gave edge field 0.45 T (shot 16111) | 2006 | S7 Results, Table 1 |
| extended formation | flat for 400-600 us, above threshold up to 1 ms | 2006-07 | S8 p. 6 |
| multi-pulse | five ~200 kA pulses on a 100 kA base | 2006 | S7 Fig. 3 text |
| gun voltage after breakdown | spikes of ~1-1.5 kV | 2004 | S6b Sec. 4 |
| shot rate | 30-50 per day | 2005 | S11 p. 8 |
| longest plasma | 5 ms (2005, S11 p. 8); 9 ms (S8 p. 3); "< 12 ms" (S10) | as listed | |

Shot sequence with published times:
1. Bias coils set the seed ("vacuum") field, linking inner and outer electrode. (S6 Sec. 2)
2. Hydrogen puff into the coaxial gap, ~0.25 ms before the main bank. (S3 Sec. 2)
3. Formation bank fires, gas breaks down. A small low-field "Penning region" by the inner electrode helps breakdown. (S6 Sec. 2)
4. Magnetic pressure pushes plasma and field **down**. Above the threshold current it leaves the gun, ~150 us after voltage is applied. (S6 Sec. 2; S11 pp. 7-8)
5. Camera sequence: balloons out of the gun at ~35 us, reaches the flux conserver floor at ~40 us, central column at ~50 us, column bends at ~80 us. (S11 p. 9 captions; the zero of time is not defined there, so do not add it to the 150 us)
6. Column kink (n = 1 mode) and reconnection turn injected toroidal field into closed poloidal flux; plasma relaxes to the spheromak. (S6b Sec. 2; S8 p. 2)
7. Sustainment bank fires ~0.25 ms after breakdown and keeps edge current flowing. (S3 Sec. 2)
8. Decay. In normal "sustainment" the field was in fact **slowly decaying**, not steady. (S6 Sec. 2)

Threshold: lambda_gun = mu0 * I_gun / psi_gun compared with the flux conserver eigenvalue 9.9-10 m^-1 (S6 Sec. 2; S8 p. 10; S10 slide 8). **Derived example:** for psi = 50 mWb and lambda = 10 m^-1, I = 10 x 0.05 / (4 pi e-7) = about 400 kA.

### 2e. Plasma performance

| quantity | value | period | source + place | note |
|---|---|---|---|---|
| Te, first plasma | 20 eV | 1999 | S11 p. 7 | |
| Te, early | ~120 eV | ~2000 | S3 abstract | |
| Te | > 200 eV, up to ~250 eV | 2004 | S6b abstract, Sec. 2 | |
| Te | ~350 eV | 2005 | S6 abstract; S11 p. 6 | |
| **Te record** | **> 500 eV; maximum 525 eV** | late, extended formation | S8 p. 13 (525 eV) | highest reported for a spheromak at that time |
| Ti | ~100 to ~200 eV, multi-pulse shots | 2007 | S8 p. 12 | first majority-ion measurement; NOT the record shot |
| density | ~5e19 m^-3 line-averaged (S6 Sec. 3); 1e20 standard, 2-3e20 extended formation (S8 p. 8) | as listed | | |
| energy confinement time, global | ~1 ms, high-Te extended formation, assuming Ti = Te | 2006-07 | S8 p. 8 | |
| same, core only (r/a < 0.5) | ~10 ms | 2006-07 | S8 p. 8 | do not plot as the global value |
| electron thermal diffusivity | < 10 m^2/s at the axis, > 100 m^2/s near the separatrix | 2005 | S6 Sec. 4 | |
| electron beta | peak ~5% | 2005 | S6 Sec. 4 | |
| edge field per gun current | 0.65 T/MA standard; 0.85 T/MA long formation | | S7 Table 1 | S8 text says 0.9 |
| toroidal/gun current | saturates at ~1.25 | final | S10 slides 11, 24 | |
| magnetic fluctuations at edge | < 1% in good shots | 2005 | S6 Sec. 3 | |
| radiation | early ~50% of input, < 20% after conditioning | ~2000 | S3 abstract | main radiator oxygen (S3 Sec. 2) |
| volume | ~0.2 m^3 | | S10 slide 28 | rounded |

---

## 3. Story notes

- **What a spheromak is.** A doughnut plasma whose confining field, both the long way and the short way round, comes mostly from currents in the plasma itself. No toroidal field coils and no transformer thread it, so nothing solid stands in the hole. (S4 Intro; S6 Sec. 1; S11 p. 7)
- **Before SSPX.** Interest grew after a late-1970s paper by Rosenbluth and Bussac. LLNL's Beta-II and Los Alamos's CTX pioneered the coaxial gun; LLNL's spheromak confinement work ended in 1982. CTX's small flux conserver (0.28 m radius) reached 3 T and 400 eV in a decaying plasma. (S1 pp. 2-4)
- **Why LLNL built it.** A 1990s re-analysis of the Los Alamos data suggested the core held heat up to ten times better than first thought, and better as it got hotter. SSPX was to test this in a plasma kept going by helicity injection. (S11 p. 4; S1 abstract)
- **Building and start.** Design began in 1997 (S11 p. 7). Dedicated in 1999 (S11 p. 6). The first few shots made no plasma; the first plasma was 20 eV (S11 p. 7). S10 slide 18 dates the standard geometry from 4/1999.
- **Highlights.** 120 eV, 200 eV, 350 eV, then above 500 eV; edge field doubled with the modular bank; stepwise field build-up with repeated pulses. (S3, S6b, S6, S8, S10)
- **Taylor relaxation.** The turbulent plasma settles to the lowest magnetic energy it can reach while keeping its helicity (how much its field lines are linked and twisted). In that state lambda = mu0 J/B is the same everywhere. (S6 Sec. 1)
- **Helicity injection.** The gun adds helicity at a rate 2 x V_gun x psi_gun; resistance removes it. (S7 Results; S8 p. 6)
- **The trade-off, the main lesson.** Best confinement was seen with lambda_gun a little **below** the eigenvalue (10 m^-1), best field building **above** it (S10 slide 10). Driving the column bends it and breaks up the closed surfaces, so heat escapes along field lines; each re-build pulse cooled the plasma (S8 pp. 5, 11, 13). LLNL's physicist: "too much turbulence kills the plasma" (S11 p. 6).
- **End.** Operated 1999 to 2007 (S10 slide 3). Last configuration, with the longer flux conserver, ran 1-18 September 2007 (S10 slide 18). Two neutral beams had been "originally planned" for 2008 (S10 slide 3). Final results were shown in November 2008.
- **After.** The team proposed a twice-larger device and neutral-beam heating as next steps (S10 slides 25-26). I found no source that says why SSPX closed or that such a device was built.
- **Versus a tokamak.** Same doughnut topology, but no centre column, much lower safety factor q (S10 slide 9) and pulses of milliseconds. The gain is a simpler machine; the price is more complicated plasma behaviour (S11 p. 7).
- Rough scale: 1 m across, half a metre tall (S11 p. 8).

---

## 4. Parts proposal

| # | part | one-line function | connects to | dimensions | count |
|---|---|---|---|---|---|
| 1 | Flux conserver | copper shell; currents induced in it hold and centre the plasma | outer electrode above, divertor throat below | r 0.50 m, height 0.5 m, wall 1.2 cm, W coat 100 um (S3, S6, S10) | 1 (upper + lower, split by slot) |
| 2 | Inner electrode (cathode) | negative electrode; gun current returns to it | insulated flange on top | r 0.34, bottom z +0.24 (S8 Fig. 1b) | 1 |
| 3 | Outer electrode (anode) | outer wall of the gun | same conductor as the flux conserver | r 0.50, narrowing to 0.44 at top (S8 Fig. 1b) | 1 |
| 4 | Gun gap (injector region) | where gas breaks down and is accelerated down | opens straight into the flux conserver | 0.16 m wide (S3) | 1 |
| 5 | Solenoid | makes most of the seed flux | inside the inner electrode | read off S8 Fig. 1a | 1 |
| 6 | Bias coils | shape the seed field | around gun, vessel and divertor | read off S8 Fig. 1a; total 9 with solenoid (S10) | 8 + solenoid (my grouping) |
| 7 | Gas puff | adds ~2 Torr-litre H2 before the shot | coaxial gap | schematic, no public dimension; number and exact place not found | unknown, do not state |
| 8 | Insulating break | keeps the electrodes apart at up to 10 kV | between top flanges | schematic, no public dimension; material not found | 1 |
| 9 | Diagnostic slot and posts | gap for viewing; posts carry the wall current across | upper and lower flux conserver | slot ~5 cm high (S8 Fig. 1b); posts schematic | 1 slot; number of posts not found |
| 10 | Vacuum vessel | holds the vacuum round the lower part | top plate carries gun and flux conserver | inner diameter ~1.7 m, read off figure; bottom not drawn | 1 |
| 11 | Divertor opening | lets edge plasma and impurities leave downward | bottom of the flux conserver | r 0.15 (S8 Fig. 1b) | 1 |
| 12 | Capacitor banks | supply the gun current | cables to the electrodes | formation 0.5 MJ/10 kV, sustainment 1.5 MJ/5 kV, modular 1.5 MJ/5 kV (S10 slide 5); size/layout schematic | 3 banks |
| 13 | Spheromak plasma | closed nested doughnut surfaces | touches nothing solid; surrounded by open field lines | axis r 0.31, minor radius 0.17-0.23 (conflict C1) | 1 |
| 14 | Central column (open flux) | carries gun current down the axis; its kink drives the dynamo | inner electrode to floor/throat | radius ~0.125 m at the midplane in shot 9779 (S4, Fig. 5 text) | 1 |
| opt. | Diagnostics: Thomson laser, CO2 interferometer, camera, wall probes | measure Te, density, shape, field | midplane ports | S10 slide 6 (plan view) | schematic |

---

## 5. Lawson data

**SSPX row, identical in S12 Table VII (p. 24) and S13 Table II (p. 7):**

| project | concept | year | shot | Ti0 | Te0 | ni0 | ne0 | tau_E* | ni0 tau_E* | ni0 Ti0 tau_E* | ref |
|---|---|---|---|---|---|---|---|---|---|---|---|
| SSPX | Spheromak | 2007 | 17524 | 0.5 keV (dagger) | 0.5 keV | 2.25e20 m^-3 (double dagger, *) | not given | 0.001 s | 2.2e17 m^-3 s | 1.1e17 keV m^-3 s | S8 (Hudson 2008) |

- Dagger: Ti was **inferred** from Te, not measured. Double dagger: ion density inferred from electron density. Star: peak density inferred from a volume average (S12 Table V uses peaking 1.5 for density for spheromaks).
- **Derived:** 2.25e20 x 0.001 x 0.5 = 1.1e17, consistent.

Comparison row, same tables: CTX, spheromak, 1990, "Solid flux conserver": Ti0 0.18, Te0 0.18 keV, ni0 4.50e19 (double dagger, *), tau 0.0002 s, n tau 9.0e15, triple product 1.6e15.

**Curves (S12 Eq. 16, uniform D-T plasma, T = Ti = Te, n = ni = ne, no impurities, steady state):**

    n tau_E = 3 T / [ (fc + 1/Q) <sv> E_F / 4  -  C_B T^(1/2) ]
    n T tau_E = T x (n tau_E)                                   (S12 Eq. 22)

- T in keV; multiply 3T and E_F by 1.602e-16 J/keV when C_B is in W.
- C_B = 5.34e-37 W m^3 keV^(-1/2) (S12 p. 6, text after Eq. 7). fc = 0.2 and E_F = 17.6 MeV (S14 reactions.ini).
- Q here is fuel gain: heat **absorbed** by the fuel, not wall-plug power. Q = 1 "breakeven"; Q = infinity (1/Q = 0) "ignition".
- <sv>: Bosch and Hale (1992) fit, from S14 (MIT licence), valid 0.2-100 keV:

      theta = T / (1 - T(C2 + T(C4 + T C6)) / (1 + T(C3 + T(C5 + T C7))))
      xi = (BG^2 / (4 theta))^(1/3)
      <sv> [cm^3/s] = C1 theta sqrt(xi / (mc2 T^3)) exp(-3 xi)     (x 1e-6 for m^3/s)
      BG = 34.3827, mc2 = 1124656
      C1 = 1.17302e-9, C2 = 1.51361e-2, C3 = 7.51886e-2, C4 = 4.60643e-3,
      C5 = 1.35000e-2, C6 = -1.06750e-4, C7 = 1.36600e-5

- **Check done:** I computed these formulas. Minimum n tau: 2.5e19 at 26 keV (Q = 1), 1.6e20 at 26 keV (ignition). Minimum triple product: 4.7e20 and 2.95e21 at 14 keV. S12 Tables II and III print 2.5e19, 1.6e20, 4.6e20 and 2.9e21 at the same temperatures. Ignition has no solution below 4.3 keV, as S12 says; in this model Q = 1 has none below ~2.7 keV (derived).
- Consequence: at 0.5 keV **no curve passes above SSPX**. Do not draw a vertical "distance to breakeven" from the point. Fair statement (derived): its triple product is about 26 000 times below the minimum for ignition.
- S12's own plots use bands with profiles and impurities, so simple curves will not match its figure exactly; say so.
- SSPX burned hydrogen (or D2/He in tests), never D-T. The point is a plasma-quality comparison.

---

## 6. Conflicts

- **C1. Major/minor radius.** R = 0.31, a = 0.23 m (S6 Sec. 2); R = 0.33, a ~0.23 m (S7 Intro); axis 0.31, a = 0.17 m (S10 slide 13). The geometry favours 0.17: R + a cannot exceed 0.50 (0.31 + 0.23 = 0.54). Definitions are not explained in the sources. Suggest: axis 0.31 m; minor radius "0.17-0.23 m depending on the paper"; draw ~0.17-0.19.
- **C2. Toroidal current.** "> 1 MA" (S8 pp. 3, 13) versus 0.8 MA (S10 slides 12-13). S8's abstract says "~1 MA". It is not measured directly but computed from the field fit (S7; S8 p. 3). Suggest "0.8 to 1 MA (reconstructed)".
- **C3. Bias flux.** 34 mWb (S2, design), 35 (S10 old), 50 (S6), ~70 (S8), 75 mWb (S10 new). Mostly different periods, plausibly growing with new coils/supplies (my reading).
- **C4. Edge field per current, long formation.** 0.85 T/MA (S7, S10, S8 Fig. 3 caption in the list) versus 0.9 T/MA (S8 abstract).
- **C5. Temperature scaling with field.** Te ~ B^1.5 (S6b Sec. 3) versus Te ~ B^2 (S8 p. 4).
- **C6. Pulse length.** 5 ms (S11, 2005), 9 ms (S8), "< 12 ms" (S10). Different periods.
- **C7. Energy to start.** S11 p. 7 says two megajoules zap the gas; the technical papers give 0.5 MJ for the formation bank and 1.5 MJ for sustainment, so 2 MJ is the sum.
- **C8. Confinement time.** > 200 us (S6b, 2004; printed as "mS"), ~1 ms (S8, 2006-07), ~10 ms core only (S8).
- **C9. Early density.** S3 Sec. 2 prints 1e19 m^-3; later papers give 5e19 to 3e20. Not resolved.
- **C10. Design versus built.** S1 modelled a 0.4 m radius flux conserver and planned boronization; the machine had 0.5 m, and the operating papers describe titanium gettering. Do not use S1 dimensions.

---

## 7. Gaps

- Gas valves: number and position not found. The drawings show angled ports at the outer electrode's shoulder (r ~0.5, z ~+0.8), but no opened source labels them.
- Insulator between the electrodes: material and size not found.
- Number, size and spacing of the posts/bars across the diagnostic slot.
- Names, turns and currents of the individual bias coils.
- Vacuum vessel: material, height, wall thickness as a stated number. Only the diameter can be read off the drawing.
- Exact first-plasma day. Sources give 1999 (S11) and 4/1999 for the first geometry (S10).
- Reason for closure and what happened to the hardware.
- Real visible plasma colour. All published images found are **false colour** (S11 p. 9 and cover: orange-red). Any glow colour on the page is an artistic choice and must be labelled so.
- Not opened: Hooper et al., Nucl. Fusion 39, 863 (1999); Hooper et al., Plasma Phys. Control. Fusion 54, 113001 (2012), the review that would fill most of these gaps; final report UCRL-ID-137784 (OSTI 793450 returned a web page, not the PDF); a University of Washington HIT-SI overview for the "after SSPX" story (download failed). core.ac.uk refused automated access, so it was not used.
- Journal-site licences for S12/S13 were not checked, only the arXiv copies.

### Visual facts and drawing warnings
- Vertical axis. Gun on top, plasma moves down, divertor hole at the bottom.
- The gun is **as wide as the flux conserver** (no narrow nozzle). In CTX the gun was much narrower (S5 Sec. II).
- Nothing solid stands on the axis below the inner electrode; open field lines and current do.
- There are no toroidal field coils. The coils that exist are all rings round the vertical axis.
- The vessel surrounds only the flux conserver and its lower part; the gun's upper half sticks out above the top plate.
- Closed surfaces are an averaged picture. During formation the field lines are largely open.
- Images to link, not copy: S11 cover and p. 9 (camera), p. 8 (cutaway), S4 Fig. 2b (photo of the discharge).

---

## 8. Glossary

- **Spheromak**: a doughnut-shaped plasma that makes most of its own confining field.
- **Flux conserver**: a thick copper shell. Field cannot soak in during a short shot, so the shell acts like a magnetic mould.
- **Coaxial gun**: two metal cylinders, one inside the other. Current between them pushes plasma out of the end.
- **Cathode**: the negative electrode, here the inner cylinder.
- **Bias (gun) flux**: the seed magnetic field that coils set up before the shot.
- **J x B force**: the push on a current that flows across a magnetic field.
- **Poloidal / toroidal**: the short way / the long way round the doughnut.
- **Magnetic helicity**: a measure of how much field lines are twisted and linked.
- **Helicity injection**: feeding in that twist by driving current along field lines that end on electrodes.
- **Lambda (mu0 J/B)**: current compared with field, in 1/m. It tells whether the gun can push a plasma out.
- **Taylor state**: the calm shape a turbulent plasma relaxes to: lowest energy for its helicity.
- **Magnetic reconnection**: field lines break and join in a new pattern.
- **Kink (n = 1 mode)**: the central current column bends into a corkscrew.
- **Flux amplification**: closed flux in the spheromak divided by the seed flux.
- **Separatrix**: the boundary between closed field lines and those that end on the wall.
- **Energy confinement time**: how long the plasma would keep its heat if heating stopped.
- **Triple product**: density x temperature x confinement time, one number for closeness to fusion conditions.

## After the independent review (2026-12-23)

- **Slot posts:** S10 slide 6 (plan view, 12-01-2006) shows 32 green squares, about 3 cm wide, on a circle of radius 0.58 m in the slot. The slide does not name them. Slide 18 calls the slot supports "posts". Count and size are read off the figure.
- **Ports:** the same slide shows 16 port positions. Their sizes differ; the page draws them alike.
- **Coil count:** the numbers on S10 slide 18 (1, 2, 3A to 3D, 7 and further ones) support 1 solenoid, 2 gun coils, 2 outside coils and 4 lower coils. The flat coil has four sections.
- **Highest values:** S10 slide 13 marks its "New" column "not simultaneously". The page says so with the records.
- **Density:** 2 to 3 × 10²⁰ m⁻³ in the hottest pulses (S8 p. 8), against 1 to 2 × 10²⁰ in the S10 table.
- **Modular bank:** S7 used it together with the formation bank for a 500 µs, 540 kA pulse, not only to sustain the plasma.
- **Ions:** the 100 to 200 eV ions of S8 (pp. 12 and 13) belong to pulses with electrons at 100 to 300 eV. The two followed each other closely.

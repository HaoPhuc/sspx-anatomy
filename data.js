// data.js: everything the page says about SSPX. Each value has a tag: a source id from SOURCES, or 'derived',
// 'assumed' or 'awaiting'. docs/evidence.md gives the page, table or figure behind each value.
(function (root) {
  const src = (id, short, title, who, url, date, gives, more) => ({ id, short, title, who, url, date, gives, accessed: '2026-12-22', ...more });
  const SOURCES = [
    src('S1', 'Proposal, 1997', 'Sustained Spheromak Physics Experiment, SSPX (Hooper), proposal', 'LLNL report UCRL-ID-126275', 'https://www.osti.gov/servlets/purl/568022', '1997', 'Why it was built, and the experiments before it (pp. 2–4). Its design sizes changed later and are not used here.'),
    src('S2', 'Design, 1998', 'Sustained Spheromak Physics Experiment (Hooper et al.)', '17th IAEA Fusion Energy Conference, preprint', 'https://www.osti.gov/servlets/purl/2394', '1998', 'Size, build accuracy and planned seed field just before first operation (Secs. 1 and 2, Fig. 1).'),
    src('S3', 'First results, 2000', 'Spheromak formation studies in SSPX (Hill et al.)', '18th IAEA Fusion Energy Conference, preprint', 'https://www.osti.gov/servlets/purl/15005850', '2000', 'Copper wall, coating, gas, the two first banks, early temperature (abstract, Sec. 2).'),
    src('S4', 'Reactor study, 2003', 'Reactor opportunities for the spheromak (Hooper et al.)', 'LLNL preprint UCRL-JC-151387', 'https://digital.library.unt.edu/ark:/67531/metadc1408746/m2/1/high_res_d/15005037.pdf', '2003', 'What a spheromak is (introduction).'),
    src('S5', 'Making magnetic field, 2004', 'Controlled and spontaneous magnetic field generation in a gun-driven spheromak (Woodruff et al.)', 'Physics of Plasmas 12, 052502, manuscript read', 'https://www.osti.gov/servlets/purl/15016404', '2004', 'Nine bias coils, vacuum quality, the comparison with CTX (Sec. II).'),
    src('S6', 'Better operation, 2005', 'Improved operation of the SSPX spheromak (Wood et al.)', 'Nuclear Fusion 45, 1582, manuscript read', 'https://digital.library.unt.edu/ark:/67531/metadc892449/m2/1/high_res_d/883741.pdf', '2005', 'Which electrode is negative, how a pulse starts, wall cleaning, 350 eV (Secs. 1 to 4).'),
    src('S7', 'New capacitor bank, 2006', 'Spheromak buildup in SSPX using a modular capacitor bank (Wood et al.)', '33rd EPS Conference on Plasma Physics', 'https://digital.library.unt.edu/ark:/67531/metadc880893/m2/1/high_res_d/896568.pdf', '2006', 'The modular bank, and building the field in steps.'),
    src('S8', 'Best confinement, 2008', 'Energy confinement and magnetic field generation in the SSPX spheromak (Hudson et al.)', 'Physics of Plasmas 15, 056112, manuscript read', 'https://digital.library.unt.edu/ark:/67531/metadc897283/m2/1/high_res_d/944329.pdf', '2008', 'Section drawing (Fig. 1), record temperature, how long the heat stays (pp. 3–13).'),
    src('S10', 'Final results, 2008', 'Final results from the SSPX spheromak program (McLean)', 'APS Division of Plasma Physics meeting, slides', 'https://www.osti.gov/servlets/purl/1581436', '2008', 'Table of parameters (slide 13), coils (4), banks (5), history (3, 18 and 19), next steps (25 and 26).'),
    src('S11', 'Lab magazine, 2005', 'A dynamo of a plasma (Walter)', 'Science & Technology Review, LLNL, September 2005', 'https://www.osti.gov/servlets/purl/881897', '2005', 'History, camera pictures of a pulse, first plasma (pp. 4–11). Its pictures are under copyright and are not copied here.'),
    src('S12', 'Lawson criterion paper, 2022', 'Progress toward fusion energy breakeven and gain as measured against the Lawson criterion (Wurzel and Hsu)', 'Physics of Plasmas 29, 062103', 'https://arxiv.org/abs/2105.10954', '2022', 'The curves, and how the SSPX values were filled in (Secs. II and III, Tables V and VII).'),
    src('S13', 'Lawson criterion update, 2025', 'Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria (Wurzel and Hsu)', 'Physics of Plasmas 32, 112106', 'https://arxiv.org/abs/2505.03834', '2025', 'Every point on the chart (data tables).'),
  ];
  const GROUPS = [{ id: 'shell', name: 'Shell and vessel' }, { id: 'gun', name: 'Coaxial gun' }, { id: 'coils', name: 'Bias coils' }, { id: 'plasma', name: 'Plasma, field and current' }];
  const a = 'assumed', d = 'derived', u = 'awaiting', fig = ['S8', d];
  const PARTS = [], SUBMAP = {}, SUBDOCS = {};
  const part = (id, name, group, count, color, what, specs, know, basis = 'assumed', more = {}) => PARTS.push({ id, name, group, count, color, what, specs, know, basis, connects: [], ...more });
  const sheet = (id, sub, rows, note, key = `${id}|${sub}`) => { SUBMAP[`${id}|${sub}`] = key; SUBDOCS[key] = { title: sub, rows, note }; };
  const W = [['Real thickness', '0.1 mm', 'S6'], ['Drawn thickness', '3.5 mm', a]], Wnote = 'Tungsten loses few atoms when plasma hits it. At its real thickness the layer would be invisible here.';

  // ---------- shell and vessel ----------
  part('conserver', 'Flux conserver', 'shell', 1, '#cc6637', 'A thick copper pot round the plasma. During a short pulse the magnetic field cannot soak into the copper, so the pot holds the plasma like a mould.', [
    ['Radius', '0.5 m', 'S10'], ['Height', '0.5 m', 'S10'], ['Height in the last weeks', '0.6 m', 'S10'], ['Copper thickness', '1.2 cm', 'S3'], ['Lining', 'Tungsten, 0.1 mm', ['S3', 'S6']], ['Build accuracy', '1 mm', 'S2'],
  ], 'The field tries to push into the copper. That starts currents in the copper which push back, and so they keep the plasma centred. The slot round the middle splits the pot in two.', 'spec', { countNote: 'One pot, drawn as two halves.', pieces: { 'Upper half': [['Joined to', 'The outer electrode: one conductor', 'S6']], 'Lower half': [['Opening at the bottom', '0.3 m across, read off a figure', fig]] } });
  sheet('conserver', 'Copper shell', [['Thickness', '1.2 cm', 'S3'], ['Shape', 'Read off a figure', fig]], 'The lower half has a rounded corner and an opening in the floor.');
  sheet('conserver', 'Tungsten layer', W, Wnote);
  part('slot', 'Slot posts', 'shell', 32, '#eca049', 'A gap runs all round the middle of the flux conserver, so that instruments can look in. Posts carry the electric current across it.', [
    ['Height of the slot', 'about 5 cm, read off a figure', fig], ['Number of posts', '32, counted on a figure', ['S10', d]], ['Width of a post', 'about 3 cm, read off a figure', ['S10', d]],
  ], 'Light, lasers and probes all enter here. Each gap lets a little magnetic field leak out, so holes in the wall are a compromise. The figure shows 32 squares in the slot and does not name them. A later slide calls the supports there posts (S10).', 'photo', { countNote: '32 posts, drawn as one set.' });
  sheet('slot', 'Posts', [['Drawn height', '5 cm', a]], 'Drawn evenly spaced. On the figure, one stands a little aside to leave room for optics.');
  part('vessel', 'Vacuum vessel', 'shell', 1, '#939eaf', 'A wide tank round the lower part of the machine. It keeps the air out. The upper part of the gun sticks out through its lid.', [
    ['Inner diameter', 'about 1.7 m, read off a figure', fig], ['Lowest pressure', '10⁻⁹ torr', 'S5'], ['Baking', '165 °C for about 100 hours', 'S6'], ['Material', null, u], ['Height', null, u],
  ], 'Clean walls matter. Oxygen in the plasma radiates heat away. Baking, glow discharges and a thin layer of titanium removed it (S6, S3).', 'photo');
  sheet('vessel', 'Wall', [['Drawn thickness', '2 cm, read off a figure', fig]], 'The published drawing stops before the bottom of the tank, so the bottom is left open here.');
  sheet('vessel', 'Top plate', [['Drawn thickness', '5 cm, read off a figure', fig]], 'The flux conserver hangs through it. Small ports on the plate are left out.');
  sheet('vessel', 'Ports', [['Drawn number', '16, counted on a figure', ['S10', d]], ['Drawn opening', '16 cm, read off a figure', fig]], 'The real tank has ports of several sizes at the middle height (S10, slide 6).');

  // ---------- gun ----------
  part('inner', 'Inner electrode', 'gun', 1, '#d6d9df', 'A hollow metal cylinder with a round bottom. It is the negative electrode. The current of the plasma flows up into it.', [
    ['Radius', '0.34 m, read off a figure', fig], ['Role', 'Cathode (negative)', 'S6'], ['Voltage put on it', '−7 to −10 kV', 'S6'], ['Bottom', '0.24 m above the middle of the pot', fig], ['Current-carrying area', 'about 0.5 m²', 'S8'], ['Material', null, u],
  ], 'It is two thirds as wide as the flux conserver, which is wide for such a gun (S3). A wide electrode spreads the current, so that each patch of metal suffers less (S11). The silver colour is only a label.', 'photo');
  sheet('inner', 'Electrode', [['Outer radius', '0.34 m, read off a figure', fig], ['Drawn wall', '1.6 cm', a]], 'The rounded bottom faces the plasma.');
  sheet('inner', 'Coil support', [['Drawn size', 'Read off a figure', fig]], 'A simplified stand for the solenoid and the two gun coils.');
  sheet('inner', 'Top flange', [['Shape', 'Illustrative', a]], 'The negative cables connect here.');
  part('outer', 'Outer electrode', 'gun', 1, '#cc6637', 'The outside wall of the gun. It goes straight on into the flux conserver: electrically, the two are one piece.', [
    ['Radius', '0.50 m, 0.44 m at the top, read off a figure', fig], ['Gap to the inner electrode', '0.16 m', ['S3', d]], ['Role', 'Anode (positive)', ['S6', d]], ['Current-carrying area', 'about 1.5 m² with the flux conserver', 'S8'],
  ], 'There is no narrow nozzle between gun and pot. In an older machine, CTX, the gun was much smaller than the pot (S5).', 'photo');
  sheet('outer', 'Copper wall', [['Drawn thickness', '1.2 cm, as the flux conserver', a]], 'The narrower top follows the figure in S8.');
  sheet('outer', 'Tungsten layer', W, Wnote);
  sheet('outer', 'Top flange', [['Shape', 'Illustrative', a]], 'The positive cables connect here.');
  part('break', 'Insulating break', 'gun', 1, '#e6dcc2', 'A ring that does not conduct keeps the two electrodes apart. Without it the current would take a short cut here.', [
    ['Voltage it must hold', 'up to 10 kV', 'S6'], ['Material', null, u], ['Size', null, u],
  ], 'Every coaxial gun needs such a ring. Its size and place are illustrative here.');
  sheet('break', 'Ring', [['Drawn height', '3.2 cm', a]], 'Illustrative.');
  part('gas', 'Gas inlets', 'gun', 4, '#d6d9df', 'A small puff of hydrogen enters the space between the electrodes about a quarter of a millisecond before the current.', [
    ['Amount', 'about 2 torr-litres of hydrogen', 'S3'], ['Time before the pulse', 'about 0.25 ms', 'S3'], ['Number', null, u], ['Position', null, u],
  ], 'Two torr-litres is about 2.6 millilitres of gas at normal pressure: half a teaspoon.', 'assumed', { countNote: 'The number was not found. 4 are drawn.' });
  sheet('gas', 'Inlets', [['Drawn number', '4', a], ['Drawn place', 'At the shoulder of the outer electrode', a]], 'The figure in S8 shows small ports there, but does not say what they are for.');
  part('bank', 'Capacitor banks', 'gun', 3, '#34818e', 'Three banks charge slowly and then empty through the gun in thousandths of a second. The first one forms the plasma and the second keeps it going. The third could help with either.', [
    ['Formation bank', '0.5 MJ at 10 kV', ['S3', 'S7']], ['Sustainment bank', '1.5 MJ at 5 kV', ['S3', 'S7']], ['Modular bank', '1.5 MJ: 30 modules of 50 kJ at 5 kV', 'S10'], ['All together', '3.5 MJ', 'S10'], ['Highest formation current', 'more than 800 kA', 'S10'], ['Highest sustaining current', '550 kA', 'S10'], ['Size', null, u],
  ], 'The modules could fire one after another. So the team could shape the current: a longer and stronger start, or several short pulses (S7). These highest values came from different pulses (S10).', 'assumed', { countNote: '3 banks, drawn as one set.' });
  sheet('bank', 'Formation bank', [['Energy', '0.5 MJ', 'S3'], ['Voltage', '10 kV', 'S3'], ['Capacitance', '10 mF', 'S10'], ['Drawn boxes', '2', a]], 'Boxes and places are illustrative.');
  sheet('bank', 'Sustainment bank', [['Energy', '1.5 MJ', 'S3'], ['Voltage', '5 kV', 'S3'], ['Capacitance', '120 mF', 'S10'], ['Drawn boxes', '3', a]], 'Boxes and places are illustrative.');
  sheet('bank', 'Modular bank', [['Modules', '30', 'S10'], ['Each', '50 kJ, up to 50 kA', ['S7', 'S10']]], 'Added in 2006, at first with 15 modules (S7). Module size is illustrative.');
  sheet('bank', 'Table', [['Shape', 'Illustrative', a]], 'Only there to hold the modules.');
  sheet('bank', 'Cables', [['Drawn number', '6', a]], 'They lead from the three banks to the two top flanges.');

  // ---------- coils ----------
  const coilNote = 'All of its nine coils are rings round the upright axis. There are no coils like those that ring a tokamak’s doughnut.';
  part('solenoid', 'Solenoid', 'coils', 1, '#ce8047', 'A long coil inside the inner electrode. It makes most of the seed field before the pulse.', [
    ['Place', 'Inside the inner electrode', 'S8'], ['Radius', '0.25 to 0.27 m, read off a figure', fig], ['Current', null, u], ['Turns', null, u],
  ], 'SSPX has nine bias coils, and each can be set on its own (S5, S10). ' + coilNote, 'photo');
  sheet('solenoid', 'Winding', [['Drawn length', '0.73 m, read off a figure', fig]], 'Single turns are not drawn.');
  part('guncoils', 'Gun coils', 'coils', 2, '#ce8047', 'Two small coils near the bottom of the inner electrode. They shape the seed field at the mouth of the gun.', [
    ['Place', 'Inside the inner electrode', 'S8'], ['Radius of the large one', '0.25 to 0.29 m, read off a figure', fig], ['Radius of the small one', '0.17 to 0.19 m, read off a figure', fig], ['Current', null, u],
  ], 'In the setting called modified flux, part of the seed field reached down into the flux conserver. It gave the best results (S3, S10).', 'photo', { pieces: { 'Large gun coil': [['Height', '0.37 m above the middle', fig]], 'Small gun coil': [['Height', '0.32 m above the middle', fig]] } });
  sheet('guncoils', 'Windings', [['Shape', 'Read off a figure', fig]], 'Single turns are not drawn.');
  part('sidecoils', 'Outside coils', 'coils', 2, '#ce8047', 'Two large rings outside the vacuum vessel. They trim the seed field from the outside.', [
    ['Place', 'Outside the vacuum vessel', 'S8'], ['Radius', '0.98 to 1.05 m, read off a figure', fig], ['Current', null, u],
  ], 'Early drawings show a different set of outside coils. The late set is drawn here (S2, S8).', 'photo', { pieces: { 'Upper outside coil': [['Height', '0.42 m above the middle', fig]], 'Lower outside coil': [['Height', '0.22 m above the middle', fig]] } });
  sheet('sidecoils', 'Windings', [['Shape', 'Read off a figure', fig]], 'Their supports are left out.');
  part('lowcoils', 'Lower coils', 'coils', 4, '#ce8047', 'One ring in the vessel, one flat coil under the floor and two round the opening. They steer the field lines that leave at the bottom.', [
    ['Place', 'Below and beside the flux conserver', 'S8'], ['Radius of the divertor coils', '0.19 to 0.26 m, read off a figure', fig], ['Current', null, u],
  ], 'SSPX had nine bias coils: one solenoid, two gun coils, two outside coils and these four. The coil numbers on a slide support this count (S10).', 'photo', { countNote: '4 coils: one ring, one flat coil and two round the opening.', pieces: { 'Ring in the vessel': [['Radius', '0.76 to 0.81 m, read off a figure', fig]], 'Flat coil': [['Drawn rings', '4, one coil in four sections', ['S10', d]]], 'Divertor coils': [['Number', '2, one above the other', fig]] } });
  sheet('lowcoils', 'Windings', [['Shape', 'Read off a figure', fig]], 'Coil boxes and supports are left out.');

  // ---------- plasma ----------
  part('plasma', 'Spheromak plasma', 'plasma', 1, '#f6509e', 'A doughnut of hot hydrogen. Currents inside it make most of the field that holds it. Nothing solid stands in its hole.', [
    ['Radius of the ring', '0.31 m', 'S10'], ['Half thickness', '0.17 m', 'S10'], ['Half thickness, other papers', '0.23 m', ['S6', 'S7']], ['Highest electron temperature', '525 eV', 'S8'], ['Ion temperature, other pulses', '100 to 200 eV', 'S8'], ['Density', '1 to 2 × 10²⁰ m⁻³', 'S10'], ['Density in the hottest pulses', '2 to 3 × 10²⁰ m⁻³', 'S8'], ['How long it lasts', 'less than 12 ms', 'S10'], ['How long it keeps its heat', 'about 1 ms', 'S8'], ['Volume', 'about 0.2 m³', 'S10'],
  ], 'The drawing uses 0.17 m, because a ring of 0.31 + 0.23 m would not fit in a pot of 0.5 m. 1 ms was worked out for the best pulses, with ions assumed as hot as electrons. These highest values came from different pulses (S10). The pink colour and the shapes are illustrative.', 'spec');
  sheet('plasma', 'Hydrogen gas', [['Colour', 'Artistic', a]], 'The gas is invisible before the pulse.');
  sheet('plasma', 'First plasma', [['Place', 'Between the electrodes', 'S3'], ['Exact height', null, u]], 'The height is illustrative.');
  sheet('plasma', 'Moving bubble', [['Direction', 'Down, out of the gun', 'S11']], 'High-speed pictures show plasma ballooning out of the gun and reaching the floor within microseconds (S11).');
  sheet('plasma', 'Central column', [['Shape', 'Illustrative', a]], 'In the pictures the column forms on the axis and then bends, which is called a kink (S11).');
  sheet('plasma', 'Spheromak', [['Ring radius', '0.31 m', 'S10'], ['Drawn height', '0.42 m, read off a figure', fig]], 'Brightest where it is hottest. The real edge is not sharp.');
  sheet('plasma', 'Fading spheromak', [['Brightness', 'Illustrative', a]], 'The field fades even while the gun still feeds the edge (S6).');
  part('seed', 'Seed field', 'plasma', 1, '#58c7e6', 'Before each pulse the coils set up a weak field that joins the two electrodes. The gun later stretches these lines and winds them up.', [
    ['Largest amount', '75 mWb', 'S10'], ['Older value in the same table', '35 mWb', 'S10'], ['Quoted in 2005', 'up to 50 mWb', 'S6'], ['Direction of the lines', null, u],
  ], 'The papers call it bias flux or gun flux. The lines carry no arrow heads, because the sources read do not give the direction.');
  sheet('seed', 'Field lines', [['Shape', 'Simplified from a calculation', ['S8', d]]], 'They follow the calculated field of pulse 17524 (S8, Fig. 1b). Lines higher in the gun are left out.');
  part('closed', 'Closed field', 'plasma', 1, '#58c7e6', 'Field lines that run round and round inside the doughnut without touching a wall. They hold the heat.', [
    ['Field the long way, strongest', '1.1 T', 'S10'], ['Field the short way, at the edge', '0.6 T', 'S10'], ['Magnetic energy', '84.5 kJ', 'S10'],
  ], 'The real lines are spirals. They go round both ways at once, and the drawing splits them in two. Closed rings are an average picture: shaking plasma can break them up. These highest values came from different pulses (S10).');
  sheet('closed', 'Short way round', [['Shape', 'Illustrative', a]], 'Called the poloidal field. No arrow heads: the direction was not found.');
  sheet('closed', 'Long way round', [['Direction', 'Anticlockwise seen from above', d]], 'Called the toroidal field. Its direction follows from the current, which flows up the axis into the negative electrode.');
  part('open', 'Open field', 'plasma', 1, '#b7c4d6', 'Field lines that start on the inner electrode and end on the wall. They wrap the doughnut and pass through its hole. The gun drives its current along them.', [
    ['Shape', 'Simplified from a figure', fig],
  ], 'Heat that reaches an open line is soon lost to a metal wall.');
  sheet('open', 'Open lines', [['Drawn number', 'Illustrative', a]], 'Some leave through the opening in the floor, the divertor.');
  part('loop', 'Current path', 'plasma', 1, '#ffb547', 'The arrows show the current of the gun: down the outer wall, across or round the plasma, and back up into the inner electrode.', [
    ['Highest formation current', 'more than 800 kA', 'S10'], ['Highest sustaining current', '550 kA', 'S10'], ['Current inside the doughnut', '800 kA', 'S10'], ['Same current in another paper', 'about 1 MA', 'S8'],
  ], 'The current in the doughnut is not measured directly. It is worked out from the field at the wall. That is one reason why papers differ. These highest values came from different pulses (S10).');
  sheet('loop', 'Current arrows', [['Direction', 'Toward the negative electrode', ['S6', d]]], 'Arrows follow the usual rule: from plus to minus.');

  const JOINS = [
    ['conserver', 'outer', 'The flux conserver and the outer electrode are one conductor.', 'S6'],
    ['conserver', 'slot', 'The posts join the two halves of the flux conserver across the slot.', 'S8'],
    ['vessel', 'conserver', 'The vessel surrounds the flux conserver.', 'S8'],
    ['outer', 'break', 'The break keeps the outer electrode apart from the inner one.', a],
    ['break', 'inner', 'The inner electrode hangs from the flange above the break.', a],
    ['inner', 'solenoid', 'The solenoid stands inside the inner electrode.', 'S8'],
    ['inner', 'guncoils', 'The gun coils sit near its bottom.', 'S8'],
    ['gas', 'outer', 'The gas enters between the electrodes.', 'S3'],
    ['bank', 'inner', 'The banks drive the inner electrode negative.', 'S6'],
    ['bank', 'outer', 'The current goes out through the outer electrode.', ['S6', d]],
    ['vessel', 'sidecoils', 'Two coils ring the vessel from the outside.', 'S8'],
    ['vessel', 'lowcoils', 'One coil ring stands inside the vessel.', 'S8'],
    ['conserver', 'lowcoils', 'Two coils surround the opening in the floor.', 'S8'],
    ['solenoid', 'seed', 'The solenoid makes most of the seed field.', 'S2'],
    ['plasma', 'conserver', 'Currents in the copper keep the plasma in place.', 'S4'],
    ['plasma', 'closed', 'The closed field holds the plasma.', 'S4'],
    ['closed', 'open', 'The open lines wrap the closed ones.', 'S8'],
    ['open', 'inner', 'Open lines start on the inner electrode.', 'S8'],
    ['loop', 'open', 'The gun current flows along the open lines.', 'S8'],
  ].map(([p, q, text, tag]) => [p, q, text, [].concat(tag)]);
  for (const [p, q] of JOINS) { PARTS.find((x) => x.id === p).connects.push(q); PARTS.find((x) => x.id === q).connects.push(p); }

  const step = (subs, say) => ({ subs: [].concat(subs), say });
  const ORDER = {
    inner: { tag: a, steps: [step('Top flange', 'Lift the top flange'), step('Coil support', 'Lift the coil support out')] },
    outer: { tag: a, steps: [step('Top flange', 'Lift the top flange')] },
    vessel: { tag: a, steps: [step('Top plate', 'Lift the top plate')] },
    bank: { tag: a, steps: [step('Cables', 'Lift the cables')] },
  };

  const GLOSSARY = [
    ['spheromak', 'Spheromak', 'A doughnut-shaped plasma that makes most of its own magnetic field.', /\bspheromaks?\b/i],
    ['conserver', 'Flux conserver', 'A thick copper wall. During a short pulse the field cannot soak into it.', /\bflux conserver\b/i],
    ['gun', 'Coaxial gun', 'Two metal cylinders, one inside the other. Current between them pushes plasma out of the end.', /\bcoaxial gun\b/i],
    ['electrode', 'Cathode and anode', 'The negative and the positive electrode.', /\b(cathode|anode)\b/i],
    ['bias', 'Bias flux', 'The seed field that coils set up before the pulse. Also called gun flux.', /\b(bias|gun) flux\b/i],
    ['helicity', 'Helicity', 'A measure of how much field lines are twisted and linked.', /\bhelicity\b/i],
    ['reconnection', 'Reconnection', 'Field lines break and join again in a new pattern.', /\breconnect(ion|s|ed)?\b/i],
    ['kink', 'Kink', 'A bend that grows in a column of current, until it looks like a corkscrew.', /\bkink(s|ed)?\b/i],
    ['taylor', 'Taylor state', 'The calm shape that a shaking plasma settles into: the least energy for its twist.', /\bTaylor state\b/],
    ['poltor', 'Poloidal and toroidal', 'The short way and the long way round a doughnut.', /\b(poloidal|toroidal)\b/i],
    ['divertor', 'Divertor', 'An opening through which plasma from the edge and dirt can leave.', /\bdivertor\b/i],
    ['mwb', 'mWb', 'Milliweber, a unit for an amount of magnetic field through a surface.', /\bmWb\b/],
    ['ev', 'eV and keV', 'Units of temperature in plasma physics. 1 eV is about 11,600 °C. 1 keV is 1,000 eV.', /\bk?eV\b/],
    ['lawson', 'Lawson criterion', 'How hot and dense the fuel must be, and for how long, to give back the energy put into it.', /\bLawson criterion\b/i],
  ].map(([id, term, def, match]) => ({ id, term, def, match }));

  const NOT_DRAWN = [
    ['Bottom of the vessel, pumps and supports', 'The published drawing stops above them.', 'S8'],
    ['Measuring instruments', 'Lasers, cameras and detectors stand round the vessel at the height of the slot.', 'S10'],
    ['Magnetic probes in the wall', '20 places from the gun to the floor.', 'S6'],
    ['Titanium getter', 'It puts a thin, clean layer on the walls between pulses.', 'S6'],
    ['Switches and cables of the banks', 'Only a few cables are drawn, to show what is connected.', a],
    ['Longer flux conserver of September 2007', 'The slot was made 10 cm higher for the last weeks.', 'S10'],
  ];

  const MACHINE = {
    id: 'sspx', name: 'SSPX', model: 'Spheromak', kind: 'Spheromak experiment, 1999 to 2007', operator: 'LLNL, Livermore, USA',
    intro: ['SSPX pushed hot plasma out of an electric gun into a copper pot, where it closed into a ring. The ring, called a spheromak, makes most of its own magnetic field. So it needs no coils wound round the doughnut, as a tokamak has, and nothing solid through the hole. The coils drawn here only set up a weak seed field. The team studied how long such a ring can keep its heat.', ['S4', 'S6', 'S11']],
    scope: 'Reference only. This is a study model, not an engineering model. It shows SSPX as it was in about 2006 and 2007. The size of the flux conserver, its copper thickness and the ring radius are published. Most other sizes are read off one published drawing, to within 1 or 2 cm. The gas inlets, the insulating break and the power supplies are illustrative.',
    startCut: true, draft: 'SSPX · SPHEROMAK', file: 'sspx-reference.html',
    key: [{ part: 'conserver', row: 'Radius', label: 'Pot radius', num: '0.5', unit: 'm' }, { part: 'loop', row: 'Highest formation current', label: 'Gun current', num: '> 800', unit: 'kA' }, { part: 'plasma', row: 'Highest electron temperature', label: 'Hottest electrons', num: '525', unit: 'eV' }, { part: 'plasma', row: 'How long it keeps its heat', label: 'Keeps heat for', num: '≈ 1', unit: 'ms' }],
    materials: [['copper', 'Copper'], ['tungsten', 'Tungsten layer'], ['steel', 'Inner electrode, ports'], ['steel2', 'Vessel and flanges'], ['bronze', 'Coils'], ['insulator', 'Insulator'], ['gold', 'Posts and modules'], ['teal', 'Formation bank'], ['blue', 'Sustainment bank'], ['drive', 'Electric current'], ['field', 'Magnetic field'], ['open', 'Open field lines'], ['plasma', 'Gas and plasma']],
    levels: [
      { id: 'machine', name: 'Machine', title: 'The machine, 2.1 m across the coils', cmPerUnit: 0.3, floorZ: -318, floorR: 460, home: { az: -68, el: 17 }, note: 'Schematic. The pot size is published; most other sizes are read off one drawing.' },
    ],
  };

  const phase = (id, name, say, tags) => ({ id, level: 'machine', name, say, tags });
  const PHASES = [
    phase('seed', 'Seed', 'Coils make a weak magnetic field that joins the two electrodes.', ['S6']),
    phase('gas', 'Gas', 'A puff of hydrogen fills the space between the electrodes.', ['S3']),
    phase('spark', 'Spark', 'The first bank fires. The gas becomes plasma, and current crosses the gap.', ['S6', 'S3']),
    phase('push', 'Push', 'The current’s own field pushes the plasma down and out of the gun.', ['S6', 'S11']),
    phase('column', 'Kink', 'The plasma fills the pot. A column forms on the axis and bends like a corkscrew.', ['S11', 'S8']),
    phase('ring', 'Ring', 'Field lines break and join again. A closed ring is left: the spheromak.', ['S8']),
    phase('fade', 'Fade', 'A smaller current feeds the edge. The field still fades within milliseconds.', ['S6', 'S10']),
  ];

  const STORY = [
    { title: 'A doughnut that holds itself', text: 'A tokamak needs large coils round its doughnut and a coil through the hole. A spheromak makes most of that field with currents in the plasma itself. That could make a smaller and simpler power plant, if the plasma keeps its heat.', tags: ['S4', 'S11'], show: { phase: 'ring', mode: 'cut', part: 'closed' } },
    { title: 'Why Livermore built it', text: 'Livermore’s own spheromak work had stopped in 1982. In the 1990s, old data from Los Alamos were studied again. They suggested that the core had kept its heat up to ten times better than people thought. Design of SSPX began in 1997, to test this.', tags: ['S11', 'S1'], show: { phase: 'ring', mode: 'cut' } },
    { title: 'A copper pot', text: 'The plasma lives in a copper pot, 1 m wide and half a metre high. Field cannot enter the copper during a short pulse, so the pot shapes and centres the plasma. A thin tungsten layer keeps copper atoms out.', tags: ['S3', 'S10', 'S11'], show: { phase: 'seed', mode: 'cut', part: 'conserver' } },
    { title: 'A gun as wide as the pot', text: 'The gun is two cylinders, one inside the other. Earlier guns were narrow. This one is as wide as the pot, which spreads the current over more metal. The current pushes the plasma down once it is strong enough to stretch the seed field.', tags: ['S3', 'S11', 'S6'], show: { phase: 'push', mode: 'cut', part: 'loop' } },
    { title: 'From twist to ring', text: 'The current runs back up the axis as a column. The column bends, and field lines break and join. The shaking plasma then settles into the calmest shape its twist allows. That shape, the Taylor state, is the doughnut.', tags: ['S6', 'S8'], show: { phase: 'column', mode: 'cut', part: 'loop' } },
    { title: 'From 20 to 525 electronvolts', text: 'The first pulses in 1999 made no plasma at all. The first plasma reached 20 eV. Clean walls, better seed fields and longer pulses raised this to 120, 350 and finally 525 eV. The team called that the hottest spheromak so far.', tags: ['S11', 'S3', 'S6', 'S8'], show: { phase: 'ring', mode: 'cut', part: 'plasma' } },
    { title: 'Building field or keeping heat', text: 'This was the main lesson. Driving the gun harder builds the field, but it shakes the plasma, and heat runs out along broken field lines. The best heat keeping came with a gentler drive, while the field slowly faded. The hottest pulses did have some of the strongest fields. The hard part was to build field and keep heat at the same moment.', tags: ['S10', 'S8'], show: { phase: 'fade', mode: 'cut', part: 'open' } },
    { title: 'A bank in pieces', text: 'From 2006, separate capacitor modules, first fifteen and later thirty, let the team shape the current. A longer first pulse gave a stronger field. Several short pulses built the field up in steps. Each step also cooled the plasma.', tags: ['S7', 'S10', 'S8'], show: { phase: 'seed', mode: 'full', part: 'bank' } },
    { title: 'The end', text: 'The last pulses were fired in September 2007, with a pot made 10 cm higher. Heating with beams of fast atoms had been planned for 2008. The team also proposed a machine twice as large. No source read for this page says why SSPX closed.', tags: ['S10'], show: { phase: 'seed', mode: 'explode' } },
    { title: 'What stayed open', text: 'A power plant would need plasma twenty times hotter, or more, held steady. SSPX did not show a way to build the field and keep the heat at the same time. The SSPX papers cited on this page end in 2008, so later work elsewhere is not covered.', tags: ['S11', 'S10', d], show: { phase: 'ring', mode: 'cut' } },
  ];

  const pt = (id, name, label, year, T, nt, kind, note, at, x = {}) => ({ id, name, label, year, T, nt, kind, note, tags: ['S13'], at, ...x });
  const LAWSON = {
    text: [
      ['The SSPX point is pulse 17524, from 2007: 0.5 keV and 2.2 × 10¹⁷ m⁻³ s.', ['S13', 'S12']],
      ['Its density × time is about 150 times below JET’s, and its plasma is about 37 times colder. Neither magnetic curve reaches as low as 0.5 keV: there, a plasma of deuterium and tritium radiates more than fusion can give back, however dense it is. The dotted curve is for laser fusion and does not apply to SSPX.', ['S13', 'S12', d]],
      ['Two cautions. The ion temperature of this pulse was not measured: it was set equal to the electron temperature. In some cooler pulses the ions were measured: they reached 0.1 to 0.2 keV and followed the electrons closely. The time, 1 ms, rests on the same assumption.', ['S12', 'S8']],
      ['SSPX used hydrogen, not fusion fuel. The point compares the quality of the plasma, not energy that was made. The two magnetic curves are for an ideal plasma: evenly hot, clean, and with all heating absorbed. Real machines need more.', ['S3', 'S12']],
    ],
    points: [
      pt('sspx', 'SSPX, pulse 17524', 'SSPX 2007', 2007, 0.5, 2.2e17, 'magnetic', 'Ion temperature taken from the electrons.', [14, 5, 'start'], { own: true, atSmall: [12, 5, 'start'] }),
      pt('ctx', 'CTX, Los Alamos', 'CTX 1990', 1990, 0.18, 9.0e15, 'magnetic', 'An earlier spheromak.', [12, 5, 'start']),
      pt('iter', 'ITER (planned)', 'ITER (planned)', null, 20, 3.7e20, 'magnetic', 'A projection, not a result.', [-12, 4, 'end'], { projected: true, quiet: true, short: 'ITER plan', atSmall: [12, 4, 'start'] }),
      pt('jet', 'JET, pulse 26087', 'JET', 1991, 18.6, 3.3e19, 'magnetic', 'Tokamak. Peak values. Its best scientific gain was about 0.64, below breakeven (S12).', [0, 24, 'middle'], { atSmall: [0, 21, 'middle'] }),
      pt('w7x', 'W7-X, 20171207.006', 'W7-X', 2017, 3.5, 1.8e19, 'magnetic', 'Stellarator.', [12, 4, 'start']),
      pt('t3', 'T-3', 'T-3', 1969, 0.3, 6.8e16, 'magnetic', 'Early tokamak.', [12, 6, 'start']),
      pt('nif', 'NIF, shot N210808', 'NIF 2021', 2021, 10.9, 1.4e21, 'pulsed', 'Laser fusion. Time is the width of the burn at half its peak.', [12, 4, 'start']),
    ],
  };

  root.MACHINE_DOCS = { MACHINE, PHASES, STORY, LAWSON, SOURCES, GROUPS, PARTS, JOINS, ORDER, SUBMAP, SUBDOCS, GLOSSARY, NOT_DRAWN, VESSEL_VIEW: { label: 'Vacuum vessel', parts: ['vessel'] } };
})(typeof window !== 'undefined' ? window : globalThis);

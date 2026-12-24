// joints.js: the interfaces drawn in the SSPX model, for the Install view. Data only; index.html shows it.
// Each row: id, group, name, kind, [the two sides], tags, and how many places of the model show it (default 1).
// A side is [part, piece, sub-part, number drawn in one place]; 'share' marks a set that several rows divide. A source tag means the source describes the connection;
// 'assumed' means the split is the drawing's own. No joint hardware is public, so none is listed: see the gaps.
(function (root) {
  const SUBMAP = root.MACHINE_DOCS.SUBMAP;
  const KINDS = {
    vacuum: ['Vacuum boundary', [['Seal', 'Seal type, material and replacement rule'], ['Fasteners', 'Number, size, grade and torque'], ['Acceptance', 'Leak test and its limit']]],
    fluid: ['Fluid boundary', [['Seal', 'Seal type and material'], ['Fasteners', 'Number, size, grade and torque'], ['Acceptance', 'Tightness test and its limit']]],
    current: ['Current path', [['Contact', 'Contact surface, pressure and plating'], ['Fasteners', 'Number, size, grade and torque'], ['Acceptance', 'Resistance and voltage tests']]],
    insulation: ['Electrical insulation', [['Fit', 'Clearance and voltage rating'], ['Fasteners', 'Number, size, grade and torque'], ['Acceptance', 'Voltage test and its limit']]],
    mount: ['Mechanical support', [['Support', 'Load path and alignment'], ['Fasteners', 'Number, size, grade and torque']]],
    gas: ['Gas connection', [['Fitting', 'Fitting type and size'], ['Seal', 'Seal type and material'], ['Acceptance', 'Leak test and its limit']]],
    target: ['Target assembly', [['Joining', 'Joining method and material'], ['Fit', 'Clearances and alignment'], ['Acceptance', 'Inspection and leak test']]],
  };
  const ROWS = [
    ['slot-upper', 'shell', 'Slot posts to upper half', 'current', [['slot', 'Slot posts', 'Posts', 32], ['conserver', 'Upper half', 'Copper shell', 1]], ['S8']],
    ['slot-lower', 'shell', 'Slot posts to lower half', 'current', [['slot', 'Slot posts', 'Posts', 32], ['conserver', 'Lower half', 'Copper shell', 1]], ['S8']],
    ['vessel-top', 'shell', 'Top plate to vessel', 'vacuum', [['vessel', 'Vacuum vessel', 'Top plate', 1], ['vessel', 'Vacuum vessel', 'Wall', 1]], ['assumed']],
    ['vessel-ports', 'shell', 'Ports to vessel', 'vacuum', [['vessel', 'Vacuum vessel', 'Ports', 16], ['vessel', 'Vacuum vessel', 'Wall', 1]], ['assumed']],
    ['break-outer', 'gun', 'Insulating break to outer electrode', 'insulation', [['break', 'Insulating break', 'Ring', 1], ['outer', 'Outer electrode', 'Top flange', 1]], ['assumed']],
    ['break-inner', 'gun', 'Insulating break to inner electrode', 'insulation', [['break', 'Insulating break', 'Ring', 1], ['inner', 'Inner electrode', 'Top flange', 1]], ['assumed']],
    ['inner-flange', 'gun', 'Inner electrode to its flange', 'mount', [['inner', 'Inner electrode', 'Top flange', 1], ['inner', 'Inner electrode', 'Electrode', 1]], ['assumed']],
    ['outer-flange', 'gun', 'Outer electrode to its flange', 'mount', [['outer', 'Outer electrode', 'Top flange', 1], ['outer', 'Outer electrode', 'Copper wall', 1]], ['assumed']],
    ['gas-inlets', 'gun', 'Gas inlets to outer electrode', 'gas', [['gas', 'Gas inlets', 'Inlets', 4], ['outer', 'Outer electrode', 'Copper wall', 1]], ['assumed']],
    ['bank-inner', 'gun', 'Bank cables to inner electrode', 'current', [['bank', 'Capacitor banks', 'Cables', 3, 'share'], ['inner', 'Inner electrode', 'Top flange', 1]], ['S6']],
    ['bank-outer', 'gun', 'Bank cables to outer electrode', 'current', [['bank', 'Capacitor banks', 'Cables', 3, 'share'], ['outer', 'Outer electrode', 'Top flange', 1]], ['S6', 'derived']],
    ['support-inner', 'coils', 'Coil support in the inner electrode', 'mount', [['inner', 'Inner electrode', 'Coil support', 1], ['inner', 'Inner electrode', 'Electrode', 1]], ['assumed']],
    ['solenoid-support', 'coils', 'Solenoid on the coil support', 'mount', [['solenoid', 'Solenoid', 'Winding', 1], ['inner', 'Inner electrode', 'Coil support', 1]], ['assumed']],
    ['guncoil-large', 'coils', 'Large gun coil on the coil support', 'mount', [['guncoils', 'Large gun coil', 'Windings', 1], ['inner', 'Inner electrode', 'Coil support', 1]], ['assumed']],
    ['guncoil-small', 'coils', 'Small gun coil on the coil support', 'mount', [['guncoils', 'Small gun coil', 'Windings', 1], ['inner', 'Inner electrode', 'Coil support', 1]], ['assumed']],
  ];
  const JOINTS = ROWS.map(([id, group, name, kind, sides, tags, places = 1]) => ({
    id, group, name, size: KINDS[kind][0], places, tags,
    side: places > 1 ? `Drawn in ${places} places` : 'Drawn in one place',
    show: sides[0].slice(0, 2),
    pieces: sides.map((s) => s.slice(0, 2)),
    ends: [sides[0][2], sides.slice(1).map((s) => s[2]).filter((s, i, a) => a.indexOf(s) === i).join(' and ')],
    note: tags.includes('assumed') ? 'Assumed: the split between these parts is the drawing\'s own.' : 'The source describes this connection. Its joint hardware is not public and is not drawn.',
    kit: sides.map(([part, piece, sub, qty, share]) => ({ doc: SUBMAP[`${part}|${sub}`] || `${part}|${sub}`, from: [part, piece, sub], qty, kind: 'fitted', title: sub, share: !!share })),
    gaps: KINDS[kind][1],
  }));
  root.MACHINE_INSTALL = {
    RELEASE: { status: 'Reference only', rev: 'Study R1', date: '2026-12-24', config: 'SSPX study model',
      statusNote: 'Schematic interfaces. This view lists the places where drawn parts meet, and counts what is drawn. Joint hardware is not public: seals, fasteners, torques and stock wait for the owner. This is not an installation instruction.' },
    GROUPS: [{ id: 'shell', name: 'Shell and vessel', size: 'Flux conserver and vessel' }, { id: 'gun', name: 'Coaxial gun', size: 'Electrodes, break and power' }, { id: 'coils', name: 'Bias coils', size: 'Coils in the inner electrode' }],
    JOINTS,
  };
})(window);

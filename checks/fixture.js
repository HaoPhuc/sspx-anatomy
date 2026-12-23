// fixture.js: what differs from machine to machine. Everything else in these suites reads the page's own data.
const FX = {
  search: ['tungsten', 'conserver'],              // words typed in the search box, and the part they must find
  inspect: 'inner', order: ['Top flange', 'Coil support'], // a part with a take-apart order, and its steps
  awaiting: 'inner',                              // a part with a value that no source gives
  phone: 'conserver',                             // the part the phone link opens
  guide: ['Flux conserver', '0.5 m', 'Not found', 'Reference only'], // text the downloaded guide must hold
  glow: ['plasma', 'ring'],                       // a part drawn as light, and the step of the shot that shows it
};

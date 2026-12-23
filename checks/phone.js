// phone.js: on a small screen the record follows the drawing on one page.
await settle();
const p = document.getElementById('inspPanel'), pr = p.getBoundingClientRect(), r = A.screenRectOf(FX.phone);
ok(A.phone() && pr.top >= document.querySelector('canvas').getBoundingClientRect().bottom - 1 && pr.top < innerHeight, 'the record follows the drawing');
ok(A.iso.part === FX.phone, 'a link opens straight into inspect');
ok(inside(r, freeRect()) && !covers(r).length, `the part is framed ${fmt(r)}`);
const title = document.querySelector('#record h2'), before = JSON.stringify(A.goal);
ok(title && title.getBoundingClientRect().top < innerHeight, 'the title of the record is visible');
p.scrollIntoView(); await settle();
ok(scrollY > 0 && title.getBoundingClientRect().top < innerHeight / 2, 'the whole record can be reached by scrolling');
document.getElementById('toDiagram').click(); await settle();
ok(scrollY === 0 && JSON.stringify(A.goal) === before, 'Diagram returns to the same camera');
return out;

// workspace.js: menus, search, filters, dialogs, thumbnails and the downloaded guide.
await settle();
const by = (id) => document.getElementById(id), click = (id) => by(id).click(), D = A.docs;
ok(document.documentElement.dataset.theme === 'lab' && A.state.cut === !!D.MACHINE.startCut && by('bCut').getAttribute('aria-pressed') === String(A.state.cut) && !A.state.explode, `the page opens ${D.MACHINE.startCut ? 'in the cutaway' : 'assembled'}, in Colour`);
for (const t of ['dark', 'greyscale', 'blueprint']) ok(Object.keys(window.PART_ART?.[t] || {}).length === D.PARTS.length, `every part has ${t} thumbnail art`);
const icon = new Image(); icon.src = document.querySelector('link[rel=icon]').href; let decoded = false;
try { await icon.decode(); decoded = icon.naturalWidth > 0; } catch {}
ok(decoded, 'the tab icon decodes');
const art = (q) => { const e = document.querySelector(q); return e?.getBoundingClientRect().width > 0 && e.getBBox().height > 0; };
for (const t of ['greyscale', 'blueprint', 'dark', 'lab']) {
  click('bLook'); document.querySelector(`#looks button[data-look="${t}"]`).click(); await settle();
  ok(document.documentElement.dataset.theme === t && art('.brand .coil-mark') && art('#inspBody .winding'), `the menu switches to ${t}, with its artwork`);
}
by('tsDocs').onclick();
const guide = await (await fetch(by('tsDocs').href)).text();
ok(FX.guide.every((t) => guide.includes(t)), `the downloaded guide holds the evidence and the gaps (${FX.guide.filter((t) => !guide.includes(t)).join(', ') || 'all'})`);
ok(!/WEST|tokamak PFU|SPM1/.test(guide + document.body.textContent), 'nothing is left of the page this one was built from');
ok(guide.includes(D.LAWSON.points[0].name) && D.STORY.every((s) => guide.includes(s.title)), 'the guide includes the story and the chart values');
for (const id of ['bSettings', 'bHelp', 'tSources']) { click(id); ok(by('dialog').open && by('contents').children.length, `${id} opens`); click('closeDialog'); }
click('bFind'); by('search').value = FX.search[0]; by('search').dispatchEvent(new Event('input'));
ok(document.querySelector(`#list [data-part=${FX.search[1]}]`), `searching "${FX.search[0]}" finds the part`);
by('search').value = ''; by('search').dispatchEvent(new Event('input'));
const g = D.GROUPS.at(-1).id, n = D.PARTS.filter((p) => p.group === g).length;
by('compFilter').value = g; by('compFilter').dispatchEvent(new Event('change'));
ok(document.querySelectorAll('#list [data-part]').length === n, `the group filter shows its ${n} parts`);
by('compFilter').value = by('compFilter').options[0].value; by('compFilter').dispatchEvent(new Event('change'));
const id = A.onLevel()[0], eye = () => document.querySelector(`#list [data-part=${id}] .eye`);
eye().click(); await settle();
ok(A.linkOf().includes(`hide=${id}`) && !A.piecesOf.get(id).some((p) => p.children.some((m) => m.visible)), 'hiding a part changes the model and the link');
eye().click(); await settle();
click('bViews'); document.querySelector('button[data-view=front]').click(); await settle();
ok(A.goal.el === 0 && A.goal.az === -90, 'the views menu sets a front view');
click('bHome'); click('bPanels'); await settle();
ok(!by('openInsp').hidden, 'the panel folds'); click('openInsp'); await settle(); ok(by('openInsp').hidden, 'and opens again');
return out;

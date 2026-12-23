#!/usr/bin/env node
// Transparent renders for the hub. Usage: node hub/render.mjs   (needs Chrome, and Python with Pillow)
// Same idea as fusion-anatomy-hub/scripts/render-devices.mjs: draw the model on an empty background, trim to its
// outline, write WebP. The viewer's own __app.capture() leaves the background empty, so no page code is patched here.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HUB = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HUB, '..');
const { id, shots } = JSON.parse(fs.readFileSync(path.join(HUB, 'shots.json'), 'utf8'));
const raw = fs.mkdtempSync(path.join(os.tmpdir(), `${id}-hub-`));
const steps = [{ js: "__app.setTheme('lab'); __app.setRotate?.(false)" }, { js: shots[0].js }, { wait: 2500 }]; // the glow needs a moment after the first draw
for (const s of shots) steps.push({ js: s.js }, { wait: 500 }, { capture: s.name });
const plan = path.join(raw, 'plan.json');
fs.writeFileSync(plan, JSON.stringify([{ name: 'hub renders', w: 1900, h: 1200, dpr: 2.5, reduced: true, steps }]));
execFileSync(process.execPath, [path.join(ROOT, 'checks/check.mjs'), ROOT, plan, raw], { stdio: 'inherit' });
execFileSync('python', ['-c', `
import os, sys, json
from PIL import Image
raw, out, dev, shots = sys.argv[1], sys.argv[2], sys.argv[3], json.loads(sys.argv[4])
for s in shots:
    im = Image.open(os.path.join(raw, s['name'] + '.png')).convert('RGBA')
    assert im.getpixel((0, 0))[3] == 0, s['name'] + ': the background is not transparent'
    box = im.getchannel('A').point(lambda a: 255 if a > 6 else 0).getbbox()
    assert box[0] > 0 and box[1] > 0 and box[2] < im.width and box[3] < im.height, s['name'] + ': the model touches the frame'
    crop = im.crop(box); w, h = crop.size
    for px in s['widths']:
        dst = os.path.join(out, '%s-%s%s.webp' % (dev, s['name'], '' if px == s['widths'][0] else '-%d' % px))
        crop.resize((px, max(1, round(h * px / w))), Image.LANCZOS).save(dst, 'WEBP', quality=88, method=6)
        print(os.path.basename(dst), px, 'from', w, os.path.getsize(dst) // 1024, 'kB')
`, raw, HUB, id, JSON.stringify(shots)], { stdio: 'inherit' });
fs.rmSync(raw, { recursive: true, force: true });

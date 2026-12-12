import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import design from '../config/design.js';

const root = path.resolve('_site');
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory()
    ? walk(path.join(dir, entry.name)) : path.join(dir, entry.name)))).flat();
}
const pages = (await walk(root)).filter(file => file.endsWith('.html'));
const errors = [];
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const relative = path.relative(root, file);
  if ((html.match(/<h1[ >]/g) || []).length !== 1) errors.push(`${relative}: expected one h1`);
  if (!html.includes('<title>') || !html.includes('name="description"')) errors.push(`${relative}: missing metadata`);
  if (/\{[{%]/.test(html)) errors.push(`${relative}: unrendered template`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${relative}: duplicate IDs`);
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    const url = new URL(href, `https://site.test/${relative}`);
    let target = path.join(root, decodeURIComponent(url.pathname));
    try {
      if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
      const content = await readFile(target, 'utf8');
      if (url.hash && !content.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) errors.push(`${relative}: missing anchor ${href}`);
    } catch { errors.push(`${relative}: broken local link ${href}`); }
  }
}

const themeScript = await readFile('src/assets/theme.js', 'utf8');
for (const saved of [null, 'light', 'dark', 'system', 'invalid', 'blocked']) {
  let mediaChange, selectChange, stored;
  const rootElement = { dataset: { defaultTheme: design.defaultTheme } };
  const control = { hidden: true };
  const select = { value: '', closest: () => control, addEventListener: (_, callback) => { selectChange = callback; } };
  const media = { matches: true, addEventListener: (_, callback) => { mediaChange = callback; } };
  vm.runInNewContext(themeScript, {
    document: { documentElement: rootElement, querySelector: () => select, addEventListener: (_, callback) => callback() },
    window: { matchMedia: () => media },
    localStorage: {
      getItem() { if (saved === 'blocked') throw Error('blocked'); return saved; },
      setItem(_, value) { if (saved === 'blocked') throw Error('blocked'); stored = value; }
    }
  });
  const preference = ['system', 'light', 'dark'].includes(saved) ? saved : design.defaultTheme;
  assert.equal(rootElement.dataset.theme, preference === 'system' ? 'dark' : preference);
  assert.equal(control.hidden, false);
  select.value = 'system'; selectChange(); media.matches = false; mediaChange();
  assert.equal(rootElement.dataset.theme, 'light');
  select.value = 'dark'; selectChange(); mediaChange();
  assert.equal(rootElement.dataset.theme, 'dark');
  if (saved !== 'blocked') assert.equal(stored, 'dark');
}

const luminance = hex => {
  const rgb = hex.replace('#', '').match(/../g).map(n => parseInt(n, 16) / 255)
    .map(n => n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4);
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
};
for (const [name, palette] of Object.entries(design.themes)) {
  for (const foreground of ['text', 'muted', 'accent']) {
    for (const background of ['background', 'surface']) {
      const a = luminance(palette[foreground]), b = luminance(palette[background]);
      const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      if (ratio < 4.5) errors.push(`${name}: ${foreground} on ${background} contrast ${ratio.toFixed(2)} < 4.5`);
    }
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Checked ${pages.length} pages: local links, anchors, metadata, theme behavior, and palette contrast passed.`);

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('homepage retains the explicit mascot placeholder', async () => {
  const page = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.match(page, /MascotSlot/);
});

test('applications page distinguishes current foundations from planned UI', async () => {
  const page = await readFile(new URL('../src/pages/applications.astro', import.meta.url), 'utf8');
  assert.match(page, /Current/);
  assert.match(page, /Work in progress/);
  assert.match(page, /Planned/);
});

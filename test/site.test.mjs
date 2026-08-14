import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('homepage uses the official Kally artwork', async () => {
  const page = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.match(page, /IntegrationIcon\/Kally\.svg/);
  assert.match(page, /GitHubOrgaIcon\/Kally\.png/);
  assert.doesNotMatch(page, /MascotSlot/);
});

test('applications page distinguishes current foundations from planned UI', async () => {
  const page = await readFile(new URL('../src/pages/applications.astro', import.meta.url), 'utf8');
  assert.match(page, /Current/);
  assert.match(page, /Work in progress/);
  assert.match(page, /Planned/);
});

test('site links visitors to the Kally versioned manual', async () => {
  const [config, header] = await Promise.all([
    readFile(new URL('../src/config.ts', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/Header.astro', import.meta.url), 'utf8'),
  ]);
  assert.match(config, /documentationVersion: 'Kally 0\.14'/);
  assert.match(header, /Docs: \{site\.documentationVersion\}/);
});

test('language and editor pages publish lint and VS Code media honestly', async () => {
  const [language, editor] = await Promise.all([
    readFile(new URL('../src/pages/language.astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/editor.astro', import.meta.url), 'utf8'),
  ]);
  assert.match(language, /kalcite lint FILE\.klc/);
  assert.match(language, /lint-native-escape\.svg/);
  assert.match(editor, /vscode-kalcite-preview\.svg/);
  assert.match(editor, /vscode-kalcite-preview\.mp4/);
  assert.match(editor, /not.*live LSP diagnostics/i);
});

test('site positions NumWorks as a reference implementation, not the product identity', async () => {
  const [home, platforms] = await Promise.all([
    readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/platforms.astro', import.meta.url), 'utf8'),
  ]);
  assert.match(home, /Native targets, with explicit delivery status/);
  assert.match(platforms, /Constrained hardware reference: NumWorks/);
  assert.doesNotMatch(home, /from a NumWorks calculator/);
});

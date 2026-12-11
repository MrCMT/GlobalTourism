import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('primary public visitor journeys have canonical route entries', async () => {
  const routes = await read('src/AppRoutes.tsx');
  for (const path of [
    '/', '/discover', '/experience', '/calendar', '/attend', '/book',
    '/culture', '/business', '/travel', '/media', '/partners',
  ]) {
    assert.ok(routes.includes(`path="${path}"`), `Missing route: ${path}`);
  }
});

test('legacy explorer URL redirects to the single canonical migration route', async () => {
  const routes = await read('src/AppRoutes.tsx');
  assert.match(routes, /path="\/explore"\s+element={<Navigate to="\/migration" replace \/>}/);
  assert.match(routes, /path="\/migration"\s+element={<ExplorePage \/>}/);
});

test('the annual migration phase timeline has one detailed page owner', async () => {
  const explorer = await read('src/pages/ExplorePage.tsx');
  const cycle = await read('src/pages/intelligence/CyclePage.tsx');
  assert.doesNotMatch(explorer, /MIGRATION_PHASES\.map/);
  assert.match(explorer, /to="\/intelligence\/cycle"/);
  assert.match(cycle, /MIGRATION_PHASES\.map/);
});

test('primary navigation does not repeat founding story or contact menu entries', async () => {
  const navigation = await read('src/components/navigation/Navigation.tsx');
  assert.equal((navigation.match(/label: 'Founding Story'/g) ?? []).length, 0);
  assert.equal((navigation.match(/label: 'Our Founding Story'/g) ?? []).length, 1);
  assert.equal((navigation.match(/label: 'Contact'/g) ?? []).length, 1);
});

test('unreferenced placeholder and unmounted welcome components are retired', async () => {
  for (const path of [
    'src/pages/PlaceholderPage.tsx',
    'src/components/common/SiteWelcome.tsx',
    'src/components/common/FireworksReveal.tsx',
    'src/components/common/RequireAuth.tsx',
  ]) {
    await assert.rejects(access(new URL(`../${path}`, import.meta.url)));
  }
});

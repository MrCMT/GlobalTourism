import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('primary public visitor journeys have canonical route entries', async () => {
  const routes = await read('src/AppRoutes.tsx');
  for (const path of [
    '/', '/africa-spectacle', '/countries', '/countries/:countrySlug', '/countries/kenya/places',
    '/countries/kenya/culture', '/countries/kenya/business', '/countries/kenya/travel',
    '/countries/kenya/living-planet/great-migration', '/editions', '/editions/kenya-2027',
    '/editions/kenya-2027/calendar', '/editions/kenya-2027/attend',
    '/editions/kenya-2027/register', '/stories', '/media', '/motherland',
    '/participate', '/participate/partners',
  ]) {
    assert.ok(routes.includes(`path="${path}"`), `Missing route: ${path}`);
  }
});

test('legacy Kenya and event URLs redirect to canonical country and edition routes', async () => {
  const routes = await read('src/AppRoutes.tsx');
  assert.ok(routes.includes('path="/discover" element={<Navigate to="/countries/kenya" replace />}'));
  assert.ok(routes.includes('path="/experience" element={<Navigate to="/editions/kenya-2027" replace />}'));
  assert.ok(routes.includes('path="/calendar" element={<Navigate to="/editions/kenya-2027/calendar" replace />}'));
  assert.ok(routes.includes('path="/migration" element={<Navigate to="/countries/kenya/living-planet/great-migration" replace />}'));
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
  assert.equal((navigation.match(/label: 'Founding Declaration'/g) ?? []).length, 1);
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

test('homepage and visual stories share one canonical source for repeated story media', async () => {
  const [home, visualStories, shared] = await Promise.all([
    read('src/pages/HomePage.tsx'),
    read('src/pages/VisualStoriesPage.tsx'),
    read('src/data/visual-stories.ts'),
  ]);
  for (const key of ['maraRiver', 'victoriaFalls', 'elephant', 'sunrise', 'dianiCoast']) {
    assert.ok(home.includes(`SHARED_VISUAL_STORIES.${key}`), `Homepage is missing shared story ${key}`);
    assert.ok(visualStories.includes(`SHARED_VISUAL_STORIES.${key}`), `Visual Stories is missing shared story ${key}`);
  }
  for (const imageId of ['Maasai_Mara_Wildebeest_Migrations.jpg', 'Victoria_Falls_Image.jpg', 'photo-1745526180300', 'photo-1756475471671', 'photo-1691161510065']) {
    assert.ok(shared.includes(imageId), `Canonical story media is missing ${imageId}`);
    assert.ok(!home.includes(imageId), `Homepage duplicates shared media ${imageId}`);
    assert.ok(!visualStories.includes(imageId), `Visual Stories duplicates shared media ${imageId}`);
  }
});

test('Kenya Experience and calendar share one proposed day framework', async () => {
  const [data, experience, calendar] = await Promise.all([
    read('src/data/kenya-experience.ts'),
    read('src/pages/ExperiencePages.tsx'),
    read('src/pages/EventCalendarPage.tsx'),
  ]);
  assert.match(experience, /KENYA_EXPERIENCE_DAYS\.map/);
  assert.match(calendar, /KENYA_EXPERIENCE_DAYS\.map/);
  assert.doesNotMatch(experience, /const DAYS = \[/);
  assert.doesNotMatch(calendar, /const EVENT_DAYS = \[/);
  for (const date of ['Friday · 23 July 2027', 'Saturday · 24 July 2027', 'Sunday · 25 July 2027']) {
    assert.ok(data.includes(date));
  }
});


test('the institutional navigation exposes the country catalogue and continuous global calendar', async () => {
  const [navigation, countryData, calendar] = await Promise.all([
    read('src/components/navigation/Navigation.tsx'),
    read('src/data/african-countries.ts'),
    read('src/pages/GlobalCalendarPage.tsx'),
  ]);
  assert.match(navigation, /African Countries/);
  assert.match(navigation, /THE KENYA EXPERIENCE 2027/);
  assert.match(navigation, /Stories & Media/);
  assert.doesNotMatch(navigation, /Kenya Destinations/);
  assert.match(navigation, /Global Calendar/);
  assert.match(navigation, /Discover Africa/);
  assert.match(navigation, /Countries/);
  assert.match(navigation, /Editions & Events/);
  assert.match(navigation, /Stories & Media/);
  assert.match(navigation, /Participate/);
  assert.doesNotMatch(navigation, /Kenya Destinations/);
  const countryCodes = [...countryData.matchAll(/code: '([A-Z]{2})'/g)].map((match) => match[1]);
  assert.equal(countryCodes.length, 54, 'The working index must include 54 countries');
  assert.equal(new Set(countryCodes).size, 54, 'Country codes must be unique');
  for (const region of ['Northern Africa', 'Western Africa', 'Central Africa', 'Eastern Africa', 'Southern Africa']) {
    assert.ok(countryData.includes(region), `Country data is missing ${region}`);
  }
  for (const month of ['July', 'August', 'September', 'October', 'November', 'December']) {
    assert.ok(calendar.includes(`month: '${month}'`), `Global calendar is missing ${month}`);
  }
  assert.match(calendar, /January–June/);
});


test('homepage discovery controls expose country and edition selection', async () => {
  const hero = await read('src/components/common/EventHero.tsx');
  const countryData = await read('src/data/african-countries.ts');
  assert.match(hero, /Choose a country/);
  assert.match(hero, /Find an edition or event/);
  assert.match(hero, /AFRICAN_COUNTRIES\.map/);
  assert.match(hero, /\/editions\/kenya-2027/);
  const codes = [...countryData.matchAll(/code: '([A-Z]{2})'/g)].map(match => match[1]);
  assert.equal(codes.length, 54);
  assert.equal(new Set(codes).size, 54);
});

test('canonical routes keep the institution, country profile and Kenya edition separate', async () => {
  const routes = await read('src/AppRoutes.tsx');
  assert.match(routes, /path="\/africa-spectacle"/);
  assert.match(routes, /path="\/countries\/:[A-Za-z]+"/);
  assert.match(routes, /path="\/editions\/kenya-2027"/);
  assert.match(routes, /path="\/editions\/kenya-2027\/calendar"/);
  assert.match(routes, /path="\/countries\/kenya\/living-planet\/great-migration"/);
});


test('Kenya edition pages use the approved edition and signature-presentation names', async () => {
  const experience = await read('src/pages/ExperiencePages.tsx');
  assert.match(experience, /title="THE KENYA EXPERIENCE"/);
  assert.match(experience, /THE KENYA MOMENT/);
  assert.doesNotMatch(experience, /THE GRAND SPECTACLE/);
});


test('Discover Africa theme links resolve to stable institutional section anchors', async () => {
  const [navigation, institution] = await Promise.all([
    read('src/components/navigation/Navigation.tsx'),
    read('src/pages/AfricaSpectaclePage.tsx'),
  ]);
  for (const id of ['living-planet', 'people-civilisations', 'discovery-experience', 'human-excellence-innovation']) {
    assert.ok(navigation.includes(`#discover-${id}`), `Navigation is missing the ${id} theme link`);
  }
  assert.match(institution, /id=\{`discover-\$\{item\.id\}`\}/);
  assert.match(navigation, /African Countries/);
  assert.match(navigation, /to: '\/countries'/);
});

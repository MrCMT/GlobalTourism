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
    '/editions/kenya-2027/calendar', '/editions/kenya-2027/attend', '/editions/kenya-2027/tickets',
    '/editions/kenya-2027/register', '/stories', '/media', '/motherland',
    '/participate', '/participate/partners', '/host-nations',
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
  assert.equal((navigation.match(/label: 'Founding Declaration'/g) ?? []).length, 0);
  assert.equal((navigation.match(/label: 'About the institution'/g) ?? []).length, 0);
  assert.equal((navigation.match(/label: 'Contact'/g) ?? []).length, 0);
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
    assert.ok(visualStories.includes(`SHARED_VISUAL_STORIES.${key}`), `Watch is missing shared story ${key}`);
  }
  assert.match(home, /The Great Migration/);
  assert.match(home, /Discover Africa/);
  assert.match(visualStories, /watch-cleared-public-media/);
  assert.match(visualStories, /rights_status', 'cleared'/);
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
  for (const label of ['Kenya 2027', 'Discover Africa', 'The Global Calendar', 'MOTHERLAND', 'Take part']) {
    assert.ok(navigation.includes(`label: '${label}'`), `Primary navigation is missing ${label}`);
  }
  assert.match(navigation, /Explore African countries/);
  assert.match(navigation, /The Kenya Experience/);
  assert.match(navigation, /Global editions calendar/);
  assert.match(navigation, /Media & live experience/);
  assert.match(navigation, /Host nations & bids/);
  assert.match(navigation, /The World Chooses/);
  assert.doesNotMatch(navigation, /Kenya Destinations/);
  const countryCodes = [...countryData.matchAll(/code: '([A-Z]{2})'/g)].map((match) => match[1]);
  assert.equal(countryCodes.length, 55, 'The working index must include all 55 African Union member states');
  assert.equal(new Set(countryCodes).size, 55, 'Country codes must be unique');
  for (const region of ['Northern Africa', 'Western Africa', 'Central Africa', 'Eastern Africa', 'Southern Africa']) {
    assert.ok(countryData.includes(region), `Country data is missing ${region}`);
  }
  for (const month of ['July', 'August', 'September', 'October', 'November', 'December']) {
    assert.ok(calendar.includes(`month: '${month}'`), `Global calendar is missing ${month}`);
  }
  assert.match(calendar, /January–June/);
});


test('homepage uses the proposal spotlight and the country discovery filters', async () => {
  const [hero, home] = await Promise.all([
    read('src/components/common/EventHero.tsx'),
    read('src/pages/HomePage.tsx'),
  ]);
  assert.match(hero, /EVENT_START/);
  assert.match(hero, /setInterval/);
  assert.match(hero, /The Kenya Experience/);
  assert.match(hero, /Days to go/);
  assert.match(hero, /Explore the Kenya Experience/);
  assert.match(hero, /openGatewayPanel\('travel'\)/);
  assert.match(home, /Filter countries by region/);
  assert.match(home, /country\.slug/);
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
  assert.match(experience, /THE WORLD COMES TO/);
  assert.match(experience, /WITNESS KENYA/);
  assert.match(experience, /THE KENYA MOMENT/);
  assert.doesNotMatch(experience, /THE GRAND SPECTACLE/);
});


test('Explore Africa uses a compact country master-detail explorer with regional and content filters', async () => {
  const [navigation, countries] = await Promise.all([
    read('src/components/navigation/Navigation.tsx'),
    read('src/pages/CountriesPage.tsx'),
  ]);
  assert.match(navigation, /Discover Africa/);
  assert.match(navigation, /to: '\/countries'/);
  assert.match(countries, /Africa, in all its national stories/);
  assert.match(countries, /Filter countries by region/);
  assert.match(countries, /Find a country, country code or region/);
  assert.match(countries, /All country records/);
  assert.match(countries, /Published profiles/);
  assert.match(countries, /aria-label="Country collection"/);
  assert.match(countries, /Explore by region/);
  assert.match(countries, /Choose a region/);
  assert.match(countries, /regionalCountries(?:\.slice\(0,\s*4\))?\.map/);
  assert.match(countries, /CountryFlagMap/);
  assert.match(countries, /Find a country, country code or region/);
  assert.match(countries, /Filter by content/);
  assert.match(countries, /activeRegion === 'All Africa' && !searchTerm\.trim\(\) && contentFilter === 'all'/);
  assert.match(countries, /filteredCountries\.find\(country => country\.code === selectedCode\)/);
  assert.match(countries, /aria-label="Selected country information"/);
  assert.match(countries, /selectedCountry\.slug/);
  assert.match(countries, /xl:sticky/);
  assert.doesNotMatch(countries, /country-drawer-title|Quick country view/);
});

test('canonical country foundation migration seeds 54 African countries and preserves international country references', async () => {
  const migration = await read('supabase/migrations/20261216184150_create_canonical_country_foundation.sql');
  const africanInsert = migration.split('insert into public.countries')[1]?.split('on conflict')[0] ?? '';
  const codes = [...africanInsert.matchAll(/^  \('([A-Z]{2})',/gm)].map(match => match[1]);
  assert.equal(codes.length, 59, 'The country master seeds 54 African and five existing international country codes');
  assert.equal(new Set(codes).size, 59, 'Country codes must be unique');
  assert.match(migration, /create table public\.countries/);
  assert.match(migration, /create table public\.country_profiles/);
  assert.match(migration, /create table public\.country_profile_sections/);
  assert.match(migration, /references public\.africa_regions\(code\)/);
  assert.match(migration, /grant select on public\.countries to anon, authenticated/);
  assert.match(migration, /enable row level security/);
  assert.match(migration, /foreign key \(country_code\) references public\.countries\(code\)/);
});

test('country index, country profiles and homepage selector use the canonical country hooks', async () => {
  const [index, profile, home, service, hooks] = await Promise.all([
    read('src/pages/CountriesPage.tsx'),
    read('src/pages/CountryProfilePage.tsx'),
    read('src/pages/HomePage.tsx'),
    read('src/services/countries/countries.service.ts'),
    read('src/hooks/useAfricanCountries.ts'),
  ]);
  assert.match(index, /useAfricanCountries/);
  assert.match(index, /from\('country_profiles'\)/);
  assert.match(index, /eq\('publication_status', 'published'\)/);
  assert.match(index, /country\.code/);
  assert.doesNotMatch(index, /AFRICAN_COUNTRIES/);
  assert.match(profile, /useAfricanCountry/);
  assert.match(profile, /usePublishedCountryProfile/);
  assert.match(profile, /usePublishedCountrySections/);
  assert.doesNotMatch(profile, /AFRICAN_COUNTRIES/);
  assert.match(home, /useAfricanCountries/);
  assert.match(service, /from\('countries'\)/);
  assert.match(service, /from\('country_profiles'\)/);
  assert.match(service, /from\('country_profile_sections'\)/);
  assert.match(hooks, /getAfricanCountries/);
});


test('canonical country foreign keys have supporting indexes', async () => {
  const migration = await read('supabase/migrations/20261216184307_index_canonical_country_foreign_keys.sql');
  for (const table of ['africa_spectacle_host_cycles', 'countries', 'country_story_collections', 'destination_vote_options', 'ecosystem_regions', 'migration_experience_guides', 'organisations', 'profiles', 'public_intake_applications', 'registration_participants', 'registrations']) {
    assert.match(migration, new RegExp('on public\\.' + table + ' \\(country_code|region_code\\)'));
  }
});


test('Kenya permanent country profile content is database-managed and its links are rendered safely', async () => {
  const [migration, profile, service] = await Promise.all([
    read('supabase/migrations/20261216190446_seed_kenya_country_profile_sections.sql'),
    read('src/pages/CountryProfilePage.tsx'),
    read('src/services/countries/countries.service.ts'),
  ]);
  assert.match(migration, /insert into public\.country_profiles/);
  assert.match(migration, /'KE', 'living-planet'/);
  for (const key of [
    'living-planet',
    'people-civilisations',
    'culture-creativity',
    'places-journeys',
    'business-enterprise',
    'institutions-opportunities',
  ]) {
    assert.ok(migration.includes(key), `Kenya profile seed is missing ${key}`);
  }
  assert.match(profile, /getCountrySectionLinks\(section\.content\)/);
  assert.match(profile, /links\.map\(link =>/);
  assert.match(profile, /!candidate\.to\.startsWith\('\/\/'\)/);
  assert.match(profile, /THE KENYA EXPERIENCE 2027/);
  assert.match(service, /from\('country_profile_sections'\)/);
});


test('Batch 2 edition foundation links one canonical host cycle to one time-bound edition', async () => {
  const [linkMigration, publicPolicyMigration, publicGrantMigration, calendar] = await Promise.all([
    read('supabase/migrations/20261216191945_link_host_cycles_to_editions.sql'),
    read('supabase/migrations/20261216192023_expose_public_host_cycle_editions.sql'),
    read('supabase/migrations/20261216192120_grant_public_select_editions.sql'),
    read('src/pages/GlobalCalendarPage.tsx'),
  ]);
  assert.match(linkMigration, /add column if not exists host_cycle_id uuid/);
  assert.match(linkMigration, /references public\.africa_spectacle_host_cycles\(id\)/);
  assert.match(linkMigration, /create unique index if not exists editions_host_cycle_id_unique/);
  assert.match(linkMigration, /hc\.country_code = 'KE'/);
  assert.match(linkMigration, /e\.edition_year = 2027/);
  assert.match(publicPolicyMigration, /hc\.is_public = true/);
  assert.match(publicPolicyMigration, /status = any \(array\['open','live','completed'\]/);
  assert.match(publicGrantMigration, /grant select on public\.editions to anon, authenticated/);
  assert.match(calendar, /edition:editions!editions_host_cycle_id_fkey/);
  assert.match(calendar, /host\.edition\?\.length && host\.country_code === 'KE'/);
});


test('gateway actions preserve the date strip and expose the proposal pop-ups and travel drawer', async () => {
  const [strip, navigation, layout, panels] = await Promise.all([
    read('src/components/common/TopAnnouncementStrip.tsx'),
    read('src/components/navigation/Navigation.tsx'),
    read('src/components/layout/Layout.tsx'),
    read('src/components/common/GatewayPanels.tsx'),
  ]);
  assert.match(strip, /23–25 July 2027 · THE KENYA EXPERIENCE/);
  assert.match(strip, /LanguageSelector compact/);
  assert.match(navigation, /openGatewayPanel\('attend'\)/);
  assert.match(navigation, /openGatewayPanel\('travel'\)/);
  assert.match(navigation, /openGatewayPanel\('participate'\)/);
  assert.match(layout, /<GatewayPanels \/>/);
  assert.match(panels, /Attend the Kenya Experience/);
  assert.match(panels, /role="dialog"/);
  assert.match(panels, /role="dialog"/);
  for (const route of ['/host/bid', '/vote/next-africa-destination', '/participate/partners', '/media']) {
    assert.ok(panels.includes(route), `Participation popup is missing ${route}`);
  }
});

test('MOTHERLAND and Watch retain distinct editorial treatment and cleared-media controls', async () => {
  const [motherland, watch] = await Promise.all([
    read('src/pages/MotherlandPage.tsx'),
    read('src/pages/VisualStoriesPage.tsx'),
  ]);
  assert.match(motherland, /bg-\[#090e0a\]/);
  assert.match(motherland, /bg-\[#e9e0ce\]/);
  assert.match(motherland, /#ebaFA4/i);
  assert.match(motherland, /const chapters = \[/);
  assert.match(watch, /watch-cleared-public-media/);
  assert.match(watch, /rights_status', 'cleared'/);
  assert.match(watch, /<video/);
  assert.match(watch, /Filter media/);
  assert.match(watch, /No live broadcast is implied/);
});


test('Kenya 2027 programme and ticket pages never promote draft activities or inactive prices', async () => {
  const [programme, tickets, booking, routes, experience] = await Promise.all([
    read('src/pages/EventCalendarPage.tsx'),
    read('src/components/common/TicketPanel.tsx'),
    read('src/pages/EventBookingPage.tsx'),
    read('src/AppRoutes.tsx'),
    read('src/pages/ExperiencePages.tsx'),
  ]);
  assert.match(programme, /from\('programme_activities'\)/);
  assert.match(programme, /\.eq\('edition_id', edition\.data!\.id\)/);
  assert.match(programme, /\.eq\('publication_status', 'published'\)/);
  assert.match(programme, /KENYA_EXPERIENCE_DAYS/);
  assert.match(programme, /Africa\/Nairobi/);
  assert.match(programme, /Proposed concepts and draft activities are intentionally not displayed/);
  assert.match(experience, /kenya-2027-published-programme/);
  assert.match(experience, /\.eq\('edition_id', edition\.data!\.id\)/);
  assert.match(tickets, /from\('registration_types'\)/);
  assert.match(tickets, /\.eq\('edition_id', edition\.data!\.id\)/);
  assert.match(tickets, /\.eq\('active', true\)/);
  assert.match(tickets, /Ticket sales are not yet open/);
  assert.doesNotMatch(tickets, /100,000|50,000|15,000/);
  assert.match(booking, /KENYA_EXPERIENCE_DAYS/);
  assert.match(booking, /THE KENYA MOMENT/);
  assert.doesNotMatch(booking, /THE GRAND SPECTACLE/);
  assert.match(routes, /\/editions\/kenya-2027\/tickets/);
});

test('host nations register publishes only public records and keeps public voting advisory', async () => {
  const [host, routes, navigation] = await Promise.all([
    read('src/pages/HostNationsPage.tsx'),
    read('src/AppRoutes.tsx'),
    read('src/components/navigation/Navigation.tsx'),
  ]);
  assert.match(host, /from\('africa_spectacle_host_cycles'\)/);
  assert.match(host, /\.eq\('is_public', true\)/);
  assert.match(host, /Public voting is advisory/i);
  assert.match(host, /Only a representative formally authorised/);
  assert.match(routes, /\/host-nations/);
  assert.match(navigation, /The Global Calendar/);
  assert.ok(navigation.indexOf("label: 'Discover Africa'") < navigation.indexOf("label: 'Kenya 2027'"));
  assert.match(navigation, /Host nations & bids/);
});

test('broadcast and investment pages distinguish plans from approved offers', async () => {
  const [pages, media, editionMedia, routes] = await Promise.all([
    read('src/pages/ExperiencePages.tsx'),
    read('src/pages/VisualStoriesPage.tsx'),
    read('src/pages/KenyaEditionMediaPage.tsx'),
    read('src/AppRoutes.tsx'),
  ]);
  assert.match(editionMedia, /30-minute global flagship programme/);
  assert.match(editionMedia, /There is no public live player, stream URL/);
  assert.match(pages, /does not claim endorsement, sponsorship or partnership/);
  assert.match(pages, /No sponsorship packages are currently published/);
  assert.match(media, /rights_status', 'cleared'/);
  assert.match(routes, /\/editions\/kenya-2027\/media/);
});


test('attendance intake stores an unpriced request and protects the staff review queue', async () => {
  const [edge, admin, migration, routes, booking, env] = await Promise.all([
    read('supabase/functions/event-booking-intake/index.ts'),
    read('src/pages/AdminEventBookingsPage.tsx'),
    read('supabase/migrations/20261219190000_make_attendance_intake_fee_neutral.sql'),
    read('src/AppRoutes.tsx'),
    read('src/pages/EventBookingPage.tsx'),
    read('.env.example'),
  ]);
  assert.match(edge, /AS-KE27-/);
  assert.match(edge, /status: "received"/);
  assert.match(edge, /attendance_interest:/);
  assert.match(edge, /No ticket price has been approved or collected/);
  assert.doesNotMatch(edge, /adultPrice|childPrice|totalAmount|total_amount_kes|adult_price_per_day_kes|child_price_per_day_kes/);
  assert.doesNotMatch(edge, /^\s+attendee_count: attendeeCount,/m);
  assert.match(migration, /adult_price_per_day_kes drop not null/);
  assert.match(migration, /child_price_per_day_kes drop not null/);
  assert.match(migration, /total_amount_kes drop not null/);
  assert.match(migration, /private\.has_role/);
  assert.match(migration, /grant select \(/);
  assert.match(admin, /from\('event_booking_requests'\)/);
  assert.match(admin, /STAFF_ROLES/);
  assert.match(admin, /update\(\{ status \}\)/);
  assert.doesNotMatch(admin, /total_amount_kes|payment_reference|adult_price_per_day_kes/);
  assert.match(routes, /\/admin\/event-bookings/);
  assert.match(booking, /const attendanceIntakeEnabled: boolean = false/);
  assert.match(booking, /Attendance requests are not open yet/);
  assert.doesNotMatch(env, /VITE_EVENT_ATTENDANCE_INTAKE_ENABLED|VITE_MAP_STYLE_URL|VITE_MIGRATION_HERO_VIDEO_URL/);
});


test('the platform-wide frozen design rule removes all eyebrow labels from public page components', async () => {
  const files = [
    'src/components/common/PageHeader.tsx',
    'src/pages/PolicyPages.tsx',
    'src/pages/ExperiencePages.tsx',
    'src/pages/HomePage.tsx',
    'src/pages/intelligence/CyclePage.tsx',
    'src/pages/intelligence/BulletinsPage.tsx',
    'src/pages/intelligence/SpeciesPage.tsx',
    'src/pages/intelligence/EvidencePage.tsx',
    'src/pages/intelligence/HabitatsThreatsPage.tsx',
    'src/pages/intelligence/IntelligenceHubPage.tsx',
    'src/pages/observations/MyObservationsPage.tsx',
    'src/pages/observations/ObservationsPage.tsx',
    'src/pages/observations/SubmitObservationPage.tsx',
    'src/index.css',
  ];
  const sources = await Promise.all(files.map(read));
  for (const [index, source] of sources.entries()) {
    assert.doesNotMatch(source, /eyebrow|spectacle-eyebrow/i, `Eyebrow label remains in ${files[index]}`);
  }
});


test('all non-Kenyan country profiles use the Kenya-aligned universal profile structure without visible map-source credits', async () => {
  const [profile, template] = await Promise.all([
    read('src/pages/CountryProfilePage.tsx'),
    read('src/pages/CountryProfileTemplate.tsx'),
  ]);
  assert.match(profile, /CountryProfileTemplate/);
  assert.doesNotMatch(profile, /Map source|flag_map_source_url/);
  assert.match(template, /Explore the Country/);
  assert.match(template, /Featured Destinations/);
  assert.match(template, /National Edition/);
  assert.match(template, /Plan Your Travel/);
  assert.match(template, /at a Glance/);
  assert.match(template, /Social Media/);
  assert.doesNotMatch(template, /Map source|flag_map_source_url/);
});

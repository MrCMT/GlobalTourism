import type { AuthChangeEvent, Session, SupabaseClient, User } from '@supabase/supabase-js';

type Row = Record<string, unknown>;

const SEED_SPECIES: Row[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    common_name: 'Blue wildebeest',
    scientific_name: 'Connochaetes taurinus',
    category: 'migratory-herd',
    summary:
      'The engine of the Great Migration. Blue wildebeest move in vast herds across the Serengeti–Mara ecosystem in pursuit of rain-fresh grass, their grazing shaping the plains for everything that follows.',
    migration_role:
      'The migration is, at its core, the movement of the wildebeest population; zebra and gazelle follow in loose association.',
    population_note:
      'Roughly 1.3 million animals in the Serengeti ecosystem per recent aerial survey reporting.',
    population_source:
      'Tanzania Wildlife Research Institute / Serengeti aerial survey programmes (approximate figure).',
    sort_order: 10,
    is_published: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111112',
    common_name: 'Plains zebra',
    scientific_name: 'Equus quagga',
    category: 'migratory-herd',
    summary:
      'Zebra travel alongside — and often ahead of — wildebeest herds. They graze the tougher upper growth of the sward, which improves access to the shorter, more nutritious shoots for the wildebeest behind them.',
    migration_role:
      'A leading component of the migration columns; the two species graze in complementary ways rather than competing.',
    population_note:
      'Common within the Serengeti–Mara ecosystem; migration herds number in the hundreds of thousands.',
    population_source: 'General ecological literature on Serengeti ungulate ecology.',
    sort_order: 20,
    is_published: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111113',
    common_name: "Thomson's gazelle",
    scientific_name: 'Eudorcas thomsonii',
    category: 'migratory-herd',
    summary:
      "Small, fast and abundant, Thomson's gazelles follow the major herds, feeding on the short regrowth that emerges after wildebeest grazing.",
    migration_role:
      'Trailing participant in the migration, specialising on the post-grazing green flush.',
    population_note:
      'Abundant resident of the Serengeti short-grass plains; precise migratory counts are not published annually.',
    population_source:
      'General ecological literature; no single recurring survey figure is cited here.',
    sort_order: 30,
    is_published: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111114',
    common_name: 'African lion',
    scientific_name: 'Panthera leo',
    category: 'predator',
    summary:
      "The Serengeti–Mara holds one of Africa's most studied lion populations, resident along the migration's route so that prey availability stays high across the seasons.",
    migration_role:
      "Resident predator whose prey base is sustained by the migration's seasonal abundance.",
    population_note:
      'Serengeti lion population estimates in the low thousands; the population has been the subject of long-term study since the 1960s.',
    population_source:
      'Serengeti Lion Project long-term monitoring (long-running research programme).',
    sort_order: 40,
    is_published: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111115',
    common_name: 'Cheetah',
    scientific_name: 'Acinonyx jubatus',
    category: 'predator',
    summary:
      'Cheetah favour the open plains where gazelle congregate. They range widely, and mothers with cubs avoid the heavier tourism circuits of the central Serengeti.',
    migration_role:
      'Predator of the open short-grass plains, closely tied to gazelle distribution.',
    population_note:
      'Population in the ecosystem is modest relative to lions; reliable regional figures vary between studies.',
    population_source:
      'Published cheetah ecology studies of the Serengeti; no single authoritative census is cited here.',
    sort_order: 50,
    is_published: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111116',
    common_name: 'Nile crocodile',
    scientific_name: 'Crocodylus niloticus',
    category: 'resident',
    summary:
      "The Mara and Grumeti rivers hold some of Africa's largest crocodiles, whose presence is inseparable from the river-crossing phases of the migration.",
    migration_role:
      'Defining agent of the river-crossing drama; an ambush predator waiting at known crossing points.',
    population_note:
      'Population densities vary by river section; no reliable ecosystem-wide census exists.',
    population_source:
      'General herpetological literature; no single recurring survey figure is cited here.',
    sort_order: 60,
    is_published: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111117',
    common_name: 'Maasai giraffe',
    scientific_name: 'Giraffa tippelskirchi',
    category: 'resident',
    summary:
      'Giraffe do not migrate with the herds, but they are part of the same landscape — browsing acacia and other trees across the ecosystem year-round.',
    migration_role:
      "Resident browser of the savannah woodlands that frame the migration's route.",
    population_note:
      'Population trends have been monitored; giraffe numbers across East Africa have declined substantially over recent decades.',
    population_source:
      'Giraffe conservation assessments (e.g. Giraffe Conservation Foundation reporting).',
    sort_order: 70,
    is_published: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111118',
    common_name: 'African elephant',
    scientific_name: 'Loxodonta africana',
    category: 'resident',
    summary:
      "Elephants shape the migration's landscape itself: they open woodland, maintain pathways, and their impact on vegetation structure affects the grasslands the herds depend on.",
    migration_role:
      'Ecosystem engineer whose influence on habitat structure indirectly underwrites the migration.',
    population_note:
      'Elephant populations in the Serengeti–Mara have been surveyed repeatedly; trends differ between the Kenyan and Tanzanian portions of the ecosystem.',
    population_source: 'MIKE Programme / national wildlife censuses (various years).',
    sort_order: 80,
    is_published: true,
  },
];

const SEED_HABITATS_THREATS: Row[] = [
  {
    id: '22222222-2222-2222-2222-222222222221',
    kind: 'habitat',
    name: 'Southern short-grass plains',
    region: 'Southern Serengeti / Ndutu, Tanzania',
    summary:
      'The calving grounds. Short nutritious grasses on volcanic soils support the mass calving of January–March, and the open plains give wildebeest sightlines against predators.',
    evidence_note:
      "Long-term grazing ecology research confirms the plains' short grasses as the calving engine of the migration.",
    source_attribution: 'Serengeti grazing ecology literature (McNaughton and successors).',
    sort_order: 10,
    is_published: true,
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    kind: 'habitat',
    name: 'Western corridor & Grumeti',
    region: 'Western Serengeti, Tanzania',
    summary:
      "A narrow woodland-and-river corridor the herds funnel through in the dry season, where the Grumeti River's crossings and local grazing become decisive bottlenecks.",
    evidence_note:
      "Migration route mapping across decades of monitoring shows the corridor's consistency as a dry-season refuge.",
    source_attribution: 'Serengeti migration route studies (long-term aerial monitoring).',
    sort_order: 20,
    is_published: true,
  },
  {
    id: '22222222-2222-2222-2222-222222222223',
    kind: 'habitat',
    name: 'Northern Serengeti & Mara River',
    region: 'Northern Serengeti, Tanzania / Maasai Mara, Kenya',
    summary:
      "The Mara River crossings — the migration's most famous spectacle, and its most dangerous hours. The northern woodlands and Mara grasslands sustain the herds through the dry season.",
    evidence_note:
      'Crossing-site research and aerial counts document the timing and concentration of crossings each year.',
    source_attribution: 'Mara River crossing studies; Kenya–Tanzania cross-border monitoring.',
    sort_order: 30,
    is_published: true,
  },
  {
    id: '22222222-2222-2222-2222-222222222224',
    kind: 'habitat',
    name: 'Maasai Mara conservancies',
    region: 'Kenya',
    summary:
      'Community and private conservancies north and east of the reserve hold critical dry-season grazing and buffer the reserve itself, keeping the Kenyan reach of the migration habitat connected.',
    evidence_note:
      'Conservancy ecology studies document wildlife use of conservancy land and its contribution to the wider ecosystem.',
    source_attribution:
      'Maasai Mara conservancy monitoring programmes (published conservancy research).',
    sort_order: 40,
    is_published: true,
  },
  {
    id: '22222222-2222-2222-2222-222222222225',
    kind: 'threat',
    name: 'Habitat fragmentation & fencing',
    region: 'Ecosystem-wide, both countries',
    summary:
      "Expanding agriculture, fencing and settlement sever the migration's corridors. Blocking a corridor does not relocate a migration; it can collapse it.",
    evidence_note:
      'Research on migratory ungulate collapse worldwide shows fencing and corridor loss as a leading driver of migration loss.',
    source_attribution:
      'Published studies on migration corridors and fencing impacts (e.g. Kauffman et al., Science).',
    sort_order: 50,
    is_published: true,
  },
  {
    id: '22222222-2222-2222-2222-222222222226',
    kind: 'threat',
    name: 'River-flow change & abstraction',
    region: 'Mara River system',
    summary:
      "Water abstraction, tributary loss and climate-driven flow change threaten the Mara's dry-season flows — the river the herds must reach to survive the dry season in the north.",
    evidence_note:
      'Hydrological studies show declining dry-season flows in the Mara basin, linked to catchment degradation and abstraction.',
    source_attribution: 'Mara River basin hydrology research (e.g. WWF/Nile Basin reporting).',
    sort_order: 60,
    is_published: true,
  },
  {
    id: '22222222-2222-2222-2222-222222222227',
    kind: 'threat',
    name: 'Human population growth on the frontier',
    region: 'Ecosystem edges, both countries',
    summary:
      'The human population around the ecosystem has grown substantially, increasing pressure on land outside protected areas — the very land the migration depends on.',
    evidence_note:
      'Demographic and land-use studies show steady intensification of land use on ecosystem boundaries.',
    source_attribution:
      'Published land-use change analyses of the greater Serengeti–Mara region.',
    sort_order: 70,
    is_published: true,
  },
  {
    id: '22222222-2222-2222-2222-222222222228',
    kind: 'threat',
    name: 'Poaching & bushmeat trade',
    region: 'Western Serengeti and corridor edges',
    summary:
      'Historically, poaching drove massive wildebeest losses in the western corridor; contemporary bushmeat pressure persists along reserve edges, and snaring remains a documented risk.',
    evidence_note:
      'Historic and contemporary studies document the western Serengeti poaching episode and its ecological consequences.',
    source_attribution:
      'Serengeti poaching history literature (published Tanzanian conservation research).',
    sort_order: 80,
    is_published: true,
  },
];

const SEED_EVIDENCE: Row[] = [
  {
    id: '33333333-3333-3333-3333-333333333331',
    title: 'The Great Migration: long-term wildebeest population dynamics in the Serengeti',
    authors: 'Various (multi-decade programme)',
    source_org: 'Serengeti long-term ecological research programmes',
    published_on: '1970s–present',
    category: 'monitoring',
    scope: 'Serengeti ecosystem, Tanzania',
    summary:
      "Decades of aerial surveys and ground counts tracking the wildebeest population's recovery from its 1960s crash and its stabilisation at roughly 1.3 million animals.",
    status: 'published',
    external_url: null,
    sort_order: 10,
    is_published: true,
  },
  {
    id: '33333333-3333-3333-3333-333333333332',
    title: 'Mechanisms maintaining species richness in grazing ecosystems',
    authors: 'S. J. McNaughton',
    source_org: 'University of Syracuse / Serengeti grazing ecology',
    published_on: '1980s–1990s',
    category: 'research',
    scope: 'Serengeti plains',
    summary:
      "Foundational grazing-ecology research establishing how wildebeest grazing maintains the Serengeti's grassland diversity and productivity.",
    status: 'published',
    external_url: null,
    sort_order: 20,
    is_published: true,
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    title: 'Migration corridors as a conservation priority for migratory ungulates',
    authors: 'M. Kauffman et al.',
    source_org: 'Science (published research)',
    published_on: '2021',
    category: 'research',
    scope: 'Global, with East African relevance',
    summary:
      'A global synthesis showing that migration corridors, once cut by fencing or land conversion, lead to the loss of migration itself — the central argument for corridor protection.',
    status: 'published',
    external_url: null,
    sort_order: 30,
    is_published: true,
  },
  {
    id: '33333333-3333-3333-3333-333333333334',
    title: 'Mara River basin hydrology and dry-season flows',
    authors: 'Various',
    source_org: 'WWF and collaborating hydrology researchers',
    published_on: '2010s–present',
    category: 'monitoring',
    scope: 'Mara River basin, Kenya and Tanzania',
    summary:
      'Hydrological monitoring documenting declining dry-season flows in the Mara and its tributaries, driven by catchment degradation, abstraction and climate pressure.',
    status: 'published',
    external_url: null,
    sort_order: 40,
    is_published: true,
  },
  {
    id: '33333333-3333-3333-3333-333333333335',
    title: 'Maasai Mara wildlife population trends',
    authors: 'Various',
    source_org: 'Kenya Wildlife Service and partners',
    published_on: '1970s–present',
    category: 'monitoring',
    scope: 'Maasai Mara, Kenya',
    summary:
      "Kenya's recurring wildlife censuses document substantial declines in many Mara wildlife populations over recent decades, alongside the persistent seasonal presence of the migration herds.",
    status: 'published',
    external_url: null,
    sort_order: 50,
    is_published: true,
  },
  {
    id: '33333333-3333-3333-3333-333333333336',
    title: 'Ecological resilience of the Serengeti under climate change',
    authors: 'Various (active research)',
    source_org: 'Multiple institutions — active research area',
    published_on: 'ongoing',
    category: 'research',
    scope: 'Serengeti–Mara ecosystem',
    summary:
      "An active research frontier: how shifting rainfall patterns may alter the migration's timing, calving success and grassland productivity. Conclusions remain a developing field.",
    status: 'developing',
    external_url: null,
    sort_order: 60,
    is_published: true,
  },
];

const SEED_BULLETINS: Row[] = [
  {
    id: '44444444-4444-4444-4444-444444444441',
    title: 'The Intelligence Centre is live',
    body: 'The Migration Intelligence Centre now publishes species profiles, habitat and threat intelligence, the evidence library and bulletins — every item labelled with its status and source. This platform does not publish live tracking data, and never will under the label of intelligence: live herd positions are not verifiable, and claiming them would be dishonest.',
    status: 'verified',
    published_at: '2026-12-02T07:00:00.000Z',
    sort_order: 10,
    is_published: true,
  },
  {
    id: '44444444-4444-4444-4444-444444444442',
    title: 'On indicative data and what this platform will not claim',
    body: 'The seasonal zones on the Migration Explorer map are indicative patterns drawn from historical science. They describe where herds typically are at a given time of year. They are not live tracking. When real-time movement data becomes available through verified research partnerships, it will be added with its own explicit sourcing and status labels.',
    status: 'verified',
    published_at: '2026-12-02T07:00:00.000Z',
    sort_order: 20,
    is_published: true,
  },
  {
    id: '44444444-4444-4444-4444-444444444443',
    title: 'Historic note: the wildebeest population crash of the 1960s and its recovery',
    body: 'The wildebeest population of the Serengeti collapsed to a fraction of its size in the mid-20th century following disease and poaching pressure. Its recovery to roughly 1.3 million animals, documented across decades of aerial survey, remains one of the great conservation recovery stories — and the reason the migration you can observe today exists at its current scale.',
    status: 'historical',
    published_at: '2026-12-02T07:00:00.000Z',
    sort_order: 30,
    is_published: true,
  },
];

const SEED_COUNTIES: Row[] = [
  { id: 1, name: 'Mombasa', code: '001', region: 'Coast' },
  { id: 2, name: 'Kwale', code: '002', region: 'Coast' },
  { id: 3, name: 'Kilifi', code: '003', region: 'Coast' },
  { id: 4, name: 'Tana River', code: '004', region: 'Coast' },
  { id: 5, name: 'Lamu', code: '005', region: 'Coast' },
  { id: 6, name: 'Taita Taveta', code: '006', region: 'Coast' },
  { id: 7, name: 'Garissa', code: '007', region: 'North Eastern' },
  { id: 8, name: 'Wajir', code: '008', region: 'North Eastern' },
  { id: 9, name: 'Mandera', code: '009', region: 'North Eastern' },
  { id: 10, name: 'Marsabit', code: '010', region: 'Eastern' },
  { id: 11, name: 'Isiolo', code: '011', region: 'Eastern' },
  { id: 12, name: 'Meru', code: '012', region: 'Eastern' },
  { id: 13, name: 'Tharaka Nithi', code: '013', region: 'Eastern' },
  { id: 14, name: 'Embu', code: '014', region: 'Eastern' },
  { id: 15, name: 'Kitui', code: '015', region: 'Eastern' },
  { id: 16, name: 'Machakos', code: '016', region: 'Eastern' },
  { id: 17, name: 'Makueni', code: '017', region: 'Eastern' },
  { id: 18, name: 'Nyandarua', code: '018', region: 'Central' },
  { id: 19, name: 'Nyeri', code: '019', region: 'Central' },
  { id: 20, name: 'Kirinyaga', code: '020', region: 'Central' },
  { id: 21, name: "Murang'a", code: '021', region: 'Central' },
  { id: 22, name: 'Kiambu', code: '022', region: 'Central' },
  { id: 23, name: 'Turkana', code: '023', region: 'Rift Valley' },
  { id: 24, name: 'West Pokot', code: '024', region: 'Rift Valley' },
  { id: 25, name: 'Samburu', code: '025', region: 'Rift Valley' },
  { id: 26, name: 'Trans Nzoia', code: '026', region: 'Rift Valley' },
  { id: 27, name: 'Uasin Gishu', code: '027', region: 'Rift Valley' },
  { id: 28, name: 'Elgeyo Marakwet', code: '028', region: 'Rift Valley' },
  { id: 29, name: 'Nandi', code: '029', region: 'Rift Valley' },
  { id: 30, name: 'Baringo', code: '030', region: 'Rift Valley' },
  { id: 31, name: 'Laikipia', code: '031', region: 'Rift Valley' },
  { id: 32, name: 'Nakuru', code: '032', region: 'Rift Valley' },
  { id: 33, name: 'Narok', code: '033', region: 'Rift Valley' },
  { id: 34, name: 'Kajiado', code: '034', region: 'Rift Valley' },
  { id: 35, name: 'Kericho', code: '035', region: 'Rift Valley' },
  { id: 36, name: 'Bomet', code: '036', region: 'Rift Valley' },
  { id: 37, name: 'Kakamega', code: '037', region: 'Western' },
  { id: 38, name: 'Vihiga', code: '038', region: 'Western' },
  { id: 39, name: 'Bungoma', code: '039', region: 'Western' },
  { id: 40, name: 'Busia', code: '040', region: 'Western' },
  { id: 41, name: 'Siaya', code: '041', region: 'Nyanza' },
  { id: 42, name: 'Kisumu', code: '042', region: 'Nyanza' },
  { id: 43, name: 'Homa Bay', code: '043', region: 'Nyanza' },
  { id: 44, name: 'Migori', code: '044', region: 'Nyanza' },
  { id: 45, name: 'Kisii', code: '045', region: 'Nyanza' },
  { id: 46, name: 'Nyamira', code: '046', region: 'Nyanza' },
  { id: 47, name: 'Nairobi', code: '047', region: 'Nairobi' },
];

const SESSION_KEY = 'kmip_mock_session_v1';
const OBSERVATIONS_KEY = 'kmip_mock_observations_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function makeMockSession(email: string): Session {
  const now = Math.floor(Date.now() / 1000);
  const user: User = {
    id: `local-${btoa(email).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}`,
    app_metadata: {},
    user_metadata: {},
    aud: 'authenticated',
    created_at: new Date().toISOString(),
    email,
  };
  return {
    access_token: 'mock-access-token',
    refresh_token: 'mock-refresh-token',
    expires_in: 3600,
    expires_at: now + 3600,
    token_type: 'bearer',
    user,
  };
}

function getObservations(): Row[] {
  return readStorage<Row[]>(OBSERVATIONS_KEY, []);
}

function saveObservations(rows: Row[]): void {
  writeStorage(OBSERVATIONS_KEY, rows);
}

const TABLES: Record<string, () => Row[]> = {
  intelligence_species: () => SEED_SPECIES,
  intelligence_habitat_threats: () => SEED_HABITATS_THREATS,
  intelligence_evidence: () => SEED_EVIDENCE,
  intelligence_bulletins: () => SEED_BULLETINS,
  counties: () => SEED_COUNTIES,
  observations: () => getObservations(),
};

interface QueryResult {
  data: Row[] | Row | null;
  error: null | { message: string };
}

class MockQueryBuilder implements PromiseLike<QueryResult> {
  private table: string;
  private filters: Array<{ col: string; val: unknown }> = [];
  private orderBy: { col: string; ascending: boolean } | null = null;
  private pendingInsert: Row | null = null;
  private singleMode = false;

  constructor(table: string) {
    this.table = table;
  }

  select(): this {
    return this;
  }

  eq(col: string, val: unknown): this {
    this.filters.push({ col, val });
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }): this {
    this.orderBy = { col, ascending: opts?.ascending ?? true };
    return this;
  }

  insert(payload: Row): this {
    this.pendingInsert = payload;
    return this;
  }

  maybeSingle(): this {
    this.singleMode = true;
    return this;
  }

  private execute(): QueryResult {
    if (this.pendingInsert && this.table === 'observations') {
      const session = readStorage<Session | null>(SESSION_KEY, null);
      if (!session?.user) {
        return { data: null, error: { message: 'Authentication required to submit observations.' } };
      }
      const id =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `obs-${Date.now()}`;
      const newRow: Row = {
        ...this.pendingInsert,
        id,
        user_id: session.user.id,
        species_common_name: this.pendingInsert.species_common_name ?? null,
        species_scientific_name: this.pendingInsert.species_scientific_name ?? null,
        status: 'submitted',
        review_notes: null,
        reviewed_at: null,
        is_public: false,
        created_at: new Date().toISOString(),
      };
      const existing = getObservations();
      saveObservations([newRow, ...existing]);
      return { data: this.singleMode ? newRow : [newRow], error: null };
    }

    const source = TABLES[this.table];
    if (!source) {
      return { data: this.singleMode ? null : [], error: null };
    }

    let rows = [...source()];

    if (this.table === 'observations') {
      const session = readStorage<Session | null>(SESSION_KEY, null);
      rows = rows.filter((row) => {
        const isPublicVerified = row.is_public === true && row.status === 'verified';
        const isOwn = session?.user?.id && row.user_id === session.user.id;
        return isPublicVerified || isOwn;
      });
    }

    for (const f of this.filters) {
      rows = rows.filter((r) => r[f.col] === f.val);
    }

    if (this.orderBy) {
      const { col, ascending } = this.orderBy;
      rows.sort((a, b) => {
        const av = a[col];
        const bv = b[col];
        if (av === bv) return 0;
        if (av === null || av === undefined) return 1;
        if (bv === null || bv === undefined) return -1;
        const cmp = av < bv ? -1 : 1;
        return ascending ? cmp : -cmp;
      });
    }

    if (this.singleMode) {
      return { data: rows[0] ?? null, error: null };
    }
    return { data: rows, error: null };
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): PromiseLike<TResult1 | TResult2> {
    return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
  }
}

export function createMockSupabaseClient(): SupabaseClient {
  console.warn(
    '[AI Studio] VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY not configured — using seeded in-memory mock client.'
  );

  let currentSession: Session | null = readStorage<Session | null>(SESSION_KEY, null);
  const listeners = new Set<(event: AuthChangeEvent, session: Session | null) => void>();

  const notify = (event: AuthChangeEvent, session: Session | null) => {
    currentSession = session;
    writeStorage(SESSION_KEY, session);
    listeners.forEach((cb) => cb(event, session));
  };

  const mockClient = {
    auth: {
      async getSession() {
        return { data: { session: currentSession }, error: null };
      },
      onAuthStateChange(callback: (event: AuthChangeEvent, session: Session | null) => void) {
        listeners.add(callback);
        return {
          data: {
            subscription: {
              id: 'mock-auth-sub',
              callback,
              unsubscribe: () => {
                listeners.delete(callback);
              },
            },
          },
        };
      },
      async signInWithPassword({ email }: { email: string; password: string }) {
        const session = makeMockSession(email);
        notify('SIGNED_IN', session);
        return { data: { user: session.user, session }, error: null };
      },
      async signUp({ email }: { email: string; password: string }) {
        const session = makeMockSession(email);
        notify('SIGNED_IN', session);
        return { data: { user: session.user, session }, error: null };
      },
      async signOut() {
        notify('SIGNED_OUT', null);
        return { error: null };
      },
      async resetPasswordForEmail() {
        return { data: {}, error: null };
      },
    },
    from(table: string) {
      return new MockQueryBuilder(table);
    },
  };

  return mockClient as unknown as SupabaseClient;
}

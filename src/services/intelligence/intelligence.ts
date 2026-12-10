import { supabase } from '../supabase/client';

export interface Species {
  id: string;
  common_name: string;
  scientific_name: string;
  category: 'migratory-herd' | 'seasonal-grazer';
  summary: string;
  migration_role: string;
  evidence_note: string;
  source_name: string;
  source_url: string;
}

export interface HabitatThreat {
  id: string;
  kind: 'habitat' | 'threat';
  name: string;
  region: string | null;
  summary: string;
  evidence_note: string | null;
  source_attribution: string | null;
  source_url: string | null;
  evidence_strength: string | null;
}

export interface EvidenceRecord {
  id: string;
  title: string;
  authors: string | null;
  source_org: string;
  published_on: string | null;
  category: string;
  scope: string | null;
  summary: string;
  status: 'source-supported';
  external_url: string | null;
}

export interface Bulletin {
  id: string;
  title: string;
  body: string;
  status: 'verified' | 'historical' | 'developing' | 'source-supported';
  published_at: string | null;
}

export async function fetchSpecies(): Promise<Species[]> {
  const { data, error } = await supabase
    .from('migration_species')
    .select('id, common_name, scientific_name, migration_role, seasonal_pattern, evidence_summary, source_name, source_url')
    .eq('evidence_status', 'source_supported')
    .order('common_name');
  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    common_name: row.common_name,
    scientific_name: row.scientific_name,
    category: /principal|co-migrating/i.test(row.migration_role) ? 'migratory-herd' : 'seasonal-grazer',
    summary: row.seasonal_pattern,
    migration_role: row.migration_role,
    evidence_note: row.evidence_summary,
    source_name: row.source_name,
    source_url: row.source_url,
  }));
}

export async function fetchHabitatsThreats(): Promise<HabitatThreat[]> {
  const [habitatResult, threatResult] = await Promise.all([
    supabase
      .from('migration_habitat_nodes')
      .select('id, habitat_name, region_name, ecological_role, connectivity_notes, source_name, source_url')
      .eq('evidence_status', 'source_supported')
      .order('habitat_name'),
    supabase
      .from('migration_threat_evidence')
      .select('id, threat_name, geography, evidence_summary, response_direction, source_name, source_url, evidence_strength')
      .eq('evidence_status', 'source_supported')
      .order('threat_name'),
  ]);

  if (habitatResult.error) throw habitatResult.error;
  if (threatResult.error) throw threatResult.error;

  const habitats: HabitatThreat[] = (habitatResult.data ?? []).map((row) => ({
    id: row.id,
    kind: 'habitat',
    name: row.habitat_name,
    region: row.region_name,
    summary: row.ecological_role,
    evidence_note: row.connectivity_notes,
    source_attribution: row.source_name,
    source_url: row.source_url,
    evidence_strength: null,
  }));

  const threats: HabitatThreat[] = (threatResult.data ?? []).map((row) => ({
    id: row.id,
    kind: 'threat',
    name: row.threat_name,
    region: row.geography,
    summary: row.evidence_summary,
    evidence_note: row.response_direction,
    source_attribution: row.source_name,
    source_url: row.source_url,
    evidence_strength: row.evidence_strength,
  }));

  return [...habitats, ...threats];
}

export async function fetchEvidence(): Promise<EvidenceRecord[]> {
  const [speciesResult, habitatResult, threatResult] = await Promise.all([
    supabase
      .from('migration_species')
      .select('id, source_name, source_url, evidence_summary')
      .eq('evidence_status', 'source_supported'),
    supabase
      .from('migration_habitat_nodes')
      .select('id, source_name, source_url, region_name, connectivity_notes')
      .eq('evidence_status', 'source_supported'),
    supabase
      .from('migration_threat_evidence')
      .select('id, source_name, source_url, geography, evidence_summary')
      .eq('evidence_status', 'source_supported'),
  ]);

  if (speciesResult.error) throw speciesResult.error;
  if (habitatResult.error) throw habitatResult.error;
  if (threatResult.error) throw threatResult.error;

  const records: EvidenceRecord[] = [
    ...(speciesResult.data ?? []).map((row) => ({
      id: `species-${row.id}`,
      title: row.source_name,
      authors: null,
      source_org: row.source_name,
      published_on: null,
      category: 'Species evidence',
      scope: 'Greater Serengeti–Mara ecosystem',
      summary: row.evidence_summary,
      status: 'source-supported' as const,
      external_url: row.source_url,
    })),
    ...(habitatResult.data ?? []).map((row) => ({
      id: `habitat-${row.id}`,
      title: row.source_name,
      authors: null,
      source_org: row.source_name,
      published_on: null,
      category: 'Habitat evidence',
      scope: row.region_name,
      summary: row.connectivity_notes,
      status: 'source-supported' as const,
      external_url: row.source_url,
    })),
    ...(threatResult.data ?? []).map((row) => ({
      id: `threat-${row.id}`,
      title: row.source_name,
      authors: null,
      source_org: row.source_name,
      published_on: null,
      category: 'Threat evidence',
      scope: row.geography,
      summary: row.evidence_summary,
      status: 'source-supported' as const,
      external_url: row.source_url,
    })),
  ];

  return records.sort((a, b) => a.source_org.localeCompare(b.source_org));
}

export async function fetchBulletins(): Promise<Bulletin[]> {
  const { data, error } = await supabase
    .from('migration_intelligence_bulletins')
    .select('id, title, body, bulletin_type, evidence_status, published_at')
    .eq('publication_status', 'published')
    .in('evidence_status', ['source_supported', 'verified'])
    .order('published_at', { ascending: false });
  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    body: row.body,
    status: /historical/i.test(row.bulletin_type)
      ? 'historical'
      : row.evidence_status === 'verified'
        ? 'verified'
        : 'source-supported',
    published_at: row.published_at,
  }));
}

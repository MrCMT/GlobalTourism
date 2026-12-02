import { supabase } from '../supabase/client';

export interface Species {
  id: string;
  common_name: string;
  scientific_name: string;
  category: 'migratory-herd' | 'predator' | 'resident';
  summary: string;
  migration_role: string | null;
  population_note: string | null;
  population_source: string | null;
  sort_order: number;
}

export interface HabitatThreat {
  id: string;
  kind: 'habitat' | 'threat';
  name: string;
  region: string | null;
  summary: string;
  evidence_note: string | null;
  source_attribution: string | null;
  sort_order: number;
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
  status: 'published' | 'developing' | 'historical';
  external_url: string | null;
  sort_order: number;
}

export interface Bulletin {
  id: string;
  title: string;
  body: string;
  status: 'verified' | 'historical' | 'developing';
  published_at: string | null;
  sort_order: number;
}

export async function fetchSpecies(): Promise<Species[]> {
  const { data, error } = await supabase
    .from('intelligence_species')
    .select('*')
    .eq('is_published', true)
    .order('sort_order');
  if (error) throw error;
  return (data ?? []) as Species[];
}

export async function fetchHabitatsThreats(): Promise<HabitatThreat[]> {
  const { data, error } = await supabase
    .from('intelligence_habitat_threats')
    .select('*')
    .eq('is_published', true)
    .order('sort_order');
  if (error) throw error;
  return (data ?? []) as HabitatThreat[];
}

export async function fetchEvidence(): Promise<EvidenceRecord[]> {
  const { data, error } = await supabase
    .from('intelligence_evidence')
    .select('*')
    .eq('is_published', true)
    .order('sort_order');
  if (error) throw error;
  return (data ?? []) as EvidenceRecord[];
}

export async function fetchBulletins(): Promise<Bulletin[]> {
  const { data, error } = await supabase
    .from('intelligence_bulletins')
    .select('*')
    .eq('is_published', true)
    .order('sort_order');
  if (error) throw error;
  return (data ?? []) as Bulletin[];
}

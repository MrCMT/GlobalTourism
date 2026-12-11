import { supabase } from '../supabase/client';

export type ObservationStatus = 'submitted' | 'under_review' | 'verified' | 'rejected';

export interface Observation {
  id: string;
  user_id: string | null;
  species_text: string;
  species_common_name: string | null;
  species_scientific_name: string | null;
  county_id: number | null;
  location_text: string;
  latitude: number | null;
  longitude: number | null;
  observed_on: string;
  group_size: number | null;
  behavior: string | null;
  description: string;
  photo_url: string | null;
  status: ObservationStatus;
  review_notes: string | null;
  reviewed_at: string | null;
  is_public: boolean;
  created_at: string;
}

export interface NewObservation {
  species: string;
  broad_area: string;
  observed_on: string;
  group_size?: number | null;
  behavior?: string;
  description: string;
}

type MigrationObservationRow = {
  id: string;
  submitted_by: string | null;
  species: string;
  county_id: number | null;
  observed_on: string;
  broad_area: string;
  observation_notes: string | null;
  verification_status: string;
  review_notes: string | null;
  reviewed_at: string | null;
  is_public: boolean;
  created_at: string;
};

function mapStatus(status: string): ObservationStatus {
  if (status === 'under_review' || status === 'verified' || status === 'rejected') return status;
  return 'submitted';
}

function mapObservation(row: MigrationObservationRow): Observation {
  return {
    id: row.id,
    user_id: row.submitted_by,
    species_text: row.species,
    species_common_name: null,
    species_scientific_name: null,
    county_id: row.county_id,
    location_text: row.broad_area,
    latitude: null,
    longitude: null,
    observed_on: row.observed_on,
    group_size: null,
    behavior: null,
    description: row.observation_notes ?? '',
    photo_url: null,
    status: mapStatus(row.verification_status),
    review_notes: row.review_notes,
    reviewed_at: row.reviewed_at,
    is_public: row.is_public,
    created_at: row.created_at,
  };
}

export async function submitObservation(input: NewObservation): Promise<Observation> {
  const notes = [
    input.description.trim(),
    input.behavior?.trim() ? `Observed behaviour: ${input.behavior.trim()}` : null,
    input.group_size ? `Estimated group size: ${input.group_size}` : null,
  ].filter(Boolean).join('\n\n');

  const { data, error } = await supabase.functions.invoke('submit-migration-observation', {
    body: {
      species: input.species,
      observed_on: input.observed_on,
      broad_area: input.broad_area.trim(),
      source_name: 'Community contributor observation',
      source_url: null,
      observation_notes: notes,
      location_precision: 'regional',
    },
  });

  if (error) throw error;
  if (!data?.accepted || !data?.observation?.id) {
    throw new Error(data?.error || 'Submission was not confirmed. Please try again.');
  }

  return {
    id: data.observation.id,
    user_id: null,
    species_text: input.species,
    species_common_name: null,
    species_scientific_name: null,
    county_id: null,
    location_text: input.broad_area,
    latitude: null,
    longitude: null,
    observed_on: input.observed_on,
    group_size: input.group_size ?? null,
    behavior: input.behavior ?? null,
    description: notes,
    photo_url: null,
    status: mapStatus(data.observation.verification_status),
    review_notes: null,
    reviewed_at: null,
    is_public: false,
    created_at: data.observation.created_at,
  };
}

export async function fetchMyObservations(userId: string): Promise<Observation[]> {
  const { data, error } = await supabase
    .from('migration_observation_records')
    .select('id, submitted_by, species, county_id, observed_on, broad_area, observation_notes, verification_status, review_notes, reviewed_at, is_public, created_at')
    .eq('submitted_by', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return ((data ?? []) as MigrationObservationRow[]).map(mapObservation);
}

type PublicObservationRow = {
  id: string;
  species: string | null;
  observed_on: string | null;
  broad_area: string | null;
  observation_notes: string | null;
};

export async function fetchPublicObservations(): Promise<Observation[]> {
  const { data, error } = await supabase.rpc('get_migration_public_observation_feed');
  if (error) throw error;

  return ((data ?? []) as PublicObservationRow[]).map((row) => ({
    id: row.id,
    user_id: null,
    species_text: row.species ?? 'Wildlife observation',
    species_common_name: null,
    species_scientific_name: null,
    county_id: null,
    location_text: row.broad_area ?? 'Location withheld',
    latitude: null,
    longitude: null,
    observed_on: row.observed_on ?? '',
    group_size: null,
    behavior: null,
    description: row.observation_notes ?? '',
    photo_url: null,
    status: 'verified' as const,
    review_notes: null,
    reviewed_at: null,
    is_public: true,
    created_at: row.observed_on ?? '',
  }));
}

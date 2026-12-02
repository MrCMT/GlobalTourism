import { supabase } from '../supabase/client';

export type ObservationStatus = 'submitted' | 'under_review' | 'verified' | 'rejected';

export interface Observation {
  id: string;
  user_id: string;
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
  species_text: string;
  species_common_name?: string;
  species_scientific_name?: string;
  county_id?: number | null;
  location_text: string;
  latitude?: number | null;
  longitude?: number | null;
  observed_on: string;
  group_size?: number | null;
  behavior?: string;
  description: string;
  photo_url?: string;
}

export async function submitObservation(input: NewObservation): Promise<Observation> {
  const { data, error } = await supabase
    .from('observations')
    .insert({
      species_text: input.species_text,
      species_common_name: input.species_common_name || null,
      species_scientific_name: input.species_scientific_name || null,
      county_id: input.county_id ?? null,
      location_text: input.location_text,
      latitude: input.latitude ?? null,
      longitude: input.longitude ?? null,
      observed_on: input.observed_on,
      group_size: input.group_size ?? null,
      behavior: input.behavior || null,
      description: input.description,
      photo_url: input.photo_url || null,
    })
    .select('id, status, created_at')
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error('Submission was not confirmed. Please try again.');
  return data as Observation;
}

export async function fetchMyObservations(): Promise<Observation[]> {
  const { data, error } = await supabase
    .from('observations')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Observation[];
}

export async function fetchPublicObservations(): Promise<Observation[]> {
  const { data, error } = await supabase
    .from('observations')
    .select('*')
    .eq('status', 'verified')
    .eq('is_public', true)
    .order('observed_on', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Observation[];
}

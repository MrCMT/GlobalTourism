import { supabase } from '../supabase/client';

export interface AfricanCountry {
  code: string;
  name: string;
  slug: string;
  region_code: string;
  region_name: string;
  display_order: number;
  flag_map_url: string | null;
  flag_map_source_url: string | null;
}

export interface CountryProfile {
  country_code: string;
  title: string | null;
  tagline: string | null;
  introduction: string | null;
  hero_image_url: string | null;
  hero_image_alt: string | null;
  publication_status: 'draft' | 'in_review' | 'published' | 'archived';
}

export interface CountryProfileSection {
  id: string;
  country_code: string;
  section_key: string;
  title: string;
  summary: string | null;
  content: Record<string, unknown>;
  display_order: number;
}

const REGION_LABELS: Record<string, string> = {
  north: 'Northern Africa',
  west: 'Western Africa',
  central: 'Central Africa',
  east: 'Eastern Africa',
  southern: 'Southern Africa',
};

export async function getAfricanCountries(): Promise<AfricanCountry[]> {
  const [{ data: countries, error: countriesError }, { data: regions, error: regionsError }] = await Promise.all([
    supabase.from('countries')
      .select('code,name,slug,region_code,display_order,flag_map_url,flag_map_source_url')
      .eq('is_african', true)
      .eq('is_active', true)
      .order('display_order'),
    supabase.from('africa_regions')
      .select('code,name,display_order')
      .order('display_order'),
  ]);

  if (countriesError) throw countriesError;
  if (regionsError) throw regionsError;

  const regionNames = new Map((regions ?? []).map(region => [region.code, REGION_LABELS[region.code] ?? region.name]));
  return (countries ?? []).map(country => ({
    ...country,
    region_code: country.region_code,
    region_name: regionNames.get(country.region_code) ?? country.region_code,
  })) as AfricanCountry[];
}

export async function getAfricanCountryBySlug(slug: string): Promise<AfricanCountry | null> {
  const { data, error } = await supabase.from('countries')
    .select('code,name,slug,region_code,display_order,flag_map_url,flag_map_source_url')
    .eq('slug', slug)
    .eq('is_african', true)
    .eq('is_active', true)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const { data: region, error: regionError } = await supabase.from('africa_regions')
    .select('code,name')
    .eq('code', data.region_code)
    .maybeSingle();

  if (regionError) throw regionError;

  return {
    ...data,
    region_name: REGION_LABELS[data.region_code] ?? region?.name ?? data.region_code,
  } as AfricanCountry;
}

export async function getPublishedCountryProfile(countryCode: string): Promise<CountryProfile | null> {
  const { data, error } = await supabase.from('country_profiles')
    .select('country_code,title,tagline,introduction,hero_image_url,hero_image_alt,publication_status')
    .eq('country_code', countryCode)
    .eq('publication_status', 'published')
    .maybeSingle();

  if (error) throw error;
  return data as CountryProfile | null;
}

export async function getPublishedCountrySections(countryCode: string): Promise<CountryProfileSection[]> {
  const { data, error } = await supabase.from('country_profile_sections')
    .select('id,country_code,section_key,title,summary,content,display_order')
    .eq('country_code', countryCode)
    .eq('publication_status', 'published')
    .order('display_order');

  if (error) throw error;
  return (data ?? []) as CountryProfileSection[];
}

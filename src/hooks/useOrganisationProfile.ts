import { useQuery } from '@tanstack/react-query';
import { supabase } from '../services/supabase/client';

export interface OrganisationPhone { number: string; label: string; purpose: string }
export interface OrganisationEmail { address: string; label: string; purpose: string; primary: boolean }
export interface OrganisationProfile {
  id: string;
  legal_name: string;
  trading_name: string | null;
  town: string | null;
  physical_address: string | null;
  postal_address: string | null;
  website: string | null;
  official_email: string | null;
  official_phone: string | null;
  phone_numbers: OrganisationPhone[];
  contact_emails: OrganisationEmail[];
  description: string | null;
  profile_tagline: string | null;
  logo_url: string | null;
  profile_slug: string | null;
  social_links: Record<string, string>;
}

export function useOrganisationProfile() {
  return useQuery({
    queryKey: ['organisation-profile', 'africa-spectacle'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('organisations')
        .select('id, legal_name, trading_name, town, physical_address, postal_address, website, official_email, official_phone, phone_numbers, contact_emails, description, profile_tagline, logo_url, profile_slug, social_links')
        .eq('is_platform_profile', true)
        .maybeSingle();
      if (error) throw error;
      return data as OrganisationProfile | null;
    },
    staleTime: 5 * 60 * 1000,
  });
}

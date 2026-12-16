import { useQuery } from '@tanstack/react-query';
import {
  getAfricanCountries,
  getAfricanCountryBySlug,
  getPublishedCountryProfile,
  getPublishedCountrySections,
} from '../services/countries/countries.service';

export function useAfricanCountries() {
  return useQuery({
    queryKey: ['african-countries'],
    queryFn: getAfricanCountries,
    staleTime: 24 * 60 * 60 * 1000,
  });
}

export function useAfricanCountry(slug: string) {
  return useQuery({
    queryKey: ['african-country', slug],
    queryFn: () => getAfricanCountryBySlug(slug),
    enabled: Boolean(slug),
    staleTime: 24 * 60 * 60 * 1000,
  });
}

export function usePublishedCountryProfile(countryCode?: string) {
  return useQuery({
    queryKey: ['published-country-profile', countryCode],
    queryFn: () => getPublishedCountryProfile(countryCode as string),
    enabled: Boolean(countryCode),
    staleTime: 5 * 60 * 1000,
  });
}

export function usePublishedCountrySections(countryCode?: string) {
  return useQuery({
    queryKey: ['published-country-sections', countryCode],
    queryFn: () => getPublishedCountrySections(countryCode as string),
    enabled: Boolean(countryCode),
    staleTime: 5 * 60 * 1000,
  });
}

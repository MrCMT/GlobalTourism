import { useQuery } from '@tanstack/react-query';
import {
  fetchSpecies,
  fetchHabitatsThreats,
  fetchEvidence,
  fetchBulletins,
} from '../services/intelligence/intelligence';

export function useSpecies() {
  return useQuery({ queryKey: ['intelligence', 'species'], queryFn: fetchSpecies });
}

export function useHabitatsThreats() {
  return useQuery({
    queryKey: ['intelligence', 'habitats-threats'],
    queryFn: fetchHabitatsThreats,
  });
}

export function useEvidence() {
  return useQuery({ queryKey: ['intelligence', 'evidence'], queryFn: fetchEvidence });
}

export function useBulletins() {
  return useQuery({ queryKey: ['intelligence', 'bulletins'], queryFn: fetchBulletins });
}

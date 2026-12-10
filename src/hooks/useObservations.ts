import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  fetchMyObservations,
  fetchPublicObservations,
  submitObservation,
  type NewObservation,
} from '../services/observations/observations';

export function usePublicObservations() {
  return useQuery({
    queryKey: ['observations', 'public'],
    queryFn: fetchPublicObservations,
  });
}

export function useMyObservations(enabled: boolean, userId?: string) {
  return useQuery({
    queryKey: ['observations', 'mine', userId],
    queryFn: () => fetchMyObservations(userId!),
    enabled: enabled && Boolean(userId),
  });
}

export function useSubmitObservation(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: NewObservation) => submitObservation(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['observations'] });
      onSuccess?.();
    },
  });
}

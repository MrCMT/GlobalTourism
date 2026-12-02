import { useQuery } from '@tanstack/react-query';
import { supabase } from '../services/supabase/client';

export interface County {
  id: number;
  name: string;
  code: string;
  region: string | null;
}

export function useCounties() {
  return useQuery({
    queryKey: ['counties'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('counties')
        .select('id, name, code, region')
        .order('name');
      if (error) throw error;
      return data as County[];
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}

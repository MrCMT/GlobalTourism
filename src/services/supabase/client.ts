import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createMockSupabaseClient } from './mockClient';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

function createConfiguredClient(): SupabaseClient {
  if (!supabaseUrl || !publishableKey) {
    return createMockSupabaseClient();
  }
  try {
    const origin = new URL(supabaseUrl).origin;
    return createClient(origin, publishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  } catch {
    console.warn('[AI Studio] VITE_SUPABASE_URL is invalid — falling back to mock client.');
    return createMockSupabaseClient();
  }
}

export const supabase: SupabaseClient = createConfiguredClient();


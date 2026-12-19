/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string;
  readonly VITE_MIGRATION_HERO_VIDEO_URL?: string;
  readonly VITE_MAP_STYLE_URL?: string;
  readonly VITE_EVENT_ATTENDANCE_INTAKE_ENABLED?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

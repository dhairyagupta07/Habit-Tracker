import { createClient } from '@supabase/supabase-js'

const rawSupabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ??
  import.meta.env['\uFEFFVITE_SUPABASE_URL'] ??
  ''
const rawSupabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env['\uFEFFVITE_SUPABASE_ANON_KEY'] ??
  import.meta.env['\uFEFFVITE_SUPABASE_PUBLISHABLE_KEY'] ??
  ''

const supabaseUrl =
  typeof rawSupabaseUrl === 'string' ? rawSupabaseUrl.trim() : ''
const supabaseAnonKey =
  typeof rawSupabaseAnonKey === 'string' ? rawSupabaseAnonKey.trim() : ''

const hasSupabaseConfig = Boolean(supabaseUrl && supabaseAnonKey)

if (!hasSupabaseConfig) {
  console.warn('Supabase config missing. Add values in .env file.')
}

export const supabase = hasSupabaseConfig
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export const assertSupabaseConfigured = () => {
  if (!supabase) {
    const missing = [
      !supabaseUrl ? 'VITE_SUPABASE_URL' : null,
      !supabaseAnonKey
        ? 'VITE_SUPABASE_ANON_KEY (or VITE_SUPABASE_PUBLISHABLE_KEY)'
        : null,
    ]
      .filter(Boolean)
      .join(', ')

    throw new Error(
      `Supabase is not configured. Missing: ${missing}. Update .env and restart dev server.`,
    )
  }

  return supabase
}

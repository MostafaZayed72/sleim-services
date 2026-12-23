import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export function getSupabaseConfig() {
  const config = useRuntimeConfig()
  const url = config.supabaseUrl || process.env.SUPABASE_URL || ''
  const serviceKey = config.supabaseServiceRoleKey || process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  const anonKey = config.supabaseAnonKey || process.env.SUPABASE_ANON_KEY || ''

  return {
    url: url.trim(),
    serviceKey: serviceKey.trim(),
    anonKey: anonKey.trim(),
  }
}

export function isSupabaseConfigured(): boolean {
  const { url, serviceKey, anonKey } = getSupabaseConfig()
  return Boolean(url && (serviceKey || anonKey))
}

export function getSupabaseClient(useServiceRole = true): SupabaseClient | null {
  const { url, serviceKey, anonKey } = getSupabaseConfig()
  const key = useServiceRole ? (serviceKey || anonKey) : (anonKey || serviceKey)

  if (!url || !key) {
    return null
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}

export function requireSupabaseAdmin(): SupabaseClient {
  const client = getSupabaseClient(true)
  if (!client) {
    throw createError({
      statusCode: 503,
      statusMessage: 'إعدادات Supabase غير مكتملة في ملف .env',
    })
  }
  return client
}

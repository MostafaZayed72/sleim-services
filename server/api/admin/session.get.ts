import { getAdminSession } from '../../utils/auth'
import { isSupabaseConfigured } from '../../utils/supabase'

export default defineEventHandler((event) => {
  const session = getAdminSession(event)
  const config = useRuntimeConfig()

  const cloudinaryConfigured = Boolean(
    (config.cloudinaryCloudName || process.env.CLOUDINARY_CLOUD_NAME) &&
      (config.cloudinaryApiKey || process.env.CLOUDINARY_API_KEY) &&
      (config.cloudinaryApiSecret || process.env.CLOUDINARY_API_SECRET)
  )

  return {
    authenticated: Boolean(session),
    email: session?.email || null,
    supabaseConfigured: isSupabaseConfigured(),
    cloudinaryConfigured,
  }
})

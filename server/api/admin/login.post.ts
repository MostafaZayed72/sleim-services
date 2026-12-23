import { createAdminSessionCookie } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: string; password?: string }>(event)
  const email = (body?.email || '').trim().toLowerCase()
  const password = body?.password || ''

  const config = useRuntimeConfig()
  const expectedEmail = (config.adminEmail || process.env.ADMIN_EMAIL || 'admin@sleimservices.com')
    .trim()
    .toLowerCase()
  const expectedPassword = config.adminPassword || process.env.ADMIN_PASSWORD || ''

  if (!expectedPassword) {
    throw createError({
      statusCode: 503,
      statusMessage: 'لم يتم تعيين كلمة مرور الأدمن (ADMIN_PASSWORD) في ملف .env بعد',
    })
  }

  if (email !== expectedEmail || password !== expectedPassword) {
    throw createError({
      statusCode: 401,
      statusMessage: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
    })
  }

  createAdminSessionCookie(event, expectedEmail)
  return { ok: true, email: expectedEmail }
})

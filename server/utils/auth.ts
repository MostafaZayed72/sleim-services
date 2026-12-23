import crypto from 'node:crypto'
import type { H3Event } from 'h3'

const COOKIE_NAME = 'sleim_admin_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7 // 7 days

function getSessionSecret(): string {
  const config = useRuntimeConfig()
  return (
    config.adminSessionSecret ||
    process.env.ADMIN_SESSION_SECRET ||
    config.adminPassword ||
    process.env.ADMIN_PASSWORD ||
    'sleim-dev-fallback-secret-change-in-env'
  )
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(payloadB64)
    .digest('base64url')
}

export function createAdminSessionCookie(event: H3Event, email: string) {
  const payload = {
    email,
    exp: Date.now() + SESSION_TTL_MS,
  }
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  const signature = signPayload(payloadB64)
  const token = `${payloadB64}.${signature}`

  setCookie(event, COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
    secure: process.env.NODE_ENV === 'production',
  })
}

export function clearAdminSessionCookie(event: H3Event) {
  deleteCookie(event, COOKIE_NAME, { path: '/' })
}

export function getAdminSession(event: H3Event): { email: string } | null {
  const token = getCookie(event, COOKIE_NAME)
  if (!token || !token.includes('.')) {
    return null
  }

  const [payloadB64, sig] = token.split('.')
  if (!payloadB64 || !sig) {
    return null
  }

  const expectedSig = signPayload(payloadB64)
  const sigBuf = Buffer.from(sig)
  const expectedBuf = Buffer.from(expectedSig)

  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      email?: string
      exp?: number
    }
    if (!parsed.email || !parsed.exp || parsed.exp < Date.now()) {
      return null
    }
    return { email: parsed.email }
  } catch {
    return null
  }
}

export function requireAdmin(event: H3Event): { email: string } {
  const session = getAdminSession(event)
  if (!session) {
    throw createError({
      statusCode: 401,
      statusMessage: 'غير مصرح — يرجى تسجيل الدخول أولاً',
    })
  }
  return session
}

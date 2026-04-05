import { createServerFn } from '@tanstack/react-start'
import { getStore } from '@netlify/blobs'
import { getCookie, setCookie, deleteCookie } from '@tanstack/react-start/server'

const SESSION_COOKIE = 'shams_admin_session'
const SESSION_TTL = 24 * 60 * 60 * 1000 // 24 hours

export const adminLogin = createServerFn({ method: 'POST' })
  .inputValidator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    const expectedUsername = process.env.ADMIN_USERNAME || 'admin'
    const expectedPassword = process.env.ADMIN_PASSWORD || 'shams@2024'

    if (data.username !== expectedUsername || data.password !== expectedPassword) {
      return { success: false, error: 'Invalid credentials' }
    }

    const token = crypto.randomUUID()
    const store = getStore({ name: 'admin-sessions', consistency: 'strong' })
    await store.setJSON(`session:${token}`, {
      userId: 'admin',
      createdAt: Date.now(),
      expiresAt: Date.now() + SESSION_TTL,
    })

    setCookie(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_TTL / 1000,
    })

    return { success: true }
  })

export const adminLogout = createServerFn({ method: 'POST' }).handler(async () => {
  const token = getCookie(SESSION_COOKIE)
  if (token) {
    const store = getStore({ name: 'admin-sessions', consistency: 'strong' })
    await store.delete(`session:${token}`)
    deleteCookie(SESSION_COOKIE, { path: '/' })
  }
  return { success: true }
})

export const checkAdminSession = createServerFn({ method: 'GET' }).handler(async () => {
  const token = getCookie(SESSION_COOKIE)
  if (!token) return { authenticated: false }

  try {
    const store = getStore({ name: 'admin-sessions', consistency: 'strong' })
    const session = await store.get(`session:${token}`, { type: 'json' }) as any
    if (!session || session.expiresAt < Date.now()) {
      return { authenticated: false }
    }
    return { authenticated: true, userId: session.userId }
  } catch {
    return { authenticated: false }
  }
})

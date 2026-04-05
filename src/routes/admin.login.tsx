import { createFileRoute, redirect, useNavigate, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { adminLogin, checkAdminSession, adminLogout } from '../server/auth.functions'

export const Route = createFileRoute('/admin/login')({
  loader: async () => {
    const session = await checkAdminSession()
    if (session.authenticated) {
      throw redirect({ to: '/admin' })
    }
    return {}
  },
  component: AdminLogin,
})

function AdminLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await adminLogin({ data: { username, password } })
      if (result.success) {
        navigate({ to: '/admin' })
      } else {
        setError(result.error || 'Invalid credentials. Please try again.')
      }
    } catch {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top bar */}
      <div className="bg-[#cc0000] py-4 px-4 text-center">
        <Link to="/" className="text-white text-2xl font-black uppercase tracking-tight">
          SHAMS NEWS LIVE
        </Link>
        <p className="text-red-200 text-xs mt-0.5">Admin Panel</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#cc0000] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🔐</span>
            </div>
            <h1 className="text-2xl font-black text-gray-900">Admin Login</h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to manage SHAMS NEWS</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                autoComplete="username"
                className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000] focus:border-transparent"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000] focus:border-transparent"
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#cc0000] text-white py-3 rounded font-bold text-sm hover:bg-[#990000] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:text-[#cc0000] transition-colors">
              ← Back to SHAMS NEWS LIVE
            </Link>
          </div>
        </div>
      </div>

      {/* Tricolor footer stripe */}
      <div className="flex h-1.5">
        <div className="flex-1 bg-[#ff6600]" />
        <div className="flex-1 bg-white border-t border-b border-gray-200" />
        <div className="flex-1 bg-[#138808]" />
      </div>
    </div>
  )
}

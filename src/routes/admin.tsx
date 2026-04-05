import { createFileRoute, Outlet, Link, useNavigate } from '@tanstack/react-router'
import { LayoutDashboard, LogOut, Plus } from 'lucide-react'
import { adminLogout } from '../server/auth.functions'

export const Route = createFileRoute('/admin')({
  component: AdminLayout,
})

function AdminLayout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await adminLogout()
    navigate({ to: '/admin/login' })
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin header */}
      <header className="bg-[#1a1a2e] text-white py-3 px-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-[#cc0000] font-black text-lg uppercase tracking-tight">
            SHAMS NEWS
          </Link>
          <span className="text-xs px-2 py-0.5 bg-[#cc0000] rounded font-bold uppercase">Admin</span>
        </div>
        <Link to="/" className="text-gray-300 hover:text-white text-sm transition-colors">
          View Site →
        </Link>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-56 min-h-screen bg-white border-r border-gray-200 pt-6 px-3 flex-shrink-0">
          <nav className="space-y-1">
            <Link
              to="/admin"
              className="admin-sidebar-link text-gray-700"
            >
              <LayoutDashboard size={16} />
              Dashboard
            </Link>
            <Link
              to="/admin/articles/new"
              className="admin-sidebar-link text-gray-700"
            >
              <Plus size={16} />
              Add Article
            </Link>
          </nav>

          <div className="mt-auto pt-8">
            <button
              onClick={handleLogout}
              className="admin-sidebar-link text-gray-500 hover:text-[#cc0000] w-full text-left"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs text-gray-500">
            <p className="font-semibold text-gray-700 mb-1">SHAMS NEWS Admin</p>
            <p>Manage your news articles and featured content.</p>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

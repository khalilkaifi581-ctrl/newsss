import { Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { Search, Menu, X } from 'lucide-react'

const CATEGORIES = [
  { key: 'general', label: 'Home' },
  { key: 'politics', label: 'Politics' },
  { key: 'sports', label: 'Sports' },
  { key: 'entertainment', label: 'Entertainment' },
  { key: 'business', label: 'Business' },
  { key: 'technology', label: 'Technology' },
  { key: 'world', label: 'World' },
  { key: 'health', label: 'Health' },
]

export function Header() {
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate({ to: '/search', search: { q: searchQuery.trim() } })
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <header>
      {/* Top bar */}
      <div className="bg-[#1a1a2e] text-white text-xs py-1 px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span>🇮🇳 भारत का विश्वसनीय समाचार</span>
          <span className="text-gray-400 hidden sm:inline">|</span>
          <span className="text-gray-400 hidden sm:inline">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff6600] transition-colors">FB</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff6600] transition-colors">TW</a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff6600] transition-colors">YT</a>
        </div>
      </div>

      {/* Logo + search bar */}
      <div className="bg-white border-b-4 border-[#cc0000] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="flex flex-col leading-tight">
              <span className="text-2xl sm:text-3xl font-black text-[#cc0000] tracking-tight uppercase">
                SHAMS NEWS
              </span>
              <span className="text-[10px] font-bold text-[#ff6600] tracking-[0.3em] uppercase -mt-1">
                ◆ LIVE ◆ LIVE ◆ LIVE ◆
              </span>
            </div>
          </Link>

          {/* Center ad / tagline */}
          <div className="hidden lg:flex flex-1 justify-center">
            <div className="text-center">
              <p className="text-xs text-gray-500 italic">India's Most Trusted News Source</p>
              <p className="text-xs font-bold text-[#138808]">सच की आवाज़ | Sach Ki Awaaz</p>
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search news..."
                  autoFocus
                  className="border border-gray-300 rounded-l px-3 py-1.5 text-sm focus:outline-none focus:border-[#cc0000] w-44 sm:w-64"
                />
                <button
                  type="submit"
                  className="bg-[#cc0000] text-white px-3 py-1.5 rounded-r hover:bg-[#990000] transition-colors"
                >
                  <Search size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="ml-1 text-gray-500 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded text-sm text-gray-600 transition-colors"
              >
                <Search size={15} />
                <span className="hidden sm:inline">Search</span>
              </button>
            )}
            <button
              className="lg:hidden ml-1 p-1.5 text-gray-600"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <nav className="bg-[#cc0000] shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`${menuOpen ? 'flex flex-col py-2' : 'hidden'} lg:flex lg:flex-row lg:items-center lg:overflow-x-auto`}>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                to={cat.key === 'general' ? '/' : '/category/$name'}
                params={cat.key === 'general' ? undefined : { name: cat.key }}
                className="text-white text-sm font-semibold px-4 py-2.5 hover:bg-[#aa0000] transition-colors whitespace-nowrap border-b border-[#aa0000] lg:border-b-0 lg:border-r lg:border-[#aa0000] last:border-r-0"
                onClick={() => setMenuOpen(false)}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}

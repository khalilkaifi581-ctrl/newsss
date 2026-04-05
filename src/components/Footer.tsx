import { Link } from '@tanstack/react-router'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1a1a2e] text-white mt-12">
      {/* Tricolor stripe */}
      <div className="flex h-1.5">
        <div className="flex-1 bg-[#ff6600]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="mb-3">
              <div className="text-2xl font-black text-[#cc0000] tracking-tight uppercase">SHAMS NEWS</div>
              <div className="text-[10px] font-bold text-[#ff6600] tracking-[0.3em] uppercase">◆ LIVE ◆</div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's most trusted digital news platform. Delivering accurate, unbiased news since 2024.
            </p>
            <p className="text-[#ff6600] text-sm font-medium mt-2">सच की आवाज़</p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-[#ff6600]">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Politics', 'Sports', 'Entertainment', 'Business', 'Technology', 'World', 'Health'].map(cat => (
                <li key={cat}>
                  <Link
                    to="/category/$name"
                    params={{ name: cat.toLowerCase() }}
                    className="hover:text-white hover:text-[#ff6600] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-[#ff6600]">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/search" search={{ q: '' }} className="hover:text-white transition-colors">Search</Link></li>
              <li><a href="/admin" className="hover:text-white transition-colors">Admin Panel</a></li>
              <li><a href="/robots.txt" className="hover:text-white transition-colors">Robots.txt</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-[#ff6600]">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>🌐 kaifazmi.online</li>
              <li>📧 news@kaifazmi.online</li>
              <li className="flex gap-3 pt-2">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                   className="bg-[#1877f2] px-3 py-1.5 rounded text-xs font-bold hover:opacity-80 transition-opacity">FB</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                   className="bg-[#1da1f2] px-3 py-1.5 rounded text-xs font-bold hover:opacity-80 transition-opacity">TW</a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                   className="bg-[#ff0000] px-3 py-1.5 rounded text-xs font-bold hover:opacity-80 transition-opacity">YT</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {year} SHAMS NEWS LIVE. All rights reserved.</p>
          <p className="text-xs">Powered by NewsAPI | Deployed on Netlify</p>
        </div>
      </div>
    </footer>
  )
}

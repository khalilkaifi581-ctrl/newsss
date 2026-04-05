import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { searchNews } from '../server/news.functions'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { NewsCard } from '../components/NewsCard'
import { Search } from 'lucide-react'

export const Route = createFileRoute('/search')({
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) || '',
  }),
  head: ({ search }) => ({
    meta: [
      { title: `Search: ${search.q} - SHAMS NEWS LIVE` },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  loaderDeps: ({ search }) => ({ q: search.q }),
  loader: async ({ deps }) => {
    if (!deps.q) return { articles: [], totalResults: 0, query: '' }
    const result = await searchNews({ data: { query: deps.q } })
    return { articles: result.articles, totalResults: result.totalResults, query: deps.q }
  },
  component: SearchPage,
})

function SearchPage() {
  const { articles, totalResults, query } = Route.useLoaderData()
  const navigate = useNavigate()
  const [inputValue, setInputValue] = useState(query)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim()) {
      navigate({ to: '/search', search: { q: inputValue.trim() } })
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* Search header */}
      <div className="bg-[#1a1a2e] py-8">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-white text-xl font-bold mb-4 text-center">Search News</h1>
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Search for news, topics, keywords..."
              className="flex-1 px-4 py-3 rounded-l text-base focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
            />
            <button
              type="submit"
              className="bg-[#cc0000] text-white px-5 py-3 rounded-r font-bold flex items-center gap-2 hover:bg-[#990000] transition-colors"
            >
              <Search size={18} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-[#cc0000]">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">Search</span>
          {query && <><span className="mx-2">›</span><span className="font-medium">{query}</span></>}
        </nav>

        {query ? (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-gray-600">
                {totalResults > 0
                  ? <><strong>{articles.length}</strong> results for "<strong>{query}</strong>"</>
                  : `No results for "${query}"`
                }
              </p>
            </div>

            {articles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {articles.map(article => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-lg">
                <div className="text-5xl mb-3">🔍</div>
                <p className="text-gray-700 font-semibold mb-1">No results found</p>
                <p className="text-gray-500 text-sm">Try different keywords or browse categories below</p>
                <div className="flex flex-wrap gap-2 justify-center mt-6">
                  {['Politics', 'Sports', 'Entertainment', 'Business', 'Technology'].map(cat => (
                    <Link
                      key={cat}
                      to="/category/$name"
                      params={{ name: cat.toLowerCase() }}
                      className="text-sm bg-[#cc0000] text-white px-3 py-1.5 rounded font-medium hover:bg-[#990000] transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg">
            <Search size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-700 font-semibold">Enter a keyword to search for news</p>
            <p className="text-gray-400 text-sm mt-1">Search across thousands of Indian and international news articles</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

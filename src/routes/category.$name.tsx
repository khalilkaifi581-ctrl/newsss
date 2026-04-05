import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { getCategoryNews } from '../server/news.functions'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { NewsCard } from '../components/NewsCard'

const CATEGORY_META: Record<string, { label: string; emoji: string; description: string }> = {
  politics: { label: 'Politics', emoji: '🏛️', description: 'Latest political news from India and around the world.' },
  sports: { label: 'Sports', emoji: '⚽', description: 'Cricket, football, hockey and all sports news.' },
  entertainment: { label: 'Entertainment', emoji: '🎬', description: 'Bollywood, OTT, celebrities and entertainment news.' },
  business: { label: 'Business', emoji: '💼', description: 'Markets, economy, startups and business news.' },
  technology: { label: 'Technology', emoji: '💻', description: 'Tech news, gadgets, AI and digital India.' },
  world: { label: 'World', emoji: '🌍', description: 'International news and global affairs.' },
  health: { label: 'Health', emoji: '🏥', description: 'Health, medicine and wellness news.' },
  general: { label: 'Top News', emoji: '📰', description: 'Top news stories of the day.' },
}

export const Route = createFileRoute('/category/$name')({
  head: ({ params }) => {
    const meta = CATEGORY_META[params.name] || { label: params.name, emoji: '📰', description: '' }
    return {
      meta: [
        { title: `${meta.label} News - SHAMS NEWS LIVE` },
        { name: 'description', content: meta.description },
      ],
    }
  },
  loader: async ({ params }) => {
    const result = await getCategoryNews({ data: { category: params.name } })
    return { articles: result.articles, totalResults: result.totalResults, category: params.name }
  },
  component: CategoryPage,
})

function CategoryPage() {
  const { articles, category } = Route.useLoaderData()
  const [page, setPage] = useState(1)
  const meta = CATEGORY_META[category] || { label: category, emoji: '📰', description: '' }

  const ITEMS_PER_PAGE = 9
  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE)
  const pageArticles = articles.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* Category header */}
      <div className="bg-[#cc0000] text-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{meta.emoji}</span>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-wide">{meta.label}</h1>
              <p className="text-red-200 text-sm">{meta.description}</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-[#cc0000]">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700 font-medium">{meta.label}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            {articles.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-lg">
                <div className="text-5xl mb-3">📰</div>
                <p className="text-gray-500">No articles found in this category.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  {pageArticles.map(article => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 text-sm font-semibold border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      ← Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`px-3 py-2 text-sm font-semibold rounded ${
                          p === page
                            ? 'bg-[#cc0000] text-white'
                            : 'border border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 text-sm font-semibold border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-black text-sm uppercase tracking-wide section-header mb-4">All Categories</h3>
              <div className="space-y-1">
                {Object.entries(CATEGORY_META).map(([key, m]) => (
                  <Link
                    key={key}
                    to="/category/$name"
                    params={{ name: key }}
                    className={`flex items-center gap-2 py-2 px-3 rounded text-sm font-medium transition-colors ${
                      key === category
                        ? 'bg-[#cc0000] text-white'
                        : 'hover:bg-red-50 hover:text-[#cc0000]'
                    }`}
                  >
                    <span>{m.emoji}</span>
                    <span>{m.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

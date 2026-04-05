import { createFileRoute, Link } from '@tanstack/react-router'
import { getTopHeadlines, getCategoryNews } from '../server/news.functions'
import { listCustomArticles } from '../server/articles.functions'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { BreakingTicker } from '../components/BreakingTicker'
import { NewsCard } from '../components/NewsCard'
import type { Article } from '../server/news.functions'

const CATEGORY_SECTIONS = [
  { key: 'politics', label: 'Politics', emoji: '🏛️' },
  { key: 'sports', label: 'Sports', emoji: '⚽' },
  { key: 'entertainment', label: 'Entertainment', emoji: '🎬' },
  { key: 'business', label: 'Business', emoji: '💼' },
  { key: 'technology', label: 'Technology', emoji: '💻' },
  { key: 'world', label: 'World News', emoji: '🌍' },
]

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'SHAMS NEWS LIVE - Breaking News, Latest Indian News' },
      { name: 'description', content: 'Get latest breaking news from India. Politics, Sports, Entertainment, Business, Technology and more on SHAMS NEWS LIVE.' },
    ],
  }),
  loader: async () => {
    const [headlines, customArticles, ...categoryResults] = await Promise.all([
      getTopHeadlines(),
      listCustomArticles().catch(() => []),
      ...CATEGORY_SECTIONS.map(cat =>
        getCategoryNews({ data: { category: cat.key } }).catch(() => ({ articles: [], totalResults: 0 }))
      ),
    ])

    // Merge custom articles into headlines (featured ones at the top)
    const featuredCustom = customArticles.filter(a => a.featured)
    const allHeadlines = [...featuredCustom, ...headlines].slice(0, 20)

    const categories = CATEGORY_SECTIONS.map((cat, i) => ({
      ...cat,
      articles: (categoryResults[i] as any).articles as Article[],
    }))

    return { headlines: allHeadlines, categories }
  },
  component: HomePage,
})

function HomePage() {
  const { headlines, categories } = Route.useLoaderData()

  const heroArticle = headlines[0]
  const featuredArticles = headlines.slice(1, 5)
  const sidebarArticles = headlines.slice(5, 15)

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <BreakingTicker articles={headlines} />

      <main className="max-w-7xl mx-auto px-4 py-6">

        {/* Hero Section */}
        {heroArticle && (
          <section className="mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Main hero */}
              <div className="lg:col-span-2">
                <Link
                  to="/news/$articleId"
                  params={{ articleId: heroArticle.id }}
                  className="group block relative rounded-lg overflow-hidden"
                >
                  <div className="h-72 sm:h-96 relative">
                    {heroArticle.urlToImage ? (
                      <img
                        src={heroArticle.urlToImage}
                        alt={heroArticle.title}
                        className="w-full h-full object-cover"
                        loading="eager"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#cc0000] to-[#1a1a2e] flex items-center justify-center">
                        <span className="text-8xl">📰</span>
                      </div>
                    )}
                    <div className="hero-gradient absolute inset-0" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      {heroArticle.category && (
                        <span className="bg-[#cc0000] text-white text-xs font-bold uppercase px-2 py-0.5 rounded mb-2 inline-block">
                          {heroArticle.category}
                        </span>
                      )}
                      <h1 className="text-white text-xl sm:text-2xl font-black leading-tight group-hover:text-[#ffcc00] transition-colors mb-2">
                        {heroArticle.title}
                      </h1>
                      <p className="text-gray-300 text-sm line-clamp-2 hidden sm:block">
                        {heroArticle.description}
                      </p>
                      <div className="text-gray-400 text-xs mt-2">
                        {heroArticle.source.name} · {new Date(heroArticle.publishedAt).toLocaleDateString('en-IN')}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Featured articles sidebar */}
              <div className="flex flex-col gap-3">
                {featuredArticles.map((article) => (
                  <Link
                    key={article.id}
                    to="/news/$articleId"
                    params={{ articleId: article.id }}
                    className="group flex gap-3 bg-white rounded-lg p-3 border border-gray-200 news-card"
                  >
                    <div className="flex-shrink-0 w-24 h-20 rounded overflow-hidden">
                      {article.urlToImage ? (
                        <img src={article.urlToImage} alt={article.title} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-2xl">📰</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 group-hover:text-[#cc0000] transition-colors line-clamp-2 leading-tight">
                        {article.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{article.source.name}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Main content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-10">
            {categories.map(({ key, label, emoji, articles }) => (
              articles.length > 0 && (
                <section key={key}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-black text-gray-900 section-header uppercase tracking-wide">
                      {emoji} {label}
                    </h2>
                    <Link
                      to="/category/$name"
                      params={{ name: key }}
                      className="text-sm text-[#cc0000] font-semibold hover:underline"
                    >
                      See All →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {articles.slice(0, 3).map((article) => (
                      <NewsCard key={article.id} article={article} />
                    ))}
                  </div>
                </section>
              )
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Latest news */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="text-base font-black uppercase tracking-wide text-gray-900 section-header mb-4">
                Latest News
              </h3>
              <div className="sidebar-scroll divide-y divide-gray-100">
                {sidebarArticles.map(article => (
                  <NewsCard key={article.id} article={article} variant="compact" />
                ))}
              </div>
            </div>

            {/* Category quick links */}
            <div className="bg-[#1a1a2e] rounded-lg p-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#ff6600] mb-3">Browse Topics</h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_SECTIONS.map(cat => (
                  <Link
                    key={cat.key}
                    to="/category/$name"
                    params={{ name: cat.key }}
                    className="text-xs bg-white/10 text-white hover:bg-[#cc0000] px-2.5 py-1 rounded transition-colors font-medium"
                  >
                    {cat.emoji} {cat.label}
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

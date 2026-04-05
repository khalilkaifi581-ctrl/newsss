import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getArticleById } from '../server/news.functions'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { NewsCard } from '../components/NewsCard'
import type { Article } from '../server/news.functions'

export const Route = createFileRoute('/news/$articleId')({
  head: ({ loaderData }) => ({
    meta: loaderData?.article ? [
      { title: `${loaderData.article.title} - SHAMS NEWS LIVE` },
      { name: 'description', content: loaderData.article.description || '' },
      { property: 'og:title', content: loaderData.article.title },
      { property: 'og:description', content: loaderData.article.description || '' },
      { property: 'og:image', content: loaderData.article.urlToImage || '' },
      { property: 'og:type', content: 'article' },
      { name: 'twitter:title', content: loaderData.article.title },
      { name: 'twitter:description', content: loaderData.article.description || '' },
    ] : [{ title: 'Article - SHAMS NEWS LIVE' }],
  }),
  loader: async ({ params }) => {
    const article = await getArticleById({ data: { id: params.articleId } })
    if (!article) throw notFound()
    return { article }
  },
  component: ArticlePage,
  notFoundComponent: () => (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">📰</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Article Not Found</h1>
        <p className="text-gray-500 mb-6">This article may have expired from cache. Please go back and try again.</p>
        <Link to="/" className="bg-[#cc0000] text-white px-6 py-2 rounded font-semibold hover:bg-[#990000] transition-colors">
          Back to Home
        </Link>
      </div>
      <Footer />
    </div>
  ),
})

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  } catch {
    return dateStr
  }
}

function ShareButtons({ article }: { article: Article }) {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const text = encodeURIComponent(article.title)
  const encodedUrl = encodeURIComponent(url)

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-sm font-semibold text-gray-600">Share:</span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank" rel="noopener noreferrer"
        className="bg-[#1877f2] text-white text-xs px-3 py-1.5 rounded font-bold hover:opacity-80 transition-opacity"
      >Facebook</a>
      <a
        href={`https://twitter.com/intent/tweet?text=${text}&url=${encodedUrl}`}
        target="_blank" rel="noopener noreferrer"
        className="bg-[#1da1f2] text-white text-xs px-3 py-1.5 rounded font-bold hover:opacity-80 transition-opacity"
      >Twitter</a>
      <a
        href={`https://api.whatsapp.com/send?text=${text}%20${encodedUrl}`}
        target="_blank" rel="noopener noreferrer"
        className="bg-[#25d366] text-white text-xs px-3 py-1.5 rounded font-bold hover:opacity-80 transition-opacity"
      >WhatsApp</a>
    </div>
  )
}

function ArticlePage() {
  const { article } = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-4 flex items-center gap-2">
          <Link to="/" className="hover:text-[#cc0000]">Home</Link>
          <span>›</span>
          {article.category && (
            <>
              <Link to="/category/$name" params={{ name: article.category }} className="hover:text-[#cc0000] capitalize">
                {article.category}
              </Link>
              <span>›</span>
            </>
          )}
          <span className="text-gray-400 line-clamp-1">{article.title.substring(0, 40)}...</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Article */}
          <article className="lg:col-span-3">
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
              {/* Hero image */}
              {article.urlToImage && (
                <div className="h-64 sm:h-96 relative overflow-hidden">
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-5 sm:p-8">
                {/* Category + source */}
                <div className="flex items-center gap-3 mb-3">
                  {article.category && (
                    <span className="bg-[#cc0000] text-white text-xs font-bold uppercase px-2 py-0.5 rounded">
                      {article.category}
                    </span>
                  )}
                  <span className="text-xs text-gray-500 font-semibold">{article.source.name}</span>
                  {article.isCustom && (
                    <span className="bg-[#138808] text-white text-xs font-bold px-2 py-0.5 rounded">
                      EXCLUSIVE
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight mb-4">
                  {article.title}
                </h1>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 pb-4 border-b border-gray-200">
                  {article.author && <span>By <strong>{article.author}</strong></span>}
                  <span>{formatDate(article.publishedAt)}</span>
                </div>

                {/* Share buttons */}
                <div className="mb-6">
                  <ShareButtons article={article} />
                </div>

                {/* Description */}
                {article.description && (
                  <p className="text-lg text-gray-700 font-medium leading-relaxed mb-5 border-l-4 border-[#cc0000] pl-4">
                    {article.description}
                  </p>
                )}

                {/* Content */}
                <div className="prose max-w-none text-gray-700 leading-relaxed">
                  {article.content ? (
                    <p className="whitespace-pre-line">
                      {article.content.replace(/\[\+\d+ chars\]$/, '')}
                    </p>
                  ) : (
                    <p className="text-gray-500 italic">
                      Full article content is available at the original source.
                    </p>
                  )}
                </div>

                {/* Read original */}
                {article.url && article.url !== '#' && (
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#cc0000] text-white px-5 py-2.5 rounded font-semibold hover:bg-[#990000] transition-colors"
                    >
                      Read Full Article at {article.source.name} →
                    </a>
                  </div>
                )}

                {/* Share again at bottom */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <ShareButtons article={article} />
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-black text-sm uppercase tracking-wide section-header mb-4">Browse Categories</h3>
              <div className="space-y-1">
                {['Politics', 'Sports', 'Entertainment', 'Business', 'Technology', 'World'].map(cat => (
                  <Link
                    key={cat}
                    to="/category/$name"
                    params={{ name: cat.toLowerCase() }}
                    className="block text-sm py-2 px-3 rounded hover:bg-red-50 hover:text-[#cc0000] font-medium transition-colors border-b border-gray-100 last:border-b-0"
                  >
                    {cat}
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

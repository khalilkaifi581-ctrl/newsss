import { Link } from '@tanstack/react-router'
import type { Article } from '../server/news.functions'

const CATEGORY_COLORS: Record<string, string> = {
  politics: 'bg-purple-600',
  sports: 'bg-green-600',
  entertainment: 'bg-pink-600',
  business: 'bg-blue-600',
  technology: 'bg-indigo-600',
  world: 'bg-orange-600',
  health: 'bg-teal-600',
  general: 'bg-gray-600',
}

interface NewsCardProps {
  article: Article
  variant?: 'default' | 'compact' | 'horizontal'
}

function formatTime(dateStr: string): string {
  try {
    const date = new Date(dateStr)
    const diff = Date.now() - date.getTime()
    const hours = Math.floor(diff / 3600000)
    const minutes = Math.floor(diff / 60000)
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  } catch {
    return ''
  }
}

function NewsImage({ src, alt, className }: { src: string | null; alt: string; className: string }) {
  if (!src) {
    return (
      <div className={`${className} bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center`}>
        <span className="text-4xl">📰</span>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      className={`${className} news-image`}
      loading="lazy"
      onError={(e) => {
        const target = e.currentTarget as HTMLImageElement
        target.style.display = 'none'
        const parent = target.parentElement
        if (parent) {
          parent.innerHTML = `<div class="${className} bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center"><span class="text-4xl">📰</span></div>`
        }
      }}
    />
  )
}

export function NewsCard({ article, variant = 'default' }: NewsCardProps) {
  const categoryColor = CATEGORY_COLORS[article.category || 'general'] || 'bg-gray-600'

  if (variant === 'compact') {
    return (
      <Link
        to="/news/$articleId"
        params={{ articleId: article.id }}
        className="flex gap-3 group py-3 border-b border-gray-200 last:border-b-0"
      >
        <div className="flex-shrink-0 w-20 h-16 rounded overflow-hidden">
          <NewsImage src={article.urlToImage} alt={article.title} className="w-full h-full" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 group-hover:text-[#cc0000] transition-colors line-clamp-2 leading-snug">
            {article.title}
          </p>
          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
            <span>{article.source.name}</span>
            <span>·</span>
            <span>{formatTime(article.publishedAt)}</span>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'horizontal') {
    return (
      <Link
        to="/news/$articleId"
        params={{ articleId: article.id }}
        className="flex gap-4 group news-card bg-white rounded overflow-hidden border border-gray-200"
      >
        <div className="flex-shrink-0 w-36 sm:w-48 h-28 overflow-hidden">
          <NewsImage src={article.urlToImage} alt={article.title} className="w-full h-full" />
        </div>
        <div className="flex-1 p-3 min-w-0">
          {article.category && (
            <span className={`category-badge text-white ${categoryColor} inline-block mb-1`}>
              {article.category}
            </span>
          )}
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#cc0000] transition-colors line-clamp-2 leading-snug mb-1">
            {article.title}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 hidden sm:block">{article.description}</p>
          <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
            <span>{article.source.name}</span>
            <span>·</span>
            <span>{formatTime(article.publishedAt)}</span>
          </div>
        </div>
      </Link>
    )
  }

  // Default card
  return (
    <Link
      to="/news/$articleId"
      params={{ articleId: article.id }}
      className="block bg-white rounded-lg overflow-hidden border border-gray-200 news-card group"
    >
      <div className="h-48 overflow-hidden relative">
        <NewsImage src={article.urlToImage} alt={article.title} className="w-full h-full" />
        {article.category && (
          <span className={`category-badge text-white ${categoryColor} absolute top-2 left-2`}>
            {article.category}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 group-hover:text-[#cc0000] transition-colors line-clamp-2 leading-snug mb-2">
          {article.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{article.description}</p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="font-medium">{article.source.name}</span>
          <span>{formatTime(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  )
}

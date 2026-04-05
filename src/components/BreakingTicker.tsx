import type { Article } from '../server/news.functions'

interface BreakingTickerProps {
  articles: Article[]
}

export function BreakingTicker({ articles }: BreakingTickerProps) {
  if (!articles.length) return null

  const headlines = articles.slice(0, 10).map(a => a.title).join('  ●  ')

  return (
    <div className="bg-[#cc0000] text-white flex items-stretch overflow-hidden">
      {/* Label */}
      <div className="flex-shrink-0 bg-[#990000] px-3 py-2 flex items-center gap-1.5 z-10">
        <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
        <span className="text-xs font-black uppercase tracking-widest whitespace-nowrap">Breaking</span>
      </div>

      {/* Scrolling text */}
      <div className="flex-1 overflow-hidden py-2 relative">
        <div className="ticker-animate text-sm font-medium">
          {headlines}  ●  {headlines}
        </div>
      </div>
    </div>
  )
}

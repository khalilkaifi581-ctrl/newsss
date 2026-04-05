import { createServerFn } from '@tanstack/react-start'
import { getStore } from '@netlify/blobs'

const NEWS_API_BASE = 'https://newsapi.org/v2'

export interface Article {
  id: string
  title: string
  description: string | null
  content: string | null
  url: string
  urlToImage: string | null
  publishedAt: string
  source: { id: string | null; name: string }
  author: string | null
  category?: string
  isCustom?: boolean
}

async function articleHash(url: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(url)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 20)
}

function getMockArticles(category?: string): Article[] {
  const baseArticles: Article[] = [
    {
      id: 'mock1',
      title: 'India GDP Growth Surpasses 8% Mark in Latest Quarter',
      description: "India's economy continues to show strong momentum with GDP growth exceeding 8% for the third consecutive quarter, driven by robust manufacturing and services sectors.",
      content: "India's economy has demonstrated remarkable resilience with GDP growth exceeding analyst expectations. The government's infrastructure push and digital economy expansion have been key drivers.",
      url: '#',
      urlToImage: 'https://picsum.photos/seed/india1/800/500',
      publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams News' },
      author: 'Shams News Desk',
      category: 'business',
    },
    {
      id: 'mock2',
      title: 'Indian Cricket Team Sets New World Record in Test Series',
      description: 'The Indian cricket team achieved a historic milestone by winning the Test series with an unprecedented clean sweep, breaking multiple records.',
      content: 'India dominated the four-match Test series, with stellar performances across batting, bowling, and fielding departments.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/cricket/800/500',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Sports' },
      author: 'Sports Desk',
      category: 'sports',
    },
    {
      id: 'mock3',
      title: 'Bollywood Blockbuster Breaks All Box Office Records',
      description: 'The latest Bollywood release has shattered all previous box office records, earning over ₹500 crore in its opening weekend.',
      content: "The mega-budget production has become the highest-grossing Indian film of all time, with audiences across the country and diaspora abroad flocking to theatres.",
      url: '#',
      urlToImage: 'https://picsum.photos/seed/bollywood/800/500',
      publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Entertainment' },
      author: 'Entertainment Desk',
      category: 'entertainment',
    },
    {
      id: 'mock4',
      title: 'Parliament Passes Landmark Digital Privacy Bill',
      description: 'The Indian Parliament has passed the Digital Personal Data Protection Bill, establishing comprehensive privacy rights for citizens.',
      content: 'The landmark legislation introduces strict data protection norms for companies handling personal data of Indian citizens, with significant penalties for violations.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/parliament/800/500',
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Politics' },
      author: 'Political Desk',
      category: 'politics',
    },
    {
      id: 'mock5',
      title: 'ISRO Successfully Launches Mission to Study Sun-Earth Dynamics',
      description: 'The Indian Space Research Organisation has successfully launched its latest mission, placing a satellite in orbit to study solar-terrestrial interactions.',
      content: 'ISRO continues its stellar run of successful launches with another milestone mission that will study the dynamics between the Sun and Earth for the next five years.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/isro/800/500',
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Technology' },
      author: 'Science Desk',
      category: 'technology',
    },
    {
      id: 'mock6',
      title: 'India Assumes G20 Presidency: Key Priorities Announced',
      description: "India has outlined its priorities for G20 presidency, focusing on climate finance, digital public infrastructure, and sustainable development.",
      content: "The Prime Minister unveiled the key agenda items that India will champion during its G20 presidency, with a special focus on the Global South's concerns.",
      url: '#',
      urlToImage: 'https://picsum.photos/seed/g20/800/500',
      publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams World' },
      author: 'Foreign Affairs Desk',
      category: 'world',
    },
    {
      id: 'mock7',
      title: 'Supreme Court Delivers Landmark Ruling on Reservation Policy',
      description: 'The Supreme Court of India has issued a landmark judgment on the interpretation of reservation policies in educational institutions.',
      content: 'The five-judge constitutional bench delivered a unanimous ruling that clarifies the extent and scope of affirmative action policies in India.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/court/800/500',
      publishedAt: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Legal' },
      author: 'Legal Affairs Desk',
      category: 'politics',
    },
    {
      id: 'mock8',
      title: 'UPI Transactions Hit New Monthly High of ₹20 Lakh Crore',
      description: 'The Unified Payments Interface platform processed a record number of transactions this month, signaling India\'s digital payments boom.',
      content: 'India\'s digital payments ecosystem continues to grow at an unprecedented rate, with UPI now processing over 12 billion transactions per month.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/upi/800/500',
      publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Business' },
      author: 'Finance Desk',
      category: 'business',
    },
    {
      id: 'mock9',
      title: 'National Sports Day: PM Felicitates Olympic Medal Winners',
      description: 'On National Sports Day, the Prime Minister honored India\'s Olympic medal winners and announced enhanced sports scholarships.',
      content: 'The government has doubled sports scholarships and announced new state-of-the-art training facilities for elite athletes across the country.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/sports2/800/500',
      publishedAt: new Date(Date.now() - 9 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Sports' },
      author: 'Sports Desk',
      category: 'sports',
    },
    {
      id: 'mock10',
      title: 'India\'s Startup Ecosystem Ranks 3rd Globally, Unicorns Soar',
      description: 'India\'s startup ecosystem has climbed to third position globally with over 100 unicorns and record venture capital investments.',
      content: 'India\'s vibrant startup ecosystem continues to attract global investors, with new unicorns emerging in sectors like fintech, edtech, and healthtech.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/startup/800/500',
      publishedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Technology' },
      author: 'Tech Desk',
      category: 'technology',
    },
    {
      id: 'mock11',
      title: 'Heavy Monsoon Rains Bring Relief to Drought-Hit States',
      description: 'The southwest monsoon has brought much-needed relief to drought-affected regions across central India.',
      content: 'After weeks of below-normal rainfall, the monsoon has strengthened, bringing relief to farmers and replenishing water reservoirs across drought-hit states.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/monsoon/800/500',
      publishedAt: new Date(Date.now() - 11 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams News' },
      author: 'National Desk',
      category: 'general',
    },
    {
      id: 'mock12',
      title: 'New Education Policy: Schools Adopt Mother Tongue Learning',
      description: 'Schools across 15 states have begun implementing the mother tongue education policy under the National Education Policy 2020.',
      content: 'The NEP 2020 implementation gains momentum as thousands of schools switch to regional language-medium instruction for primary education.',
      url: '#',
      urlToImage: 'https://picsum.photos/seed/education/800/500',
      publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      source: { id: null, name: 'Shams Education' },
      author: 'Education Desk',
      category: 'general',
    },
  ]

  if (category && category !== 'general') {
    const filtered = baseArticles.filter(a => a.category === category)
    return filtered.length > 0 ? filtered : baseArticles.slice(0, 6)
  }
  return baseArticles
}

async function fetchFromApi(urlPath: string, cacheKey: string, ttlMs = 20 * 60 * 1000) {
  const apiKey = process.env.NEWS_API_KEY
  if (!apiKey) {
    return getMockArticles()
  }

  try {
    const store = getStore('news-cache')
    const cached = await store.get(cacheKey, { type: 'json' }) as any
    if (cached && cached._cachedAt && (Date.now() - cached._cachedAt) < ttlMs) {
      return cached.data as Article[]
    }

    const res = await fetch(`${NEWS_API_BASE}${urlPath}`, {
      headers: { 'X-Api-Key': apiKey },
    })
    const json = await res.json()

    if (json.status !== 'ok' || !json.articles) {
      return getMockArticles()
    }

    const articlesWithIds = await Promise.all(
      (json.articles as any[]).map(async (a) => {
        const id = a.url ? await articleHash(a.url) : `api-${Date.now()}`
        return { ...a, id } as Article
      })
    )

    // Cache individual articles
    const cacheStore = getStore('news-cache')
    await Promise.all(
      articlesWithIds.map(a => cacheStore.setJSON(`article:${a.id}`, a))
    )

    // Cache the listing
    await cacheStore.setJSON(cacheKey, { data: articlesWithIds, _cachedAt: Date.now() })

    return articlesWithIds
  } catch (err) {
    console.error('NewsAPI error:', err)
    return getMockArticles()
  }
}

export const getTopHeadlines = createServerFn({ method: 'GET' }).handler(async () => {
  return fetchFromApi('/top-headlines?country=in&pageSize=20', 'headlines:india')
})

export const getCategoryNews = createServerFn({ method: 'GET' })
  .inputValidator((data: { category: string; page?: number }) => data)
  .handler(async ({ data }) => {
    const page = data.page || 1
    const articles = await fetchFromApi(
      `/top-headlines?country=in&category=${data.category}&pageSize=12&page=${page}`,
      `category:${data.category}:${page}`
    )
    if (!process.env.NEWS_API_KEY) {
      const mocked = getMockArticles(data.category)
      return { articles: mocked, totalResults: mocked.length }
    }
    return { articles, totalResults: articles.length }
  })

export const searchNews = createServerFn({ method: 'GET' })
  .inputValidator((data: { query: string; page?: number }) => data)
  .handler(async ({ data }) => {
    const apiKey = process.env.NEWS_API_KEY
    if (!apiKey) {
      const mocked = getMockArticles()
      const q = data.query.toLowerCase()
      const filtered = mocked.filter(
        a => a.title.toLowerCase().includes(q) || (a.description || '').toLowerCase().includes(q)
      )
      return { articles: filtered, totalResults: filtered.length }
    }

    try {
      const page = data.page || 1
      const res = await fetch(
        `${NEWS_API_BASE}/everything?q=${encodeURIComponent(data.query)}&language=en&sortBy=publishedAt&pageSize=20&page=${page}`,
        { headers: { 'X-Api-Key': apiKey } }
      )
      const json = await res.json()

      if (json.status !== 'ok') return { articles: [], totalResults: 0 }

      const articlesWithIds = await Promise.all(
        (json.articles as any[]).map(async (a) => ({
          ...a,
          id: await articleHash(a.url),
        }))
      )

      const store = getStore('news-cache')
      await Promise.all(articlesWithIds.map(a => store.setJSON(`article:${a.id}`, a)))

      return { articles: articlesWithIds as Article[], totalResults: json.totalResults || 0 }
    } catch {
      return { articles: [], totalResults: 0 }
    }
  })

export const getArticleById = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }): Promise<Article | null> => {
    const { id } = data

    // Custom articles
    if (id.startsWith('custom-')) {
      const store = getStore({ name: 'custom-articles', consistency: 'strong' })
      const article = await store.get(id.slice(7), { type: 'json' }) as Article | null
      return article
    }

    // Mock articles
    if (id.startsWith('mock')) {
      const mocked = getMockArticles()
      return mocked.find(a => a.id === id) || null
    }

    // Cached API articles
    const store = getStore('news-cache')
    const article = await store.get(`article:${id}`, { type: 'json' }) as Article | null
    return article
  })

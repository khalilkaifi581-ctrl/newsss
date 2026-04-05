import { createServerFn } from '@tanstack/react-start'
import { getStore } from '@netlify/blobs'
import type { Article } from './news.functions'

export interface CustomArticle extends Article {
  isCustom: true
  createdAt: string
  updatedAt: string
  featured: boolean
}

function generateId(): string {
  return crypto.randomUUID().replace(/-/g, '').substring(0, 16)
}

export const listCustomArticles = createServerFn({ method: 'GET' }).handler(async () => {
  const store = getStore({ name: 'custom-articles', consistency: 'strong' })
  const { blobs } = await store.list()

  const articles = await Promise.all(
    blobs.map(async (blob) => {
      const article = await store.get(blob.key, { type: 'json' }) as CustomArticle | null
      return article
    })
  )

  return articles
    .filter(Boolean)
    .sort((a, b) => new Date(b!.createdAt).getTime() - new Date(a!.createdAt).getTime()) as CustomArticle[]
})

export const createCustomArticle = createServerFn({ method: 'POST' })
  .inputValidator((data: {
    title: string
    description: string
    content: string
    urlToImage?: string
    category: string
    author?: string
    featured?: boolean
    url?: string
  }) => data)
  .handler(async ({ data }) => {
    const store = getStore({ name: 'custom-articles', consistency: 'strong' })
    const id = generateId()
    const now = new Date().toISOString()

    const article: CustomArticle = {
      id: `custom-${id}`,
      title: data.title,
      description: data.description,
      content: data.content,
      url: data.url || '#',
      urlToImage: data.urlToImage || null,
      publishedAt: now,
      source: { id: null, name: 'SHAMS NEWS LIVE' },
      author: data.author || 'Admin',
      category: data.category,
      isCustom: true,
      createdAt: now,
      updatedAt: now,
      featured: data.featured || false,
    }

    await store.setJSON(id, article)
    return article
  })

export const updateCustomArticle = createServerFn({ method: 'POST' })
  .inputValidator((data: {
    id: string
    title?: string
    description?: string
    content?: string
    urlToImage?: string
    category?: string
    author?: string
    featured?: boolean
  }) => data)
  .handler(async ({ data }) => {
    const store = getStore({ name: 'custom-articles', consistency: 'strong' })
    const rawId = data.id.startsWith('custom-') ? data.id.slice(7) : data.id
    const existing = await store.get(rawId, { type: 'json' }) as CustomArticle | null

    if (!existing) throw new Error('Article not found')

    const updated: CustomArticle = {
      ...existing,
      ...data,
      id: existing.id,
      updatedAt: new Date().toISOString(),
    }

    await store.setJSON(rawId, updated)
    return updated
  })

export const deleteCustomArticle = createServerFn({ method: 'POST' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const store = getStore({ name: 'custom-articles', consistency: 'strong' })
    const rawId = data.id.startsWith('custom-') ? data.id.slice(7) : data.id
    await store.delete(rawId)
    return { success: true }
  })

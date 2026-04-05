import { createFileRoute, Link, redirect, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { checkAdminSession } from '../server/auth.functions'
import { createCustomArticle } from '../server/articles.functions'

const CATEGORIES = ['politics', 'sports', 'entertainment', 'business', 'technology', 'world', 'health', 'general']

export const Route = createFileRoute('/admin/articles/new')({
  loader: async () => {
    const session = await checkAdminSession()
    if (!session.authenticated) {
      throw redirect({ to: '/admin/login' })
    }
    return {}
  },
  component: NewArticlePage,
})

function NewArticlePage() {
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    title: '',
    description: '',
    content: '',
    urlToImage: '',
    category: 'general',
    author: '',
    url: '',
    featured: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required.')
      return
    }
    setSaving(true)
    setError('')
    try {
      await createCustomArticle({ data: form })
      navigate({ to: '/admin' })
    } catch {
      setError('Failed to create article. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Add New Article</h1>
          <p className="text-gray-500 text-sm mt-0.5">Create a custom news article</p>
        </div>
        <Link to="/admin" className="text-sm text-gray-500 hover:text-gray-700">← Back</Link>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Headline / Title <span className="text-[#cc0000]">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
            placeholder="Enter news headline..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Description / Summary <span className="text-[#cc0000]">*</span>
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
            placeholder="Short summary of the article..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Full Content
          </label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows={8}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
            placeholder="Write the full article content here..."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat} className="capitalize">{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Author</label>
            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
              placeholder="Author name"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Image URL</label>
          <input
            type="url"
            name="urlToImage"
            value={form.urlToImage}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Source URL (optional)</label>
          <input
            type="url"
            name="url"
            value={form.url}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc0000]"
            placeholder="https://source.com/article"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="featured"
            id="featured"
            checked={form.featured}
            onChange={handleChange}
            className="w-4 h-4 accent-[#cc0000]"
          />
          <label htmlFor="featured" className="text-sm font-semibold text-gray-700">
            Feature this article on homepage
          </label>
        </div>

        <div className="flex gap-3 pt-2 border-t border-gray-200">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#cc0000] text-white px-6 py-2.5 rounded font-bold text-sm hover:bg-[#990000] transition-colors disabled:opacity-60"
          >
            {saving ? 'Publishing...' : 'Publish Article'}
          </button>
          <Link
            to="/admin"
            className="px-6 py-2.5 rounded font-bold text-sm border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

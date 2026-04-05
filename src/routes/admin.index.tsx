import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import { checkAdminSession } from '../server/auth.functions'
import { listCustomArticles, deleteCustomArticle, updateCustomArticle } from '../server/articles.functions'
import { Newspaper, Trash2, Edit, Star, StarOff, Plus, Eye } from 'lucide-react'
import type { CustomArticle } from '../server/articles.functions'

export const Route = createFileRoute('/admin/')({
  loader: async () => {
    const session = await checkAdminSession()
    if (!session.authenticated) {
      throw redirect({ to: '/admin/login' })
    }
    const articles = await listCustomArticles()
    return { articles }
  },
  component: AdminDashboard,
})

function AdminDashboard() {
  const { articles: initialArticles } = Route.useLoaderData()
  const [articles, setArticles] = useState<CustomArticle[]>(initialArticles)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const showMsg = (type: 'success' | 'error', text: string) => {
    setMsg({ type, text })
    setTimeout(() => setMsg(null), 3000)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this article?')) return
    setDeleting(id)
    try {
      await deleteCustomArticle({ data: { id } })
      setArticles(prev => prev.filter(a => a.id !== id))
      showMsg('success', 'Article deleted successfully.')
    } catch {
      showMsg('error', 'Failed to delete article.')
    } finally {
      setDeleting(null)
    }
  }

  const handleToggleFeatured = async (article: CustomArticle) => {
    try {
      const updated = await updateCustomArticle({ data: { id: article.id, featured: !article.featured } })
      setArticles(prev => prev.map(a => a.id === updated.id ? updated : a))
      showMsg('success', `Article ${updated.featured ? 'featured' : 'unfeatured'}.`)
    } catch {
      showMsg('error', 'Failed to update article.')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">Manage your custom news articles</p>
        </div>
        <Link
          to="/admin/articles/new"
          className="flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2 rounded font-semibold hover:bg-[#990000] transition-colors"
        >
          <Plus size={16} />
          Add Article
        </Link>
      </div>

      {/* Notification */}
      {msg && (
        <div className={`mb-4 p-3 rounded text-sm font-medium ${
          msg.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {msg.text}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Newspaper size={18} className="text-[#cc0000]" />
            <span className="text-sm text-gray-500">Total Articles</span>
          </div>
          <p className="text-2xl font-black text-gray-900">{articles.length}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Star size={18} className="text-[#ff6600]" />
            <span className="text-sm text-gray-500">Featured</span>
          </div>
          <p className="text-2xl font-black text-gray-900">{articles.filter(a => a.featured).length}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 mb-1">
            <Eye size={18} className="text-blue-500" />
            <span className="text-sm text-gray-500">Published</span>
          </div>
          <p className="text-2xl font-black text-gray-900">{articles.length}</p>
        </div>
      </div>

      {/* Articles table */}
      {articles.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-10 text-center">
          <Newspaper size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-600 font-semibold mb-1">No custom articles yet</p>
          <p className="text-gray-400 text-sm mb-4">Add your first article to get started</p>
          <Link
            to="/admin/articles/new"
            className="inline-flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2 rounded font-semibold hover:bg-[#990000] transition-colors"
          >
            <Plus size={15} />
            Add First Article
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-bold text-gray-700">Title</th>
                  <th className="text-left px-4 py-3 font-bold text-gray-700 hidden sm:table-cell">Category</th>
                  <th className="text-left px-4 py-3 font-bold text-gray-700 hidden md:table-cell">Author</th>
                  <th className="text-left px-4 py-3 font-bold text-gray-700 hidden lg:table-cell">Date</th>
                  <th className="text-center px-4 py-3 font-bold text-gray-700">Featured</th>
                  <th className="text-right px-4 py-3 font-bold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {articles.map(article => (
                  <tr key={article.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900 line-clamp-1">{article.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-1 sm:hidden">{article.category}</p>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="bg-red-50 text-[#cc0000] text-xs font-bold px-2 py-0.5 rounded capitalize">
                        {article.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{article.author}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs hidden lg:table-cell">
                      {new Date(article.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleToggleFeatured(article)}
                        className="p-1.5 rounded hover:bg-gray-100 transition-colors"
                        title={article.featured ? 'Remove from featured' : 'Add to featured'}
                      >
                        {article.featured
                          ? <Star size={16} className="text-[#ff6600] fill-[#ff6600]" />
                          : <StarOff size={16} className="text-gray-300" />
                        }
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to="/news/$articleId"
                          params={{ articleId: article.id }}
                          className="p-1.5 rounded hover:bg-blue-50 text-blue-500 transition-colors"
                          title="View article"
                        >
                          <Eye size={15} />
                        </Link>
                        <Link
                          to="/admin/articles/$id/edit"
                          params={{ id: article.id.replace('custom-', '') }}
                          className="p-1.5 rounded hover:bg-yellow-50 text-yellow-600 transition-colors"
                          title="Edit article"
                        >
                          <Edit size={15} />
                        </Link>
                        <button
                          onClick={() => handleDelete(article.id)}
                          disabled={deleting === article.id}
                          className="p-1.5 rounded hover:bg-red-50 text-[#cc0000] transition-colors disabled:opacity-50"
                          title="Delete article"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

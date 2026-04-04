// app/dashboard/tours/new/page.js
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewTourPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const formData = new FormData(e.target)
    const data = {
      name: formData.get('name'),
      category: formData.get('category'),
      price: Number(formData.get('price')),
      description: formData.get('description'),
      emoji: formData.get('emoji') || '🎟️',
      available: formData.get('available') === 'on',
    }

    try {
      const response = await fetch('/api/tours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Помилка створення')
      }

      router.push('/dashboard/tours')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Link href="/dashboard/tours" className="text-amber-700 hover:underline">
        &larr; Назад до списку
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-6 text-gray-900">Додати нову екскурсію</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded p-4 mb-4">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-8 max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-bold mb-2">Назва *</label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Категорія *</label>
            <select
              name="category"
              required
              className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
            >
              <option value="Екскурсія">Екскурсія</option>
              <option value="Дегустація">Дегустація</option>
              <option value="Гра">Гра</option>
              <option value="Інше">Інше</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Ціна (грн) *</label>
            <input
              type="number"
              name="price"
              min="1"
              required
              className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Emoji</label>
            <input
              type="text"
              name="emoji"
              placeholder="🎟️"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Опис</label>
            <textarea
              name="description"
              rows="3"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="available" defaultChecked className="w-4 h-4" />
              <span className="text-gray-700">В наявності</span>
            </label>
          </div>

          <div className="flex gap-4 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-amber-700 text-white px-6 py-3 rounded hover:bg-amber-800 font-bold disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Збереження...' : 'Створити'}
            </button>
            <Link
              href="/dashboard/tours"
              className="bg-gray-300 text-gray-700 px-6 py-3 rounded hover:bg-gray-400 font-bold inline-block"
            >
              Скасувати
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
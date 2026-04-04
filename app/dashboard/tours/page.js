// app/dashboard/tours/page.js
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function ToursListPage() {
  const [tours, setTours] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function fetchTours() {
    try {
      setLoading(true)
      const response = await fetch('/api/tours')
      if (!response.ok) throw new Error('Помилка завантаження')
      const data = await response.json()
      setTours(data.tours)  // ← this line
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTours()
  }, [])

  async function handleDelete(id) {
    if (!confirm('Видалити цю екскурсію?')) return

    try {
      const response = await fetch(`/api/tours/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Помилка видалення')
      fetchTours()
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded p-4">
        <p className="text-red-600">{error}</p>
        <button onClick={fetchTours} className="mt-2 text-amber-700 underline cursor-pointer">
          Спробувати знову
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Екскурсії ({tours.length})</h1>
        <Link
          href="/dashboard/tours/new"
          className="bg-amber-700 text-white px-6 py-2 rounded hover:bg-amber-800 transition"
        >
          + Додати екскурсію
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Назва</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Категорія</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ціна</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Статус</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Дії</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tours.map(tour => (
              <tr key={tour._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span>{tour.emoji}</span>
                    <Link
                      href={`/dashboard/tours/${tour._id}`}
                      className="font-medium text-gray-900 hover:text-amber-700"
                    >
                      {tour.name}
                    </Link>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700">{tour.category}</td>
                <td className="px-6 py-4 text-gray-700">{tour.price} грн</td>
                <td className="px-6 py-4">
                  {tour.available
                    ? <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">В наявності</span>
                    : <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-700">Немає</span>}
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <Link
                    href={`/dashboard/tours/${tour._id}`}
                    className="text-amber-700 hover:underline text-sm"
                  >
                    Переглянути
                  </Link>
                  <button
                    onClick={() => handleDelete(tour._id)}
                    className="text-red-600 hover:text-red-800 text-sm cursor-pointer"
                  >
                    Видалити
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
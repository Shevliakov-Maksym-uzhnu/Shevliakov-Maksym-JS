// app/dashboard/tours/[id]/page.js
'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function TourDetailPage({ params }) {
  const { id } = use(params)
  const router = useRouter()
  const [tour, setTour] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    async function fetchTour() {
      try {
        const response = await fetch(`/api/tours/${id}`)
        if (response.status === 404) throw new Error('Екскурсію не знайдено')
        if (!response.ok) throw new Error('Помилка завантаження')
        const data = await response.json()
        setTour(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchTour()
  }, [id])

  async function handleDelete() {
    try {
      const response = await fetch(`/api/tours/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Помилка видалення')
      router.push('/dashboard/tours')
      router.refresh()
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
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-400 mb-4">404</h1>
        <p className="text-gray-600 mb-4">{error}</p>
        <Link href="/dashboard/tours" className="text-amber-700 hover:underline">
          &larr; До списку екскурсій
        </Link>
      </div>
    )
  }

  return (
    <div>
      <Link href="/dashboard/tours" className="text-amber-700 hover:underline mb-4 inline-block">
        &larr; Назад до списку
      </Link>

      <div className="bg-white rounded-lg shadow p-8">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{tour.emoji}</span>
            <h1 className="text-3xl font-bold text-gray-900">{tour.name}</h1>
          </div>

          {showConfirm ? (
            <div className="flex items-center gap-2">
              <span className="text-red-600 font-semibold">Видалити?</span>
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer"
              >
                Так
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 cursor-pointer"
              >
                Ні
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button onClick={() => router.push(`/dashboard/tours/${id}/edit`)}
                className="bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-800 cursor-pointer">
                Редагувати
              </button>
              <button
                onClick={() => setShowConfirm(true)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer"
              >
                Видалити
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-gray-500 text-sm font-bold mb-1">Категорія</h3>
            <p className="text-lg text-gray-900">{tour.category}</p>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm font-bold mb-1">Ціна</h3>
            <p className="text-lg text-gray-900">{tour.price} грн</p>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm font-bold mb-1">Наявність</h3>
            {tour.available
              ? <span className="text-green-600 font-semibold">В наявності</span>
              : <span className="text-red-600 font-semibold">Немає</span>}
          </div>
        </div>

        {tour.description && (
          <div className="mt-6">
            <h3 className="text-gray-500 text-sm font-bold mb-2">Опис</h3>
            <p className="text-gray-700">{tour.description}</p>
          </div>
        )}
      </div>
    </div>
  )
}
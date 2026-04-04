// components/TourForm.jsx
'use client'

import { useState } from 'react'
import Link from 'next/link'

const CATEGORIES = ['Екскурсія', 'Дегустація', 'Гра', 'Інше']

export default function TourForm({
    initialData, onSubmit, submitLabel = 'Зберегти', isSubmitting, error
}) {
    const [formData, setFormData] = useState({
        name: initialData?.name || '',
        category: initialData?.category || '',
        price: initialData?.price || '',
        emoji: initialData?.emoji || '',
        description: initialData?.description || '',
        available: initialData?.available ?? true,
    })

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
        setFormData({ ...formData, [e.target.name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit({ ...formData, price: Number(formData.price) })
    }

    return (
        <>
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Назва *</label>
                        <input
                            type="text" name="name"
                            value={formData.name} onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Категорія *</label>
                        <select
                            name="category"
                            value={formData.category} onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                        >
                            <option value="">Оберіть категорію</option>
                            {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Ціна (грн) *</label>
                        <input
                            type="number" name="price" min="1"
                            value={formData.price} onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Emoji</label>
                        <input
                            type="text" name="emoji"
                            placeholder="🎟️"
                            value={formData.emoji} onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 font-bold mb-2">Опис</label>
                    <textarea
                        name="description" rows="4"
                        value={formData.description} onChange={handleChange}
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                    />
                </div>

                <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox" name="available"
                            checked={formData.available} onChange={handleChange}
                            className="w-4 h-4"
                        />
                        <span className="text-gray-700">В наявності</span>
                    </label>
                </div>

                <div className="flex gap-4">
                    <button
                        type="submit" disabled={isSubmitting}
                        className="bg-amber-700 text-white px-6 py-3 rounded hover:bg-amber-800 font-bold disabled:opacity-50 cursor-pointer"
                    >
                        {isSubmitting ? 'Збереження...' : submitLabel}
                    </button>
                    <Link
                        href="/dashboard/tours"
                        className="bg-gray-300 text-gray-700 px-6 py-3 rounded hover:bg-gray-400 font-bold inline-block"
                    >
                        Скасувати
                    </Link>
                </div>
            </form>
        </>
    )
}
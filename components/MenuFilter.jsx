'use client'
import { useState } from 'react'
import MenuCard from './MenuCard'
import { tours, getCategories } from '@/lib/tours'

const categories = getCategories()

export default function MenuFilter() {
    // Стан для пошуку та фільтрації
    const [search, setSearch] = useState('')
    const [activeCategory, setActiveCategory] = useState('Всі')
    const [showAvailableOnly, setShowAvailableOnly] = useState(false)

    // Логіка фільтрації
    const filteredItems = tours.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = activeCategory === 'Всі' || item.category === activeCategory
        const matchesAvailability = !showAvailableOnly || item.available
        return matchesSearch && matchesCategory && matchesAvailability
    })

    return (
        <div>
            {/* Пошук */}
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Пошук..."
                className="w-full px-4 py-3 border rounded-lg mb-6 focus:outline-none focus:border-amber-500 text-gray-900"
            />

            {/* Кнопки категорій */}
            <div className="flex flex-wrap gap-2 mb-4">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer ${activeCategory === cat
                                ? 'bg-amber-700 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Чекбокс */}
            <label className="flex items-center gap-2 mb-6 cursor-pointer">
                <input
                    type="checkbox"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="w-4 h-4"
                />
                <span className="text-gray-700">Тільки в наявності</span>
            </label>

            {/* Кількість */}
            <p className="text-sm text-gray-500 mb-4">
                Знайдено: {filteredItems.length} з {tours.length}
            </p>

            {/* Картки або повідомлення */}
            {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredItems.map(item => (
                        <MenuCard key={item.id} {...item} />
                    ))}
                </div>
            ) : (
                <p className="text-center py-12 text-gray-400">Нічого не знайдено</p>
            )}
        </div>
    )
}
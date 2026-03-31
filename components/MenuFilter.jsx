'use client'
import { useState } from 'react'
import MenuCard from './MenuCard'

// Дані меню (адаптуйте під свою тему!)
const menuItems = [
    { id: 1, name: "Зоологічний музей", description: "Захоплююча екскурсія у Зоологічному музеї УжНУ.", price: 300, emoji: "🦔", category: "Екскурсія", available: true },
    { id: 2, name: "Центр дронів", description: "Відкриєте для себе нові технології розробки дронів.", price: 500, emoji: "🚁", category: "Екскурсія", available: true },
    { id: 3, name: "Кіберполігон", description: "Дізнаєтеся як проходять навчання із захисту у кіберпросторі.", price: 1000, emoji: "👨‍💻", category: "Екскурсія", available: true },
    { id: 4, name: "Астрономічна обсерваторія", description: "Спостереження за зірками та планетами уночі.", price: 400, emoji: "🌌", category: "Екскурсія", available: false },
    { id: 5, name: "Винний підвал", description: "Дегустація закарпатських вин у старовинному підвалі.", price: 600, emoji: "🍷", category: "Дегустація", available: true },
    { id: 6, name: "Музей народної архітектури", description: "Занурення у традиції та побут закарпатців.", price: 350, emoji: "🏡", category: "Екскурсія", available: true },
    { id: 7, name: "Лабораторія робототехніки", description: "Познайомитеся з сучасними роботами та їх можливостями.", price: 800, emoji: "🤖", category: "Екскурсія", available: false },
    { id: 8, name: "Карпатський еко-парк", description: "Прогулянка серед дикої природи та рідкісних тварин.", price: 450, emoji: "🌲", category: "Екскурсія", available: true },
    { id: 9, name: "Музей історії міста", description: "Дізнаєтеся про минуле Ужгорода та його легенди.", price: 300, emoji: "📜", category: "Екскурсія", available: true },
    { id: 10, name: "VR-центр", description: "Занурення у віртуальні світи та інтерактивні ігри.", price: 700, emoji: "🎮", category: "Гра", available: true }
]

// Категорії для фільтрів
const categories = ["Всі", ...new Set(menuItems.map(item => item.category))]

export default function MenuFilter() {
    // Стан для пошуку та фільтрації
    const [search, setSearch] = useState('')
    const [activeCategory, setActiveCategory] = useState('Всі')
    const [showAvailableOnly, setShowAvailableOnly] = useState(false)

    // Логіка фільтрації
    const filteredItems = menuItems.filter(item => {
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
                Знайдено: {filteredItems.length} з {menuItems.length}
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
import MenuCard from "@/components/MenuCard";
// Дані для популярних позицій
const popularItems = [
  { id: 1, name: "Зоологічний музей", description: "Захоплююча екскурсія у Зоологічному музеї УжНУ.", price: 300, emoji:"🦔", category: "Екскурсія", available: true },
  { id: 2, name: "Центр дронів", description: "Відкриєте для себе нові технології розробки дронів.", price: 500, emoji:"🚁", category: "Екскурсія", available: true },
  { id: 3, name: "Кіберполігон", description: "Дізнаєтеся як проходять навчання із захисту у кіберпросторі.", price: 1000, emoji:"👨‍💻", category: "Екскурсія", available: true }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Популярні секції */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Популярні пропозиції
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularItems.map(item => (
              <MenuCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Секція можливостей */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Можливості системи
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Картка 1 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Управління користувачами</h3>
              <p className="text-gray-600">
                Куратор може керувати користувачами системи.
              </p>
            </div>

            {/* Картка 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🛒</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Створення замовлень</h3>
              <p className="text-gray-600">
                Користувачі мають можливість створення замовлень.
              </p>
            </div>

            {/* Картка 3 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Перегляд турів</h3>
              <p className="text-gray-600">
                Користувачі можуть шукати тури за різними критеріями.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
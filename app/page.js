// Головна сторінка вашого проекту
// Замініть назви та тексти на відповідні вашій темі!

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero секція */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Музей/екскурсії
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Система музею для замовлення екскурсій. Адміністратор керує турами (екскурсіями), відвідувач може переглядати тури та замовляти квитки.
          </p>
          <button className="bg-white text-amber-600 px-8 py-3 rounded-lg font-semibold hover:bg-amber-100 transition">
            Розпочати
          </button>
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

      {/* Футер */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 Шевляков Максим | Курс "Основи обробки та передачі інформації"
          </p>
        </div>
      </footer>
    </div>
  )
}
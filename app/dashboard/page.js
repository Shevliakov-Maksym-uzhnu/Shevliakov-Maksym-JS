import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import StatsCard from '@/components/StatsCard'
import { getTourStats, getOrderStats } from '@/lib/helpers'

export const metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const isAdmin = session?.user?.role === 'admin'

  // Статистику замовлень запитуємо лише для admin
  const [tourStats, orderStats] = await Promise.all([
    getTourStats(),
    isAdmin ? getOrderStats() : Promise.resolve(null),
  ])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Огляд</h1>

      <h2 className="text-xl font-semibold text-gray-700 mb-3">Екскурсії</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Екскурсій у меню" value={tourStats.total} color="amber" />
        <StatsCard title="В наявності" value={tourStats.available} color="green" />
        <StatsCard title="Середня ціна" value={`${tourStats.avgPrice} грн`} color="blue" />
      </div>

      {isAdmin && orderStats && (
        <>
          <h2 className="text-xl font-semibold text-gray-700 mt-8 mb-3">Замовлення</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCard title="Замовлень всього" value={orderStats.total} color="amber" />
            <StatsCard title="Очікують" value={orderStats.pending} color="red" />
            <StatsCard title="Виконано" value={orderStats.completed} color="green" />
          </div>
        </>
      )}
    </div>
  )
}
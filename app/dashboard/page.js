export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Огляд</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-bold">Позицій у меню</h3>
          <p className="text-4xl font-bold text-amber-700 mt-2">24</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-bold">Замовлень сьогодні</h3>
          <p className="text-4xl font-bold text-green-600 mt-2">156</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-bold">Виручка</h3>
          <p className="text-4xl font-bold text-blue-600 mt-2">12 450 ₴</p>
        </div>
      </div>
    </div>
  );
}
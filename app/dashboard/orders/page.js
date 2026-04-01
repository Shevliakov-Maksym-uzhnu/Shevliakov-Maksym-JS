import Link from "next/link";

const orders = [
    { id: 1, customer: "Іван Петренко", total: 185, status: "Виконано", date: "2024-01-15" },
    { id: 2, customer: "Марія Коваль", total: 240, status: "В процесі", date: "2024-01-15" },
    { id: 3, customer: "Олег Сидоренко", total: 95, status: "Новий", date: "2024-01-14" },
];

export const metadata = {
    title: "Замовлення",
};

export default function OrdersPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900">Замовлення</h1>
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Клієнт</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Сума</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Статус</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Дата</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{order.customer}</td>
                                <td className="px-6 py-4 text-gray-700">{order.total} грн</td>
                                <td className="px-6 py-4">
                                    <span className={`text-xs px-2 py-1 rounded ${order.status === "Виконано" ? "bg-green-100 text-green-700" :
                                            order.status === "В процесі" ? "bg-yellow-100 text-yellow-700" :
                                                "bg-blue-100 text-blue-700"
                                        }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-700">{order.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
// app/dashboard/tours/page.js
import Link from "next/link";
import { tours } from "@/lib/tours";

export const metadata = { title: "Управління турами" };

export default async function ToursListPage() {
  await new Promise(resolve => setTimeout(resolve, 1000)); // ← artificial delay

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Екскурсії</h1>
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
            {tours.map((tour) => (
              <tr key={tour.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span>{tour.emoji}</span>
                    <span className="font-medium text-gray-900">{tour.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700">{tour.category}</td>
                <td className="px-6 py-4 text-gray-700">{tour.price} грн</td>
                <td className="px-6 py-4">
                  {tour.available
                    ? <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">В наявності</span>
                    : <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-700">Немає</span>}
                </td>
                <td className="px-6 py-4">
                  <Link href={`/dashboard/tours/${tour.id}`} className="text-amber-700 hover:underline">
                    Переглянути
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
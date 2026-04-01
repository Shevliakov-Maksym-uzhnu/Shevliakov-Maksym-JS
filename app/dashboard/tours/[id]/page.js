import Link from "next/link";
import { notFound } from "next/navigation";
import { getTourById } from "@/lib/tours";

export default async function TourDetailPage({ params }) {
  const { id } = await params;
  const tour = getTourById(id);

  if (!tour) {
    notFound();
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
          <div className="space-x-2">
            <button className="bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-800">
              Редагувати
            </button>
            <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
              Видалити
            </button>
          </div>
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
            {tour.available ? (
              <span className="text-green-600 font-semibold">В наявності</span>
            ) : (
              <span className="text-red-600 font-semibold">Немає</span>
            )}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-gray-500 text-sm font-bold mb-2">Опис</h3>
          <p className="text-gray-700">{tour.description}</p>
        </div>
      </div>
    </div>
  );
}
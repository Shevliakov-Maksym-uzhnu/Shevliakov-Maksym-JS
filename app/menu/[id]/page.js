// app/menu/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTourById } from "@/lib/tours";
import FavoriteButton from "@/components/FavoriteButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const tour = getTourById(id);
  if (!tour) return { title: "Не знайдено" };
  return {
    title: tour.name,
    description: tour.description,
  };
}

export default async function TourPage({ params }) {
  const { id } = await params;
  const tour = getTourById(id);
  if (!tour) notFound();

  return (
    <div>
      <section className="bg-gradient-to-r from-amber-800 to-amber-600 text-white py-12">
        <div className="container mx-auto px-4">
          <Link href="/menu" className="text-amber-200 hover:text-white transition">
            &larr; Назад до меню
          </Link>
          <div className="mt-4 flex items-center gap-6">
            <span className="text-7xl">{tour.emoji}</span>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-bold">{tour.name}</h1>
                <FavoriteButton tourId={tour.id} />
              </div>
              <span className="text-amber-200">{tour.category}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-gray-500 text-sm font-bold mb-1">Ціна</h3>
                <p className="text-2xl font-bold text-amber-700">{tour.price} грн</p>
              </div>
              <div>
                <h3 className="text-gray-500 text-sm font-bold mb-1">Наявність</h3>
                {tour.available ? (
                  <span className="text-green-600 font-semibold">В наявності</span>
                ) : (
                  <span className="text-red-600 font-semibold">Тимчасово немає</span>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-gray-500 text-sm font-bold mb-2">Опис</h3>
              <p className="text-gray-700 leading-relaxed">{tour.description}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
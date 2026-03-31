import MenuFilter from "@/components/MenuFilter";

export default function MenuPage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-amber-800 to-amber-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Наші пропозиції</h1>
          <p className="text-lg opacity-90">Знайдіть ідеальну подорож для себе!</p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <MenuFilter />
        </div>
      </section>
    </div>
  );
}
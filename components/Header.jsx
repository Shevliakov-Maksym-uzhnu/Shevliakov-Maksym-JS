// Компонент Header — навігація сайту
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-amber-900 text-white py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold hover:text-amber-200 transition">
          Музей/екскурсії
        </Link>
        <nav>
          <ul className="flex gap-6">
            <li>
              <Link href="/" className="hover:text-amber-200 transition">
                Головна
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-amber-200 transition">
                Меню
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber-200 transition">
                Про нас
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
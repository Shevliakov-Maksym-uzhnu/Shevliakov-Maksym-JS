// Компонент Header — навігація сайту
'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Головна" },
  { href: "/menu", label: "Меню" },
  { href: "/about", label: "Про нас" },
  { href: "/contact", label: "Контакти" },
  { href: "/dashboard", label: "Панель керування" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-amber-900 text-white py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold hover:text-amber-200 transition">
          Музей/екскурсії
        </Link>
        <nav>
          <ul className="flex gap-6">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`transition ${isActive
                        ? "text-amber-300 font-semibold"
                        : "hover:text-amber-200"
                      }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
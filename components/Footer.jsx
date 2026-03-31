// Компонент Footer — підвал сайту
export default function Footer() {
  return (
    <footer className="bg-amber-800 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-xl font-semibold mb-2">Музей/екскурсії</h3>
        <p className="text-amber-400 mb-4">вул. Волошина, Ужгород</p>
        <p className="text-amber-500 text-sm">
          © 2025 Шевляков Максим | Курс  "Основи обробки та передачі інформації"
        </p>
      </div>
    </footer>
  );
}
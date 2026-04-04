// lib/tours.js
// Тиждень 6: додано CRUD функції для API

let tours = [
  { id: 1, name: "Зоологічний музей", description: "Захоплююча екскурсія у Зоологічному музеї УжНУ.", price: 300, emoji: "🦔", category: "Екскурсія", available: true },
  { id: 2, name: "Центр дронів", description: "Відкриєте для себе нові технології розробки дронів.", price: 500, emoji: "🚁", category: "Екскурсія", available: true },
  { id: 3, name: "Кіберполігон", description: "Дізнаєтеся як проходять навчання із захисту у кіберпросторі.", price: 1000, emoji: "👨‍💻", category: "Екскурсія", available: true },
  { id: 4, name: "Астрономічна обсерваторія", description: "Спостереження за зірками та планетами уночі.", price: 400, emoji: "🌌", category: "Екскурсія", available: false },
  { id: 5, name: "Винний підвал", description: "Дегустація закарпатських вин у старовинному підвалі.", price: 600, emoji: "🍷", category: "Дегустація", available: true },
  { id: 6, name: "Музей народної архітектури", description: "Занурення у традиції та побут закарпатців.", price: 350, emoji: "🏡", category: "Екскурсія", available: true },
  { id: 7, name: "Лабораторія робототехніки", description: "Познайомитеся з сучасними роботами та їх можливостями.", price: 800, emoji: "🤖", category: "Екскурсія", available: false },
  { id: 8, name: "Карпатський еко-парк", description: "Прогулянка серед дикої природи та рідкісних тварин.", price: 450, emoji: "🌲", category: "Екскурсія", available: true },
  { id: 9, name: "Музей історії міста", description: "Дізнаєтеся про минуле Ужгорода та його легенди.", price: 300, emoji: "📜", category: "Екскурсія", available: true },
  { id: 10, name: "VR-центр", description: "Занурення у віртуальні світи та інтерактивні ігри.", price: 700, emoji: "🎮", category: "Гра", available: true },
]

let nextId = 11

export { tours }

export function getTourById(id) {
  return tours.find((tour) => tour.id === Number(id))
}

export function getCategories() {
  return ["Всі", ...new Set(tours.map((item) => item.category))]
}

export function addTour(data) {
  const newTour = {
    id: nextId++,
    name: data.name,
    description: data.description || '',
    price: Number(data.price),
    emoji: data.emoji || '🎟️',
    category: data.category || 'Екскурсія',
    available: data.available !== undefined ? data.available : true,
  }
  tours.push(newTour)
  return newTour
}

export function updateTour(id, data) {
  const index = tours.findIndex((tour) => tour.id === Number(id))
  if (index === -1) return null

  tours[index] = {
    ...tours[index],
    ...data,
    id: tours[index].id, // ID не змінюється
  }
  return tours[index]
}

export function deleteTour(id) {
  const index = tours.findIndex((tour) => tour.id === Number(id))
  if (index === -1) return null

  const deleted = tours[index]
  tours.splice(index, 1)
  return deleted
}
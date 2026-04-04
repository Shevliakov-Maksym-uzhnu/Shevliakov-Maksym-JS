// app/api/seed/route.js
import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'

const initialTours = [
    { name: "Зоологічний музей", description: "Захоплююча екскурсія у Зоологічному музеї УжНУ.", price: 300, emoji: "🦔", category: "Екскурсія", available: true },
    { name: "Центр дронів", description: "Відкриєте для себе нові технології розробки дронів.", price: 500, emoji: "🚁", category: "Екскурсія", available: true },
    { name: "Кіберполігон", description: "Дізнаєтеся як проходять навчання із захисту у кіберпросторі.", price: 1000, emoji: "👨‍💻", category: "Екскурсія", available: true },
    { name: "Астрономічна обсерваторія", description: "Спостереження за зірками та планетами уночі.", price: 400, emoji: "🌌", category: "Екскурсія", available: false },
    { name: "Винний підвал", description: "Дегустація закарпатських вин у старовинному підвалі.", price: 600, emoji: "🍷", category: "Дегустація", available: true },
    { name: "Музей народної архітектури", description: "Занурення у традиції та побут закарпатців.", price: 350, emoji: "🏡", category: "Екскурсія", available: true },
    { name: "Лабораторія робототехніки", description: "Познайомитеся з сучасними роботами та їх можливостями.", price: 800, emoji: "🤖", category: "Екскурсія", available: false },
    { name: "Карпатський еко-парк", description: "Прогулянка серед дикої природи та рідкісних тварин.", price: 450, emoji: "🌲", category: "Екскурсія", available: true },
    { name: "Музей історії міста", description: "Дізнаєтеся про минуле Ужгорода та його легенди.", price: 300, emoji: "📜", category: "Екскурсія", available: true },
    { name: "VR-центр", description: "Занурення у віртуальні світи та інтерактивні ігри.", price: 700, emoji: "🎮", category: "Гра", available: true },
]

export async function GET() {
    try {
        await dbConnect()

        await Tour.deleteMany({})
        const tours = await Tour.create(initialTours)

        return Response.json({
            message: `Базу наповнено: ${tours.length} екскурсій`,
            tours,
        })
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 })
    }
}
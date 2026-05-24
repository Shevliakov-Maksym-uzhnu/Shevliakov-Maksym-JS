import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'

export async function GET() {
    await dbConnect()

    // Seed екскурсій (залиште ваші існуючі дані)
    await Tour.deleteMany({})
    const tours = await Tour.insertMany([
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
    ])

    // Seed користувачів
    await User.deleteMany({})
    const hashedPassword = await bcrypt.hash('password123', 10)

    const users = await User.insertMany([
        {
            name: 'Адміністратор',
            email: 'admin@test.com',
            password: hashedPassword,
            role: 'admin',
        },
        {
            name: 'Користувач',
            email: 'user@test.com',
            password: hashedPassword,
            role: 'user',
        },
    ])

    return Response.json({
        message: 'Seed виконано',
        tours: tours.length,
        users: users.length,
        testAccounts: [
            { email: 'admin@test.com', password: 'password123', role: 'admin' },
            { email: 'user@test.com', password: 'password123', role: 'user' },
        ],
    })
}
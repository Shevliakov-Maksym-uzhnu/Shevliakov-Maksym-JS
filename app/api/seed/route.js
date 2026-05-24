import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'
import User from '@/lib/models/User'
import Order from '@/lib/models/Order'
import OrderItem from '@/lib/models/OrderItem'
import bcrypt from 'bcryptjs'

// Ваші існуючі дані екскурсій — залиште як є:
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

// Хелпер: створити Order + його OrderItem атомарно
async function seedOrder({ user, items, status, notes = '' }) {
    const totalPrice = items.reduce((sum, it) => sum + it.tour.price * it.quantity, 0)
    const order = await Order.create({ user: user._id, totalPrice, status, notes })
    await OrderItem.insertMany(
        items.map(it => ({
            order: order._id,
            tour: it.tour._id,
            quantity: it.quantity,
            priceAtOrder: it.tour.price,
        }))
    )
    return order
}

export async function GET() {
    try {
        await dbConnect()

        // Seed екскурсій
        await Tour.deleteMany({})
        const tours = await Tour.create(initialTours)

        // Seed користувачів
        await User.deleteMany({})
        const hashedPassword = await bcrypt.hash('password123', 10)
        const users = await User.insertMany([
            { name: 'Адміністратор', email: 'admin@test.com', password: hashedPassword, role: 'admin' },
            { name: 'Користувач', email: 'user@test.com', password: hashedPassword, role: 'user' },
            { name: 'Олена', email: 'olena@test.com', password: hashedPassword, role: 'user' },
        ])

        // Seed замовлень
        await Order.deleteMany({})
        await OrderItem.deleteMany({})

        const [admin, userOne, userTwo] = users
        // Адаптуйте індекси відповідно до ваших екскурсій:
        const [tour1, tour2, tour3, tour4] = tours

        const orders = []
        for (const data of [
            { user: userOne, items: [{ tour: tour1, quantity: 2 }, { tour: tour2, quantity: 1 }], status: 'pending', notes: 'Потрібен аудіогід' },
            { user: userOne, items: [{ tour: tour3, quantity: 1 }], status: 'completed' },
            { user: userTwo, items: [{ tour: tour1, quantity: 1 }, { tour: tour4, quantity: 3 }], status: 'confirmed', notes: 'Група студентів' },
            { user: userTwo, items: [{ tour: tour2, quantity: 2 }], status: 'in-progress' },
            { user: admin, items: [{ tour: tour1, quantity: 1 }], status: 'completed' },
        ]) {
            orders.push(await seedOrder(data))
        }

        const itemsCount = await OrderItem.countDocuments({})

        return Response.json({
            message: `Seed виконано: ${tours.length} екскурсій, ${users.length} користувачів, ${orders.length} замовлень, ${itemsCount} позицій`,
            tours: tours.length, users: users.length, orders: orders.length, orderItems: itemsCount,
            testAccounts: [
                { email: 'admin@test.com', password: 'password123', role: 'admin' },
                { email: 'user@test.com', password: 'password123', role: 'user' },
                { email: 'olena@test.com', password: 'password123', role: 'user' },
            ],
        })
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 })
    }
}
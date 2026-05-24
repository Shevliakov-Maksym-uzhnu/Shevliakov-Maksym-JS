import dbConnect from '@/lib/db'
import Order from '@/lib/models/Order'
import OrderItem from '@/lib/models/OrderItem'
import Tour from '@/lib/models/Tour'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'
import { createOrderSchema } from '@/lib/validations/order'
import { sanitizeObject } from '@/lib/sanitize'

// Явна реєстрація моделей для populate()
void [User, Tour, OrderItem]

export async function GET(request) {
    const { session, error } = await authorize()
    if (error) return error

    await dbConnect()

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const tour = searchParams.get('tour')

    // Admin бачить всі, user — лише свої
    const filter = session.user.role === 'admin' ? {} : { user: session.user.id }

    if (status) filter.status = status

    // ?tour=<id> — лише замовлення що містять цю екскурсію
    if (tour) {
        const orderIds = await OrderItem.find({ tour }).distinct('order')
        filter._id = { $in: orderIds }
    }

    const orders = await Order.find(filter)
        .populate({ path: 'user', select: 'name email role' })
        .populate({
            path: 'items',
            populate: { path: 'tour', select: 'name price category' },
        })
        .sort({ createdAt: -1 })

    return Response.json(orders)
}

export async function POST(request) {
    const { session, error } = await authorize()
    if (error) return error

    await dbConnect()

    let createdOrderId = null

    try {
        const data = await request.json()

        const result = createOrderSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map(e => e.message)
            return Response.json({ errors: messages }, { status: 400 })
        }

        const sanitized = sanitizeObject(result.data)

        // Визначити власника замовлення
        let orderUserId = session.user.id
        if (session.user.role === 'admin' && sanitized.user) {
            const targetUser = await User.findById(sanitized.user)
            if (!targetUser) {
                return Response.json({ error: 'Користувача не знайдено' }, { status: 404 })
            }
            orderUserId = targetUser._id
        }

        // Підтягнути всі екскурсії одним запитом
        const tourIds = sanitized.items.map(i => i.tour)
        const tours = await Tour.find({ _id: { $in: tourIds } })
        const tourById = new Map(tours.map(t => [t._id.toString(), t]))

        // Перевірити що всі екскурсії існують та доступні
        for (const item of sanitized.items) {
            const tour = tourById.get(item.tour)
            if (!tour) {
                return Response.json({ error: `Екскурсію не знайдено: ${item.tour}` }, { status: 404 })
            }
            if (!tour.available) {
                return Response.json(
                    { error: `Екскурсія зараз недоступна: ${tour.name}` },
                    { status: 409 }
                )
            }
        }

        // Обчислити totalPrice на сервері (zero trust)
        const totalPrice = sanitized.items.reduce((sum, item) => {
            const tour = tourById.get(item.tour)
            return sum + tour.price * item.quantity
        }, 0)

        // Створити Order
        const order = await Order.create({
            user: orderUserId,
            totalPrice,
            notes: sanitized.notes,
        })
        createdOrderId = order._id

        // Створити OrderItem-и пакетом з priceAtOrder snapshot
        const itemsToCreate = sanitized.items.map(item => {
            const tour = tourById.get(item.tour)
            return {
                order: order._id,
                tour: tour._id,
                quantity: item.quantity,
                priceAtOrder: tour.price,
            }
        })
        await OrderItem.insertMany(itemsToCreate)

        // Повернути з populate
        const populated = await Order.findById(order._id)
            .populate({ path: 'user', select: 'name email' })
            .populate({
                path: 'items',
                populate: { path: 'tour', select: 'name price category' },
            })

        return Response.json(populated, { status: 201 })
    } catch (err) {
        // Rollback: якщо Order створено, але items впали — видаляємо порожнє замовлення
        if (createdOrderId) {
            await Order.deleteOne({ _id: createdOrderId }).catch(() => { })
        }
        if (err instanceof SyntaxError) {
            return Response.json({ error: 'Невалідний JSON у тілі запиту' }, { status: 400 })
        }
        return Response.json({ error: 'Помилка сервера' }, { status: 500 })
    }
}
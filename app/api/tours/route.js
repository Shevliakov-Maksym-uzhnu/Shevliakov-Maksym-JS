import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'
import { authorize } from '@/lib/authorize'
import { createTourSchema } from '@/lib/validations/tour'
import { sanitizeObject } from '@/lib/sanitize'

// GET — публічний (без змін з LR9)
export async function GET(request) {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')

    const filter = {}
    if (category && category !== 'Всі') filter.category = category
    if (search) filter.name = { $regex: search, $options: 'i' }

    const tours = await Tour.find(filter).sort({ createdAt: -1 })
    return Response.json({ count: tours.length, tours })
}

// POST — тільки admin
export async function POST(request) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()

    try {
        const data = await request.json()

        // Валідація через zod
        const result = createTourSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map(e => e.message)
            return Response.json({ errors: messages }, { status: 400 })
        }

        // Санітизація (буде створено на кроці 7)
        const sanitized = sanitizeObject(result.data)
        const tour = await Tour.create(sanitized)

        return Response.json(tour, { status: 201 })
    } catch (err) {
        if (err instanceof SyntaxError) {
            return Response.json({ error: 'Невалідний JSON у тілі запиту' }, { status: 400 })
        }
        return Response.json({ error: 'Помилка сервера' }, { status: 500 })
    }
}
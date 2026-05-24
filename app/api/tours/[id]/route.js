import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'
import { authorize } from '@/lib/authorize'
import { updateTourSchema } from '@/lib/validations/tour'
import { sanitizeObject } from '@/lib/sanitize'

// GET — публічний (без змін)
export async function GET(request, { params }) {
    await dbConnect()
    const { id } = await params
    try {
        const tour = await Tour.findById(id)
        if (!tour) return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        return Response.json(tour)
    } catch {
        return Response.json({ error: 'Невалідний ID' }, { status: 400 })
    }
}

// PUT — тільки admin, з валідацією
export async function PUT(request, { params }) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const data = await request.json()

        // Валідація через zod
        const result = updateTourSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map(e => e.message)
            return Response.json({ errors: messages }, { status: 400 })
        }

        // Санітизація
        const sanitized = sanitizeObject(result.data)
        const tour = await Tour.findByIdAndUpdate(id, sanitized, {
            new: true,
            runValidators: true,
        })

        if (!tour) return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        return Response.json(tour)
    } catch {
        return Response.json({ error: 'Помилка сервера' }, { status: 500 })
    }
}

// DELETE — тільки admin (без змін)
export async function DELETE(request, { params }) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const tour = await Tour.findByIdAndDelete(id)
        if (!tour) return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        return Response.json({ message: `Екскурсію "${tour.name}" видалено` })
    } catch {
        return Response.json({ error: 'Невалідний ID' }, { status: 400 })
    }
}
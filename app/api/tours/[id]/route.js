import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'
import { authorize } from '@/lib/authorize'

// GET — публічний
export async function GET(request, { params }) {
    await dbConnect()
    const { id } = await params

    try {
        const tour = await Tour.findById(id)
        if (!tour) {
            return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        }
        return Response.json(tour)
    } catch {
        return Response.json({ error: 'Невалідний ID' }, { status: 400 })
    }
}

// PUT — тільки admin
export async function PUT(request, { params }) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const data = await request.json()
        const tour = await Tour.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        })
        if (!tour) {
            return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        }
        return Response.json(tour)
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message)
            return Response.json({ errors: messages }, { status: 400 })
        }
        return Response.json({ error: 'Помилка сервера' }, { status: 500 })
    }
}

// DELETE — тільки admin
export async function DELETE(request, { params }) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const tour = await Tour.findByIdAndDelete(id)
        if (!tour) {
            return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        }
        return Response.json({ message: `Екскурсію "${tour.name}" видалено` })
    } catch {
        return Response.json({ error: 'Невалідний ID' }, { status: 400 })
    }
}
// app/api/tours/[id]/route.js
import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'

// GET /api/tours/[id]
export async function GET(request, { params }) {
    await dbConnect()
    const { id } = await params

    try {
        const tour = await Tour.findById(id)
        if (!tour) {
            return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        }
        return Response.json(tour)
    } catch (error) {
        return Response.json({ error: 'Невалідний ID' }, { status: 400 })
    }
}

// PUT /api/tours/[id]
export async function PUT(request, { params }) {
    await dbConnect()
    const { id } = await params

    try {
        const body = await request.json()
        const tour = await Tour.findByIdAndUpdate(id, body, {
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

// DELETE /api/tours/[id]
export async function DELETE(request, { params }) {
    await dbConnect()
    const { id } = await params

    try {
        const tour = await Tour.findByIdAndDelete(id)
        if (!tour) {
            return Response.json({ error: 'Екскурсію не знайдено' }, { status: 404 })
        }
        return Response.json({ message: `Екскурсію "${tour.name}" видалено` })
    } catch (error) {
        return Response.json({ error: 'Невалідний ID' }, { status: 400 })
    }
}
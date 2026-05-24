import dbConnect from '@/lib/db'
import Tour from '@/lib/models/Tour'
import { authorize } from '@/lib/authorize'

// GET — публічний (без змін)
export async function GET(request) {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')

    const filter = {}
    if (category && category !== 'Всі') {
        filter.category = category
    }
    if (search) {
        filter.name = { $regex: search, $options: 'i' }
    }

    const tours = await Tour.find(filter).sort({ createdAt: -1 })
    return Response.json({ count: tours.length, tours })
}

// POST — тільки admin
export async function POST(request) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()

    try {
        const body = await request.json()
        const tour = await Tour.create(body)
        return Response.json(tour, { status: 201 })
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message)
            return Response.json({ errors: messages }, { status: 400 })
        }
        return Response.json({ error: 'Помилка сервера' }, { status: 500 })
    }
}
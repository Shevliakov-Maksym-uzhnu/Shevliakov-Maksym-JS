// app/api/tours/route.js
import { NextResponse } from 'next/server'
import { tours, addTour } from '@/lib/tours'

// GET /api/tours — список екскурсій з фільтрацією
export async function GET(request) {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')

    let result = [...tours]

    if (category && category !== 'Всі') {
        result = result.filter(tour => tour.category === category)
    }

    if (search) {
        result = result.filter(tour =>
            tour.name.toLowerCase().includes(search.toLowerCase())
        )
    }

    return NextResponse.json(result)
}

// POST /api/tours — створення нової екскурсії
export async function POST(request) {
    try {
        const body = await request.json()

        if (!body.name || !body.category || !body.price) {
            return NextResponse.json(
                { error: "Поля name, category та price є обов'язковими" },
                { status: 400 }
            )
        }

        if (typeof body.price !== 'number' || body.price <= 0) {
            return NextResponse.json(
                { error: 'Ціна має бути додатнім числом' },
                { status: 400 }
            )
        }

        const newTour = addTour(body)
        return NextResponse.json(newTour, { status: 201 })
    } catch (error) {
        return NextResponse.json(
            { error: 'Невалідний JSON' },
            { status: 400 }
        )
    }
}
// app/api/tours/[id]/route.js
import { NextResponse } from 'next/server'
import { getTourById, updateTour, deleteTour } from '@/lib/tours'

// GET /api/tours/[id]
export async function GET(request, { params }) {
    const { id } = await params
    const tour = getTourById(id)

    if (!tour) {
        return NextResponse.json(
            { error: 'Екскурсію не знайдено' },
            { status: 404 }
        )
    }

    return NextResponse.json(tour)
}

// PUT /api/tours/[id] — оновлення екскурсії
export async function PUT(request, { params }) {
    const { id } = await params

    try {
        const body = await request.json()

        if (!body.name || !body.category || !body.price) {
            return NextResponse.json(
                { error: "Поля name, category та price є обов'язковими" },
                { status: 400 }
            )
        }

        const updated = updateTour(id, body)

        if (!updated) {
            return NextResponse.json(
                { error: 'Екскурсію не знайдено' },
                { status: 404 }
            )
        }

        return NextResponse.json(updated)
    } catch (error) {
        return NextResponse.json(
            { error: 'Невалідний JSON' },
            { status: 400 }
        )
    }
}

// DELETE /api/tours/[id] — видалення екскурсії
export async function DELETE(request, { params }) {
    const { id } = await params
    const deleted = deleteTour(id)

    if (!deleted) {
        return NextResponse.json(
            { error: 'Екскурсію не знайдено' },
            { status: 404 }
        )
    }

    return NextResponse.json({
        message: `Екскурсію "${deleted.name}" видалено`,
        deleted,
    })
}
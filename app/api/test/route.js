// app/api/test/route.js
import { NextResponse } from 'next/server'

export async function GET() {
    return NextResponse.json({
        message: 'API працює! Музей/екскурсії УжНУ',
        timestamp: new Date().toISOString()
    })
}
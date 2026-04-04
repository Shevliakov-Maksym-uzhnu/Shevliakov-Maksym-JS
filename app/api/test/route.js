// app/api/test/route.js
import dbConnect from '@/lib/db'

export async function GET() {
  try {
    await dbConnect()
    return Response.json({
      message: 'MongoDB підключено! Музей/екскурсії УжНУ',
      status: 'ok',
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return Response.json({
      message: 'Помилка підключення до MongoDB',
      error: error.message,
    }, { status: 500 })
  }
}
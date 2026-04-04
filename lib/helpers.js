// lib/helpers.js
import dbConnect from './db'
import Tour from './models/Tour'

export async function getTourStats() {
  await dbConnect()

  const tours = await Tour.find()
  const total = tours.length
  const available = tours.filter(t => t.available).length
  const unavailable = total - available
  const categories = [...new Set(tours.map(t => t.category))]
  const avgPrice = total > 0
    ? Math.round(tours.reduce((sum, t) => sum + t.price, 0) / total)
    : 0

  return { total, available, unavailable, categoriesCount: categories.length, avgPrice }
}
// lib/helpers.js
import { tours } from './tours'

export function getTourStats() {
  const total = tours.length
  const available = tours.filter(t => t.available).length
  const unavailable = total - available
  const categories = [...new Set(tours.map(t => t.category))]
  const avgPrice = Math.round(tours.reduce((sum, t) => sum + t.price, 0) / total)

  return { total, available, unavailable, categoriesCount: categories.length, avgPrice }
}
'use client'

import { useEffect, useState, useMemo } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

const emptyItem = () => ({ tour: '', quantity: 1 })

export default function OrderForm({ onSubmit, isSubmitting, error }) {
    const { data: session } = useSession()
    const isAdmin = session?.user?.role === 'admin'

    const [tours, setTours] = useState([])
    const [items, setItems] = useState([emptyItem()])
    const [notes, setNotes] = useState('')
    const [loadingTours, setLoadingTours] = useState(true)
    const [users, setUsers] = useState([])
    const [userId, setUserId] = useState('')

    useEffect(() => {
        fetch('/api/tours')
            .then(res => res.json())
            .then(data => {
                const list = data.tours || data || []
                setTours(list.filter(t => t.available))
                setLoadingTours(false)
            })
            .catch(() => setLoadingTours(false))
    }, [])

    useEffect(() => {
        if (!isAdmin) return
        fetch('/api/users')
            .then(res => res.json())
            .then(data => { if (Array.isArray(data)) setUsers(data) })
            .catch(() => { })
    }, [isAdmin])

    useEffect(() => {
        if (isAdmin && session?.user?.id && !userId) setUserId(session.user.id)
    }, [isAdmin, session?.user?.id, userId])

    const toursById = useMemo(() => {
        const map = new Map()
        tours.forEach(t => map.set(t._id, t))
        return map
    }, [tours])

    const totalPrice = useMemo(() => {
        return items.reduce((sum, item) => {
            const tour = toursById.get(item.tour)
            if (!tour) return sum
            return sum + tour.price * Number(item.quantity || 0)
        }, 0)
    }, [items, toursById])

    const updateItem = (index, patch) =>
        setItems(prev => prev.map((it, i) => (i === index ? { ...it, ...patch } : it)))

    const addItem = () => setItems(prev => [...prev, emptyItem()])

    const removeItem = (index) =>
        setItems(prev => prev.length === 1 ? prev : prev.filter((_, i) => i !== index))

    const canSubmit =
        items.every(it => it.tour && Number(it.quantity) >= 1) &&
        (!isAdmin || Boolean(userId))

    const handleSubmit = (e) => {
        e.preventDefault()
        const payload = {
            items: items.map(it => ({ tour: it.tour, quantity: Number(it.quantity) })),
            notes: notes.trim(),
        }
        if (isAdmin && userId) payload.user = userId
        onSubmit(payload)
    }

    if (loadingTours) {
        return <div className="bg-white rounded-lg shadow p-8 text-gray-500">Завантаження екскурсій...</div>
    }

    return (
        <>
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
                    {error}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">
                {isAdmin && (
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Замовник *</label>
                        <select
                            required
                            value={userId}
                            onChange={e => setUserId(e.target.value)}
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                        >
                            <option value="">Оберіть користувача</option>
                            {users.map(u => (
                                <option key={u._id} value={u._id}>
                                    {u.name} ({u.email}){u.role === 'admin' ? ' — admin' : ''}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                <div>
                    <div className="flex justify-between items-center mb-3">
                        <label className="block text-gray-700 font-bold">Позиції замовлення *</label>
                        <button
                            type="button"
                            onClick={addItem}
                            className="text-amber-700 hover:underline text-sm font-medium"
                        >
                            + Додати позицію
                        </button>
                    </div>

                    <div className="space-y-3">
                        {items.map((item, index) => {
                            const tour = toursById.get(item.tour)
                            const subtotal = tour ? tour.price * Number(item.quantity || 0) : 0
                            return (
                                <div key={index} className="flex gap-3 items-start bg-gray-50 p-3 rounded border">
                                    <div className="flex-1">
                                        <select
                                            required
                                            value={item.tour}
                                            onChange={e => updateItem(index, { tour: e.target.value })}
                                            className="w-full px-3 py-2 border rounded focus:outline-none focus:border-amber-500"
                                        >
                                            <option value="">Оберіть екскурсію</option>
                                            {tours.map(t => (
                                                <option key={t._id} value={t._id}>
                                                    {t.name} — {t.price} грн
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="w-24">
                                        <input
                                            type="number" min="1" max="20" required
                                            value={item.quantity}
                                            onChange={e => updateItem(index, { quantity: e.target.value })}
                                            className="w-full px-3 py-2 border rounded focus:outline-none focus:border-amber-500"
                                        />
                                    </div>
                                    <div className="w-24 text-right pt-2 text-sm text-gray-700">
                                        {subtotal ? `${subtotal} грн` : '—'}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeItem(index)}
                                        disabled={items.length === 1}
                                        className="text-red-600 hover:text-red-800 disabled:text-gray-300 text-lg px-2"
                                    >
                                        ×
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 font-bold mb-2">Коментар</label>
                    <textarea
                        rows="3" maxLength="300" value={notes}
                        onChange={e => setNotes(e.target.value)}
                        placeholder="Напр.: група 10 осіб, потрібен аудіогід..."
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                    />
                </div>

                {totalPrice > 0 && (
                    <div className="bg-amber-50 border border-amber-200 px-4 py-3 rounded">
                        <p className="text-gray-700">
                            <strong>До сплати:</strong>{' '}
                            <span className="text-xl font-bold text-amber-700">{totalPrice} грн</span>
                            <span className="text-sm text-gray-500 ml-2">({items.length} поз.)</span>
                        </p>
                    </div>
                )}

                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={isSubmitting || !canSubmit}
                        className="bg-amber-700 text-white px-6 py-3 rounded hover:bg-amber-800 font-bold disabled:opacity-50"
                    >
                        {isSubmitting ? 'Створення...' : 'Створити замовлення'}
                    </button>
                    <Link
                        href="/dashboard/orders"
                        className="bg-gray-300 text-gray-700 px-6 py-3 rounded hover:bg-gray-400 font-bold inline-block"
                    >
                        Скасувати
                    </Link>
                </div>
            </form>
        </>
    )
}
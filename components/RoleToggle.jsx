'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RoleToggle({ userId, currentRole, currentUserId }) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    if (userId === currentUserId) {
        return <span className="text-xs text-gray-400">(ви)</span>
    }

    const newRole = currentRole === 'admin' ? 'user' : 'admin'

    const handleToggle = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/users/${userId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: newRole }),
            })

            if (!res.ok) {
                const data = await res.json()
                alert(data.error || 'Помилка зміни ролі')
                return
            }

            router.refresh()
        } catch {
            alert("Помилка з'єднання")
        } finally {
            setLoading(false)
        }
    }

    return (
        <button
            onClick={handleToggle}
            disabled={loading}
            className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 transition disabled:opacity-50 cursor-pointer"
        >
            {loading ? '...' : `→ ${newRole}`}
        </button>
    )
}
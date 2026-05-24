'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterForm() {
    const router = useRouter()
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' })
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        if (formData.password !== formData.confirmPassword) {
            setError('Паролі не збігаються')
            return
        }

        setIsLoading(true)

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: formData.name, email: formData.email, password: formData.password }),
            })

            const data = await res.json()

            if (!res.ok) {
                setError(data.error || 'Помилка реєстрації')
                setIsLoading(false)
                return
            }

            const result = await signIn('credentials', {
                email: formData.email,
                password: formData.password,
                redirect: false,
            })

            if (result?.error) {
                router.push('/auth/login')
                return
            }

            router.push('/dashboard')
            router.refresh()
        } catch {
            setError('Щось пішло не так')
            setIsLoading(false)
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10">
            <div className="bg-white rounded-lg shadow p-8">
                <h1 className="text-2xl font-bold text-center mb-6">Реєстрація</h1>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                        { label: "Ім'я", name: 'name', type: 'text' },
                        { label: 'Email', name: 'email', type: 'email' },
                        { label: 'Пароль', name: 'password', type: 'password' },
                        { label: 'Підтвердження пароля', name: 'confirmPassword', type: 'password' },
                    ].map(({ label, name, type }) => (
                        <div key={name}>
                            <label className="block text-gray-700 font-bold mb-2">{label}</label>
                            <input
                                type={type} name={name} value={formData[name]}
                                onChange={handleChange} required minLength={name.includes('assword') ? 6 : undefined}
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-amber-500"
                            />
                        </div>
                    ))}
                    <button
                        type="submit" disabled={isLoading}
                        className="w-full bg-amber-700 text-white py-2 rounded hover:bg-amber-800 font-bold disabled:opacity-50"
                    >
                        {isLoading ? 'Реєстрація...' : 'Зареєструватися'}
                    </button>
                </form>

                <p className="text-center mt-4 text-gray-600">
                    Вже маєте акаунт?{' '}
                    <Link href="/auth/login" className="text-amber-700 hover:underline">Увійти</Link>
                </p>
            </div>
        </div>
    )
}
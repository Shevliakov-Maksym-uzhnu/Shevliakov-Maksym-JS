import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { registerSchema } from '@/lib/validations/user'
import { stripHtml } from '@/lib/sanitize'

export async function POST(request) {
    try {
        await dbConnect()

        const data = await request.json()

        // Валідація через zod (замінює ручну if-перевірку)
        const result = registerSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map(e => e.message)
            return Response.json({ error: messages.join(', ') }, { status: 400 })
        }

        const { email, password } = result.data
        const name = stripHtml(result.data.name) // санітизація імені

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return Response.json(
                { error: 'Користувач з таким email вже існує' },
                { status: 409 }
            )
        }

        const hashedPassword = await bcrypt.hash(password, 12)

        const user = await User.create({ name, email, password: hashedPassword })

        return Response.json(
            {
                message: 'Реєстрація успішна',
                user: { id: user._id, name: user.name, email: user.email, role: user.role },
            },
            { status: 201 }
        )
    } catch (err) {
        if (err.code === 11000) {
            return Response.json(
                { error: 'Користувач з таким email вже існує' },
                { status: 409 }
            )
        }
        return Response.json({ error: 'Помилка сервера' }, { status: 500 })
    }
}
import { z } from 'zod'

export const createTourSchema = z.object({
    name: z
        .string({ required_error: "Назва обов'язкова" })
        .min(1, "Назва обов'язкова")
        .max(100, 'Максимум 100 символів')
        .trim(),
    description: z
        .string()
        .max(500, 'Максимум 500 символів')
        .trim()
        .optional()
        .default(''),
    price: z
        .number({
            required_error: 'Ціна обов\'язкова',
            invalid_type_error: 'Ціна має бути числом',
        })
        .min(0, 'Ціна не може бути від\'ємною'),
    category: z.enum(['Історична', 'Мистецька', 'Природна', 'Інша'], {
        errorMap: () => ({
            message: "Категорія має бути: Історична, Мистецька, Природна або Інша",
        }),
    }),
    available: z.boolean().optional().default(true),
})

// Для PUT — всі поля необов'язкові
export const updateTourSchema = createTourSchema.partial()
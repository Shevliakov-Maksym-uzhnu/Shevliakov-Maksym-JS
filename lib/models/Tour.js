// lib/models/Tour.js
import mongoose from 'mongoose'
import mongoose from 'mongoose'

const tourSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Назва екскурсії обов'язкова"],
        trim: true,
        maxlength: [100, 'Назва не може бути довшою за 100 символів'],
    },
    description: {
        type: String,
        default: '',
        trim: true,
    },
    price: {
        type: Number,
        required: [true, "Ціна обов'язкова"],
        min: [0, "Ціна не може бути від'ємною"],
    },
    emoji: {
        type: String,
        default: '🎟️',
        trim: true,
    },
    category: {
        type: String,
        required: [true, "Категорія обов'язкова"],
        enum: {
            values: ['Екскурсія', 'Дегустація', 'Гра', 'Інше'],
            message: "Категорія має бути: Екскурсія, Дегустація, Гра або Інше",
        },
        default: 'Екскурсія',
    },
    available: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
})

tourSchema.pre('findOneAndDelete', async function (next) {
    const doc = await this.model.findOne(this.getFilter())
    if (doc) {
        const OrderItem = mongoose.model('OrderItem')
        const Order = mongoose.model('Order')

        // Які замовлення зачеплені?
        const affected = await OrderItem.find({ tour: doc._id }).distinct('order')

        // Видаляємо позиції з цією екскурсією
        await OrderItem.deleteMany({ tour: doc._id })

        // Якщо замовлення лишилося без позицій — видаляємо його
        for (const orderId of affected) {
            const left = await OrderItem.countDocuments({ order: orderId })
            if (left === 0) {
                await Order.deleteOne({ _id: orderId })
            }
        }
    }
    next()
})

export default mongoose.models.Tour || mongoose.model('Tour', tourSchema)
// components/FavoriteButton.jsx
'use client'
import { useFavorites } from '@/contexts/FavoritesContext'

export default function FavoriteButton({ tourId }) {
    const { toggleFavorite, isFavorite } = useFavorites()
    const liked = isFavorite(tourId)

    return (
        <button
            onClick={() => toggleFavorite(tourId)}
            className="text-xl transition hover:scale-110 cursor-pointer"
            title={liked ? 'Видалити з обраного' : 'Додати до обраного'}
        >
            {liked ? '❤️' : '🤍'}
        </button>
    )
}
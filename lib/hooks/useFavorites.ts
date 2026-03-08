'use client'

import { useLocalStorage } from './useLocalStorage'

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>('sawis_favorites', [])

  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const isFavorite = (id: string) => favoriteIds.includes(id)

  return { favoriteIds, toggleFavorite, isFavorite }
}

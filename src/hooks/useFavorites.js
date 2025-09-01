import { useEffect, useState } from 'react'

const LS_KEY = 'movie_favorites_v1'

export default function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(favorites))
    } catch {
      // ignore write errors
    }
  }, [favorites])

  const isFavorite = (imdbID) => favorites.some((m) => m.imdbID === imdbID)

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.some((m) => m.imdbID === movie.imdbID)
      if (exists) {
        return prev.filter((m) => m.imdbID !== movie.imdbID)
      } else {
        return [...prev, movie]
      }
    })
  }

  return { favorites, setFavorites, toggleFavorite, isFavorite }
}

import React from 'react'
import MovieCard from '../MovieCard/MovieCard'

export default function FavoritesList({ favorites, onOpen, onToggleFavorite }) {
  if (favorites.length === 0) {
    return <p className="badge">No favorites yet. Add some from search results!</p>
  }
  return (
    <section aria-label="Favorites">
      <div className="grid" role="list">
        {favorites.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onOpen={() => onOpen(movie.imdbID)}
            onToggleFavorite={() => onToggleFavorite(movie)}
            isFavorite={true}
          />
        ))}
      </div>
    </section>
  )
}

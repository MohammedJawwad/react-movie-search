import React from 'react'
import fallbackPoster from '../../assets/fallbackPoster.png'

export default function MovieCard({ movie, onOpen, onToggleFavorite, isFavorite }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : fallbackPoster
  return (
    <article className="card" role="listitem">
      <img src={poster} alt={movie.Title + ' poster'} loading="lazy" />
      <div className="content">
        <div className="title" title={movie.Title}>{movie.Title}</div>
        <div className="meta">
          <span>{movie.Year || '—'}</span>
          <span className="badge">{movie.Type?.toUpperCase?.() || 'MOVIE'}</span>
        </div>
        <div className="actions">
          <button className="button secondary" onClick={onOpen} aria-label={'View ' + movie.Title + ' details'}>Details</button>
          <button className="button" onClick={onToggleFavorite} aria-pressed={isFavorite} aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
            {isFavorite ? '★ Favorited' : '☆ Favorite'}
          </button>
        </div>
      </div>
    </article>
  )
}

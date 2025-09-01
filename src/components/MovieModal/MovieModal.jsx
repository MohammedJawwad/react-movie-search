import React, { useEffect, useState } from 'react'
import { getMovieById } from '../../services/movieService'
import fallbackPoster from '../../assets/fallbackPoster.png'
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner'
import ErrorMessage from '../ErrorMessage/ErrorMessage'

export default function MovieModal({ imdbID, onClose, onToggleFavorite, isFavorite }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isActive = true
    async function load() {
      setLoading(true); setError(null)
      try {
        const details = await getMovieById(imdbID)
        if (isActive) setData(details)
      } catch (e) {
        if (isActive) setError(e.message || 'Failed to load details')
      } finally {
        if (isActive) setLoading(false)
      }
    }
    load()
    return () => { isActive = false }
  }, [imdbID])

  const poster = data?.Poster && data.Poster !== 'N/A' ? data.Poster : fallbackPoster

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true" aria-labelledby="movie-title">
      <div className="modalCard">
        <div className="modalHeader">
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <strong id="movie-title">{data?.Title || 'Loading...'}</strong>
            {data?.Year && <span className="badge">{data.Year}</span>}
          </div>
          <div style={{display: 'flex', gap: 8}}>
            <button className="button secondary" onClick={onClose}><span className="kbd">Esc</span> Close</button>
            {data && (
              <button className="button" onClick={onToggleFavorite}>
                {isFavorite ? '★ Remove Favorite' : '☆ Add Favorite'}
              </button>
            )}
          </div>
        </div>
        <div className="modalBody">
          {loading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {!loading && !error && data && (
            <>
              <div>
                <img src={poster} alt={data.Title + ' full poster'} style={{ width: '100%', height: 'auto', borderRadius: 12 }} />
              </div>
              <div>
                <p><strong>Plot:</strong> {data.Plot || 'N/A'}</p>
                <p><strong>Genre:</strong> {data.Genre || 'N/A'}</p>
                <p><strong>Director:</strong> {data.Director || 'N/A'}</p>
                <p><strong>Cast:</strong> {data.Actors || 'N/A'}</p>
                <p><strong>Runtime:</strong> {data.Runtime || 'N/A'}</p>
                <p><strong>Rating:</strong> {data.imdbRating || 'N/A'}</p>
                {data.Language && <p><strong>Language:</strong> {data.Language}</p>}
                {data.Country && <p><strong>Country:</strong> {data.Country}</p>}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

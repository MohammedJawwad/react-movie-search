import React, { useEffect, useMemo, useState } from 'react'
import SearchBar from './components/SearchBar/SearchBar'
import MovieCard from './components/MovieCard/MovieCard'
import MovieModal from './components/MovieModal/MovieModal'
import FavoritesList from './components/FavoritesList/FavoritesList'
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage/ErrorMessage'
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary'
import useMovieSearch from './hooks/useMovieSearch'
import useFavorites from './hooks/useFavorites'

export default function App() {
  const [tab, setTab] = useState('search') // 'search' | 'favorites'
  const [selected, setSelected] = useState(null) // imdbID
  const { query, setQuery, results, loading, error, hasMore, loadMore, clear } = useMovieSearch()
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  const selectedMovie = useMemo(() => results.find(m => m.imdbID === selected) || favorites.find(m => m.imdbID === selected), [selected, results, favorites])

  useEffect(() => {
    if (tab === 'favorites') {
      // stop any old results UI states on switching
      clear()
    }
  }, [tab])

  return (
    <div className="container">
      <header className="header">
        <div className="brand">🎬 React Movie Search</div>
        <div className="tabs" role="tablist" aria-label="Navigation tabs">
          <div role="tab" aria-selected={tab==='search'} tabIndex={0} className={tab==='search' ? 'tab active' : 'tab'} onClick={() => setTab('search')}>Search</div>
          <div role="tab" aria-selected={tab==='favorites'} tabIndex={0} className={tab==='favorites' ? 'tab active' : 'tab'} onClick={() => setTab('favorites')}>Favorites</div>
        </div>
        <div className="counter" aria-live="polite">⭐ Favorites: <strong>{favorites.length}</strong></div>
      </header>

      <ErrorBoundary>
        {tab === 'search' && (
          <section aria-label="Movie search">
            <SearchBar value={query} onChange={setQuery} onClear={clear} />
            {error && <ErrorMessage message={error} />}
            {loading && <LoadingSpinner />}
            {!loading && !error && results.length === 0 && query.trim() !== '' && (
              <p className="badge">No results found</p>
            )}
            <div className="grid" role="list">
              {results.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onOpen={() => setSelected(movie.imdbID)}
                  onToggleFavorite={() => toggleFavorite(movie)}
                  isFavorite={isFavorite(movie.imdbID)}
                />
              ))}
            </div>
            {hasMore && !loading && (
              <div style={{ marginTop: 16 }}>
                <button className="button block" onClick={loadMore}>Load More</button>
              </div>
            )}
            <div className="footer-space" />
          </section>
        )}

        {tab === 'favorites' && (
          <FavoritesList
            favorites={favorites}
            onOpen={(id) => setSelected(id)}
            onToggleFavorite={(movie) => toggleFavorite(movie)}
          />
        )}
      </ErrorBoundary>

      {selectedMovie && (
        <MovieModal imdbID={selectedMovie.imdbID} onClose={() => setSelected(null)} onToggleFavorite={() => toggleFavorite(selectedMovie)} isFavorite={isFavorite(selectedMovie.imdbID)} />
      )}
    </div>
  )
}

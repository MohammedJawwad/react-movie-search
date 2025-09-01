import { useCallback, useEffect, useRef, useState } from 'react'
import { searchMovies } from '../services/movieService'

const DEBOUNCE_MS = 500

export default function useMovieSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const debounceRef = useRef(null)

  const hasMore = results.length < total

  const clear = useCallback(() => {
    setQuery('')
    setResults([])
    setPage(1)
    setTotal(0)
    setError(null)
  }, [])

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }
    if (query.trim() === '') {
      setResults([])
      setPage(1)
      setTotal(0)
      setError(null)
      return
    }
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      setError(null)
      try {
        const { Search = [], totalResults = 0 } = await searchMovies(query, 1)
        setResults(Search)
        setPage(1)
        setTotal(Number(totalResults) || 0)
      } catch (e) {
        setError(e.message || 'Failed to search')
      } finally {
        setLoading(false)
      }
    }, DEBOUNCE_MS)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return
    const next = page + 1
    setLoading(true)
    try {
      const { Search = [] } = await searchMovies(query, next)
      setResults((prev) => [...prev, ...Search])
      setPage(next)
    } catch (e) {
      setError(e.message || 'Failed to load more')
    } finally {
      setLoading(false)
    }
  }, [loading, hasMore, page, query])

  return { query, setQuery, results, loading, error, hasMore, loadMore, clear }
}

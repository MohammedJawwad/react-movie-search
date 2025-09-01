const API_BASE = 'https://www.omdbapi.com/'

function getKey() {
  const key = import.meta.env.VITE_OMDB_API_KEY
  if (!key) throw new Error('Missing OMDb API key. Add VITE_OMDB_API_KEY to your .env file.')
  return key
}

async function http(url) {
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error('Network error: ' + res.status)
    const data = await res.json()
    if (data.Response === 'False') {
      throw new Error(data.Error || 'API error')
    }
    return data
  } catch (e) {
    if (e.name === 'TypeError') {
      // likely network connectivity issue
      throw new Error('Network connectivity issue. Please check your connection.')
    }
    throw e
  }
}

export async function searchMovies(term, page = 1) {
  const key = getKey()
  const url = `${API_BASE}?apikey=${key}&s=${encodeURIComponent(term)}&page=${page}`
  return http(url)
}

export async function getMovieById(imdbID) {
  const key = getKey()
  const url = `${API_BASE}?apikey=${key}&i=${encodeURIComponent(imdbID)}&plot=full`
  return http(url)
}

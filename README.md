# 🎬 Movie Search Application

A React + Vite app to search movies via the OMDb API. Includes debounced search, details modal, favorites with localStorage, loading states, error handling, and responsive design.

---

## 🚀 Setup Instructions
1. Clone the repository (or unzip the provided zip).

```
   git clone 
   cd react-movie-search
```
2. Install dependencies:
```
npm install
```

3. Get a free API key from OMDb

4. Create a .env file in the project root:
 ```
 REACT_APP_OMDB_API_KEY=your_api_key_here
 ```

5. Start the app:
```
npm run dev
```
6. Open the local URL printed in terminal.

---

# ✨ Features Implemented

✅ Movie search with debouncing (500ms)

✅ Movie details modal with extended info

✅ Favorites system with localStorage persistence

✅ Error handling for API + network issues

✅ Responsive design (mobile-first grid & modal)

✅ Loading states (spinners, badges)

✅ “Load more” pagination

---
# 🛠️ Technical Decisions

State management: Kept lightweight with React hooks (useState, useEffect, useMemo). No external state libraries needed.

Custom hooks:

useMovieSearch → handles debounced API calls, pagination, error/loading state.

useFavorites → persists favorites in localStorage.

API integration: Encapsulated fetch logic in movieService.js with centralized error handling.

Vite chosen for faster dev experience and simpler config.

---

# ⚡ Challenges and Solutions

401 Unauthorized error: Initially API key was pasted with full URL → solved by requiring only the raw key and validating env variable.

Handling “No results” gracefully: Added a badge and reset states when query is empty.

Poster images missing (N/A): Added a fallback poster asset.

Modal performance: Used conditional rendering + cleanup to avoid memory leaks.

---
# 🔮 Future Improvements

Add search filters (by year, type, rating).

Implement infinite scroll instead of “Load more” button.

Add unit tests with React Testing Library.

Convert to TypeScript for type safety.

Improve accessibility with keyboard focus trapping inside the modal.

# © Jawwad.

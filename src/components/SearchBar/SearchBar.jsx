import React from 'react'

export default function SearchBar({ value, onChange, onClear }) {
  return (
    <div className="inputWrap" role="search">
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search movies... (e.g., Inception)"
        aria-label="Search movies"
      />
      {value && (
        <button className="button secondary" onClick={onClear} aria-label="Clear search">
          Clear
        </button>
      )}
    </div>
  )
}

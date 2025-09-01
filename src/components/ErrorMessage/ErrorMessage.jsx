import React from 'react'

export default function ErrorMessage({ message }) {
  return (
    <div role="alert" style={{ background: '#1b2437', border: '1px solid #ef4444', color: 'white', padding: 12, borderRadius: 12, margin: '12px 0' }}>
      ⚠️ {message}
    </div>
  )
}

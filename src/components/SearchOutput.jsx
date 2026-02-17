import React from 'react'

export default function SearchOutput({ result }) {
  if (!result) return <div className="card p-3 text-muted">No search executed yet.</div>

  const { tripType, origin, destination, departDate, returnDate, passengers, timestamp } = result

  return (
    <div className="card p-3">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h5 className="mb-1">Search Output</h5>
          <div className="text-muted small">{new Date(timestamp).toLocaleString()}</div>
        </div>
        <div className="text-end">
          <span className="badge bg-secondary me-1">{tripType}</span>
          <span className="badge bg-info text-dark">{passengers} pax</span>
        </div>
      </div>

      <div className="mb-3">
        <strong>{origin}</strong> → <strong>{destination || '—'}</strong>
      </div>

      <div className="output-pre mb-2">
        <pre className="m-0" style={{whiteSpace:'pre-wrap'}}>{JSON.stringify({ departDate, returnDate }, null, 2)}</pre>
      </div>

      <div className="text-muted small">Click Search to copy this payload or use it to call an API.</div>
    </div>
  )
}

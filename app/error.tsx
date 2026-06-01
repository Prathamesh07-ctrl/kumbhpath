'use client'

/**
 * Route-level error boundary for page crashes.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h2 style={{ color: '#f97316', marginBottom: '0.5rem' }}>Something went wrong</h2>
      <pre
        style={{
          maxWidth: '42rem',
          width: '100%',
          background: '#f5f1ed',
          border: '1px solid #e8dcd4',
          borderRadius: 8,
          padding: '1rem',
          overflow: 'auto',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          color: '#b91c1c',
          fontSize: '0.875rem',
        }}
      >
        {error.message}
      </pre>
      {error.digest ? (
        <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.5rem' }}>
          Digest: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => reset()}
        style={{
          marginTop: '1.25rem',
          padding: '0.625rem 1.25rem',
          background: '#f97316',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          cursor: 'pointer',
        }}
      >
        Try again
      </button>
    </div>
  )
}

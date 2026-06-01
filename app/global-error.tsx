'use client'

/**
 * Catches uncaught errors in the root layout and shows the real message
 * instead of a blank white screen.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: '2rem',
          fontFamily: 'system-ui, sans-serif',
          background: '#1a1a1a',
          color: '#fafaf5',
          minHeight: '100vh',
        }}
      >
        <h1 style={{ color: '#f97316', marginTop: 0 }}>KumbhPath — Application Error</h1>
        <p style={{ opacity: 0.85 }}>
          The app crashed during rendering. Details are shown below.
        </p>
        <pre
          style={{
            background: '#0f0f0f',
            border: '1px solid #444',
            borderRadius: 8,
            padding: '1rem',
            overflow: 'auto',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            color: '#fca5a5',
          }}
        >
          {error.message}
          {error.stack ? `\n\n${error.stack}` : ''}
        </pre>
        {error.digest ? (
          <p style={{ fontSize: '0.875rem', opacity: 0.7 }}>Digest: {error.digest}</p>
        ) : null}
        <button
          type="button"
          onClick={() => reset()}
          style={{
            marginTop: '1rem',
            padding: '0.75rem 1.5rem',
            background: '#f97316',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          Try again
        </button>
      </body>
    </html>
  )
}

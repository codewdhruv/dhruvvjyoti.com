'use client';

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  if (process.env.NODE_ENV === 'development') {
    console.error(error);
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <p>Something went wrong loading this page.</p>
      <p style={{ fontSize: '14px', color: '#666' }}>
        Try a hard refresh. If you are in dev, stop the server, run{' '}
        <code>rm -rf .next</code>, then <code>npm run dev</code> again.
      </p>
    </div>
  );
}

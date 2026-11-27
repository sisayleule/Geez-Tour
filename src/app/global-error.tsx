'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          backgroundColor: '#F6F0E4',
          color: '#1C1B19',
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }}
      >
        <main style={{ maxWidth: '520px', width: '100%' }}>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#A8452B',
              marginBottom: '12px',
            }}
          >
            Geez Tour
          </p>
          <h1
            style={{
              fontSize: '32px',
              lineHeight: 1.15,
              fontWeight: 600,
              margin: '0 0 16px 0',
            }}
          >
            Something went wrong on our side.
          </h1>
          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#3E3A32',
              margin: '0 0 28px 0',
            }}
          >
            Please try again, or return to the home page to continue planning
            your journey.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                backgroundColor: '#C8963E',
                color: '#1C1B19',
                border: '1px solid #C8963E',
                borderRadius: '2px',
                padding: '12px 24px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                minHeight: '44px',
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'transparent',
                color: '#1C1B19',
                border: '1px solid rgba(28, 27, 25, 0.4)',
                borderRadius: '2px',
                padding: '12px 24px',
                fontSize: '15px',
                fontWeight: 500,
                textDecoration: 'none',
                minHeight: '44px',
              }}
            >
              Back to Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}

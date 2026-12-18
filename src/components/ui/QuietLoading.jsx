import { useEffect, useState } from 'react';

/**
 * What shows while sign-in or the account check is in flight: just the app's
 * background, so opening Genius Websites from Genius HQ goes straight from HQ
 * to the page — no "Signing you in…" spinner, no full-screen spinner flashing
 * for a fraction of a second (Luis, 2026-12-18).
 *
 * Only if the wait runs past `delayMs` does the app's usual spinner appear,
 * so a genuinely slow connection still gets told something is happening.
 */
export default function QuietLoading({ delayMs = 1500 }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf9f7]" aria-busy="true">
      {slow && (
        <div
          className="w-8 h-8 border-4 border-gray-300 border-t-[#cc0000] rounded-full animate-spin"
          role="status"
          aria-label="Loading"
        />
      )}
    </div>
  );
}

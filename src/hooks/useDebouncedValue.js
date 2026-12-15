import { useEffect, useState } from 'react';

/**
 * Delays updating a fast-changing value (e.g. search input) until the user pauses typing.
 */
export function useDebouncedValue(value, delayMs = 180) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

import { useCallback, useEffect, useState } from 'react';

/**
 * Syncs React state with localStorage safely.
 * Falls back cleanly in private browsing or SSR environments and stays
 * synchronized if the same key changes in another browser tab.
 */
export function usePersistedState(key, initialValue) {
  const readValue = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [value, setValue] = useState(readValue);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Private browsing / quota errors shouldn't break interactive UI state
    }
  }, [key, value]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === key) {
        setValue(readValue());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, readValue]);

  return [value, setValue];
}

import { useEffect } from 'react';

/**
 * Invokes `handler` when the Escape key is pressed while `enabled` is true.
 */
export function useEscapeKey(enabled, handler) {
  useEffect(() => {
    if (!enabled) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') handler();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled, handler]);
}

/**
 * Keeps the browser tab title aligned with the active page or product.
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    if (!title) return;
    document.title = `${title} | TAFFYKIDS`;
  }, [title]);
}

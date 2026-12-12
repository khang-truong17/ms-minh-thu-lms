/**
 * Computes the wrapped focus index inside a modal focus trap.
 * Returns -1 when there are no focusable elements.
 */
export function getWrappedFocusIndex(
  totalFocusable: number,
  currentIndex: number,
  shiftKey: boolean,
): number {
  if (totalFocusable <= 0) return -1;
  if (currentIndex < 0 || currentIndex >= totalFocusable) {
    return shiftKey ? totalFocusable - 1 : 0;
  }
  if (shiftKey) {
    return currentIndex === 0 ? totalFocusable - 1 : currentIndex - 1;
  }
  return currentIndex === totalFocusable - 1 ? 0 : currentIndex + 1;
}

export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

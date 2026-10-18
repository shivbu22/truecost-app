import { useCallback } from 'react';

/**
 * Custom hook for creating ripple effects on click.
 * Adds a ripple element at the click position within the target element.
 */
export function useRipple() {
  const createRipple = useCallback((e) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    // Remove existing ripples
    const existing = target.querySelectorAll('.ripple');
    existing.forEach((r) => r.remove());

    target.appendChild(ripple);

    // Cleanup after animation
    setTimeout(() => ripple.remove(), 700);
  }, []);

  return createRipple;
}

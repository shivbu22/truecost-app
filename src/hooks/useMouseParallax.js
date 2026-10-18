import { useState, useEffect, useCallback } from 'react';

/**
 * Tracks mouse position and returns normalized parallax offsets (-1 to 1).
 * Used for 3D tilt effects on cards and background parallax.
 */
export function useMouseParallax(intensity = 1) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = useCallback((e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const nx = ((e.clientX - cx) / cx) * intensity;
    const ny = ((e.clientY - cy) / cy) * intensity;
    setOffset({ x: nx, y: ny });
  }, [intensity]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [handleMove]);

  return offset;
}

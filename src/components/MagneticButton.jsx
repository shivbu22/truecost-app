import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

/**
 * A button that:
 * 1. Magnetically tracks the cursor on hover (slight pull toward mouse)
 * 2. Has a 3D depress animation on click
 * 3. Shimmering gradient sweep on hover
 */
export default function MagneticButton({
  children,
  onClick,
  disabled = false,
  className = '',
  style = {},
}) {
  const btnRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (disabled) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.15;
    const dy = (e.clientY - cy) * 0.15;
    btn.style.transform = `translate(${dx}px, ${dy}px) perspective(600px) rotateX(${-dy * 0.3}deg) rotateY(${dx * 0.3}deg)`;
  }, [disabled]);

  const handleMouseLeave = useCallback(() => {
    const btn = btnRef.current;
    if (btn) {
      btn.style.transform = 'translate(0, 0) perspective(600px) rotateX(0) rotateY(0)';
    }
  }, []);

  return (
    <motion.button
      ref={btnRef}
      className={`btn-magnetic ${className}`}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.94, rotateX: 3 }}
      style={style}
    >
      {children}
    </motion.button>
  );
}

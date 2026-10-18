import { motion } from 'framer-motion';

/**
 * Renders text where each character flips in from a 3D rotateX(90°).
 * Creates a cinematic, staggered entrance effect.
 */
export default function Text3DFlip({
  text,
  delay = 0,
  stagger = 0.035,
  style = {},
  className = '',
}) {
  const chars = text.split('');

  return (
    <span
      className={`perspective-container ${className}`}
      style={{ display: 'inline-flex', flexWrap: 'wrap', ...style }}
      aria-label={text}
    >
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={{ opacity: 0, rotateX: 90, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
          transition={{
            delay: delay + i * stagger,
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            display: 'inline-block',
            transformOrigin: 'bottom center',
            whiteSpace: char === ' ' ? 'pre' : 'normal',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

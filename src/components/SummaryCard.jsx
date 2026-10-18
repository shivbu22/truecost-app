import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Copy, Check, Quote } from 'lucide-react';
import { useRipple } from '../hooks/useRipple';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';

export default function SummaryCard({ data, accentClass = '' }) {
  const [copied, setCopied] = useState(false);
  const ripple = useRipple();
  const { ref, isVisible } = useScrollReveal();

  const emiCount = useCountUp(data.emi || 0, isVisible, 1000);
  const totalCount = useCountUp(data.total_cost?.grand_total || 0, isVisible, 1400);

  const handleCopy = async (e) => {
    ripple(e);
    try {
      await navigator.clipboard.writeText(data.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Split summary into sentences for staggered text-mask reveal
  const sentences = data.summary
    ? data.summary.match(/[^.!?]+[.!?]+/g) || [data.summary]
    : ['No summary available.'];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card ${accentClass}`}
      style={{ padding: '28px' }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--surface-3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <BookOpen size={18} color="#A78BFA" />
          </div>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}>
              Plain English Summary
            </h3>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}>
              What this agreement actually means
            </span>
          </div>
        </div>

        <button className="btn-ghost ripple-container" onClick={handleCopy} style={{ padding: '8px 12px' }}>
          {copied ? (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--success)' }}>
              <Check size={14} /> Copied
            </motion.div>
          ) : (
            <><Copy size={14} /> Copy</>
          )}
        </button>
      </div>

      {/* ━━━ Summary Text — Text Mask Reveal ━━━ */}
      <div style={{
        position: 'relative',
        padding: '20px 24px',
        background: 'var(--surface-2)',
        borderRadius: 'var(--radius-md)',
        borderLeft: '4px solid var(--primary)',
      }}>
        <Quote size={18} color="#6C63FF" style={{ opacity: 0.3, marginBottom: '8px' }} />
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.9375rem',
          lineHeight: 1.75,
          color: 'var(--text-primary)',
        }}>
          {sentences.map((sentence, si) => (
            <span key={si} className="text-reveal-container" style={{ display: 'inline' }}>
              <motion.span
                className="text-reveal-word"
                initial={{ y: '100%', opacity: 0 }}
                animate={isVisible ? { y: 0, opacity: 1 } : {}}
                transition={{
                  delay: 0.3 + si * 0.12,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ display: 'inline' }}
              >
                {sentence}
              </motion.span>
            </span>
          ))}
        </div>
      </div>

      {/* Quick Stats — animated counters with glow */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        marginTop: '20px',
      }}>
        {[
          { label: 'Monthly EMI', value: `₹${emiCount.toLocaleString()}`, color: '#6C63FF' },
          { label: 'Tenure', value: `${data.tenure_months} months`, color: 'var(--accent)' },
          { label: 'Total Cost', value: `₹${totalCount.toLocaleString()}`, color: '#A855F7' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 0.5 + i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
            whileHover={{ y: -4, scale: 1.03 }}
            style={{
              padding: '16px',
              background: 'var(--surface-1)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
              cursor: 'default',
            }}
          >
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: 800,
              color: stat.color,
            }}>
              {stat.value}
            </div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              color: 'var(--text-muted)',
              marginTop: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

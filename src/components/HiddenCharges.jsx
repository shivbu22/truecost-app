import { motion } from 'framer-motion';
import { AlertTriangle, ShieldCheck, Clock, IndianRupee, ChevronRight, Receipt } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function HiddenCharges({ data, accentClass = '' }) {
  const charges = data.hidden_charges || [];
  const hasCharges = charges.length > 0;
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card ${accentClass}`}
      style={{ padding: '28px', overflow: 'hidden' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.div
            animate={isVisible && hasCharges ? { rotate: [0, -5, 5, -3, 0] } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            style={{
              width: '38px', height: '38px', borderRadius: 'var(--radius-sm)',
              background: hasCharges
                ? 'var(--warning-muted)'
                : 'var(--success-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            {hasCharges
              ? <AlertTriangle size={18} color="var(--warning)" />
              : <ShieldCheck size={18} color="var(--success)" />
            }
          </motion.div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Hidden Charges Radar
              <Receipt size={14} color="var(--text-muted)" style={{ opacity: 0.5 }} />
            </h3>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {hasCharges ? `${charges.length} charges detected` : 'Scan complete'}
            </span>
          </div>
        </div>

        {hasCharges && (
          <motion.div
            className="badge badge-medium"
            initial={{ scale: 0 }}
            animate={isVisible ? { scale: 1 } : {}}
            transition={{ delay: 0.5, type: 'spring', stiffness: 400, damping: 15 }}
          >
            <span className="pulse-dot" />
            {charges.length} Found
          </motion.div>
        )}
      </div>

      {/* ━━━ Receipt Paper Scroll — charges unroll from top ━━━ */}
      {hasCharges ? (
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)', rotateX: -12, opacity: 0.3 }}
          animate={isVisible ? { clipPath: 'inset(0 0 0% 0)', rotateX: 0, opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: 'top center',
            perspective: '800px',
          }}
          className="paper-texture receipt-tear-edge"
        >
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            padding: '4px',
            background: 'rgba(0, 0, 0, 0.08)',
            borderRadius: 'var(--radius-md)',
          }}>
            {charges.map((charge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 16px',
                  background: 'var(--surface-2)',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'default',
                  position: 'relative',
                  zIndex: 2,
                }}
                whileHover={{
                  x: 6,
                  background: 'var(--surface-3)',
                  boxShadow: 'var(--shadow-overlay)',
                }}
              >
                {/* Row number indicator — receipt style */}
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.625rem',
                  color: 'var(--text-muted)',
                  opacity: 0.5,
                  width: '16px',
                  textAlign: 'right',
                  flexShrink: 0,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </div>

                <div style={{
                  width: '32px', height: '32px', borderRadius: 'var(--radius-sm)',
                  background: charge.amount > 0 ? 'var(--danger-muted)' : 'var(--warning-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {charge.amount > 0
                    ? <IndianRupee size={14} color="var(--danger)" />
                    : <AlertTriangle size={14} color="var(--warning)" />
                  }
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>
                    {charge.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <Clock size={11} />
                    {charge.when}
                  </div>
                </div>

                <motion.div
                  style={{
                    fontFamily: 'var(--font-display)', fontSize: '0.9375rem', fontWeight: 700,
                    color: charge.amount > 0 ? 'var(--danger)' : 'var(--text-muted)', whiteSpace: 'nowrap',
                  }}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isVisible ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  {charge.amount > 0 ? `₹${charge.amount.toLocaleString()}` : 'Variable'}
                </motion.div>

                <ChevronRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              </motion.div>
            ))}
          </div>

          {/* Receipt total line */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ delay: 1.0, duration: 0.5 }}
            style={{
              marginTop: '12px',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '2px dashed rgba(255, 255, 255, 0.06)',
              transformOrigin: 'left center',
            }}
          >
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Total Hidden Charges
            </span>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 800,
              color: 'var(--danger)',
            }}>
              ₹{charges.reduce((sum, c) => sum + (c.amount || 0), 0).toLocaleString()}
            </span>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          style={{
            textAlign: 'center', padding: '32px',
            background: 'var(--success-muted)',
            borderRadius: 'var(--radius-lg)',
          }}
        >
          <ShieldCheck size={40} color="var(--success)" style={{ marginBottom: '12px' }} />
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--success)', marginBottom: '4px' }}>
            No Hidden Charges Detected
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            This agreement appears transparent
          </p>
        </motion.div>
      )}

      {/* Warnings */}
      {data.warnings?.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)',
            textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px',
          }}>
            ⚠️ Additional Warnings
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {data.warnings.map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
                style={{
                  padding: '10px 14px',
                  background: 'rgba(251, 191, 36, 0.04)',
                  borderRadius: 'var(--radius-sm)',
                  borderLeft: '2px solid rgba(251, 191, 36, 0.3)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                {w}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

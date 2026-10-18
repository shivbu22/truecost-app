import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, AlertCircle, TrendingDown } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const RISK_CONFIG = {
  Low: {
    color: '#22C55E',
    bgColor: 'rgba(34, 197, 94, 0.08)',
    borderColor: 'rgba(34, 197, 94, 0.25)',
    glowColor: 'rgba(34, 197, 94, 0.15)',
    gradient: 'linear-gradient(135deg, #22C55E, #14B8A6)',
    icon: ShieldCheck,
    label: 'Low Risk',
    arcAngle: 55,
    message: 'This agreement appears fair with minimal hidden costs.',
  },
  Medium: {
    color: '#FBBF24',
    bgColor: 'rgba(251, 191, 36, 0.08)',
    borderColor: 'rgba(251, 191, 36, 0.25)',
    glowColor: 'rgba(251, 191, 36, 0.15)',
    gradient: 'linear-gradient(135deg, #FBBF24, #F59E0B)',
    icon: Shield,
    label: 'Medium Risk',
    arcAngle: 110,
    message: 'Some charges may increase total cost beyond expectation.',
  },
  High: {
    color: '#FF4D6D',
    bgColor: 'rgba(255, 77, 109, 0.08)',
    borderColor: 'rgba(255, 77, 109, 0.25)',
    glowColor: 'rgba(255, 77, 109, 0.15)',
    gradient: 'linear-gradient(135deg, #FF4D6D, #EC4899)',
    icon: ShieldAlert,
    label: 'High Risk',
    arcAngle: 165,
    message: 'Significant hidden costs detected. Review carefully before signing.',
  },
};

function RiskGauge({ level, config, isVisible }) {
  const normalizedAngle = config.arcAngle;
  const circumference = 2 * Math.PI * 55;
  const arcLength = (normalizedAngle / 180) * (circumference / 2);

  return (
    <div style={{ position: 'relative', width: '180px', height: '110px', margin: '0 auto' }}>
      <svg width="180" height="110" viewBox="0 0 180 110">
        {/* Background arc */}
        <path
          d="M 15 100 A 75 75 0 0 1 165 100"
          fill="none"
          stroke="var(--surface-3)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Glowing filled arc */}
        <motion.path
          d="M 15 100 A 75 75 0 0 1 165 100"
          fill="none"
          stroke={`url(#gauge-gradient-${level})`}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          initial={{ strokeDashoffset: circumference }}
          animate={isVisible ? { strokeDashoffset: circumference - arcLength } : {}}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: `drop-shadow(0 0 10px ${config.glowColor})` }}
        />
        <defs>
          <linearGradient id={`gauge-gradient-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={config.color} />
            <stop offset="100%" stopColor={level === 'High' ? '#EC4899' : level === 'Medium' ? '#F59E0B' : '#14B8A6'} />
          </linearGradient>
        </defs>
      </svg>

      {/* Center label */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isVisible ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.8, type: 'spring', stiffness: 300, damping: 15 }}
        style={{
          position: 'absolute', bottom: '4px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center',
        }}
      >
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: config.color,
        }}>
          {level}
        </div>
      </motion.div>
    </div>
  );
}

export default function RiskMeter({ data, accentClass = '' }) {
  const level = data.risk_level || 'Medium';
  const config = RISK_CONFIG[level] || RISK_CONFIG.Medium;
  const Icon = config.icon;
  const reasons = data.risk_reasons || [];
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.25, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card ${accentClass}`}
      style={{ padding: '28px' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.div
            animate={isVisible ? { rotate: [0, -8, 8, -4, 0] } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            style={{
              width: '38px', height: '38px', borderRadius: 'var(--radius-sm)',
              background: config.bgColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1px solid ${config.borderColor}`,
            }}
          >
            <Icon size={18} color={config.color} />
          </motion.div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Risk Assessment
            </h3>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              AI-powered risk scoring
            </span>
          </div>
        </div>

        <motion.div
          className={`badge badge-${level.toLowerCase()}`}
          initial={{ scale: 0 }}
          animate={isVisible ? { scale: 1 } : {}}
          transition={{ delay: 0.5, type: 'spring', stiffness: 400, damping: 15 }}
        >
          <span className="pulse-dot" />
          {config.label}
        </motion.div>
      </div>

      {/* Gauge */}
      <RiskGauge level={level} config={config} isVisible={isVisible} />

      {/* Message */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.9, duration: 0.4 }}
        style={{
          textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: '0.8125rem',
          color: 'var(--text-secondary)', margin: '16px 0 24px', lineHeight: 1.5,
        }}
      >
        {config.message}
      </motion.p>

      {/* Risk Factors — staggered with 3D slide */}
      {reasons.length > 0 && (
        <div>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)',
            textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '12px',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            <TrendingDown size={13} />
            Risk Factors
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15, rotateY: -5 }}
                animate={isVisible ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ delay: 1.0 + i * 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 4, borderColor: config.borderColor }}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: '10px',
                  padding: '12px 14px',
                  background: config.bgColor,
                  borderRadius: 'var(--radius-sm)',
                  borderLeft: `2px solid ${config.borderColor}`,
                  cursor: 'default',
                  transition: 'border-color 0.2s',
                }}
              >
                <AlertCircle size={14} color={config.color} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.8125rem',
                  color: 'var(--text-secondary)', lineHeight: 1.5,
                }}>
                  {reason}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

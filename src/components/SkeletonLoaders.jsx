import { motion } from 'framer-motion';

function SkeletonBox({ width = '100%', height = '16px', radius = 'var(--radius-sm)', style = {} }) {
  return (
    <div
      className="shimmer"
      style={{
        width,
        height,
        borderRadius: radius,
        ...style,
      }}
    />
  );
}

export function SkeletonCard({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card"
      style={{ padding: '28px' }}
    >
      {/* Header skeleton */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <SkeletonBox width="36px" height="36px" radius="var(--radius-sm)" />
        <div style={{ flex: 1 }}>
          <SkeletonBox width="60%" height="16px" style={{ marginBottom: '8px' }} />
          <SkeletonBox width="40%" height="12px" />
        </div>
        <SkeletonBox width="80px" height="28px" radius="var(--radius-full)" />
      </div>

      {/* Content skeleton */}
      <div style={{
        padding: '20px',
        background: 'var(--surface-2)',
        borderRadius: 'var(--radius-md)',
        marginBottom: '20px',
      }}>
        <SkeletonBox width="100%" height="14px" style={{ marginBottom: '10px' }} />
        <SkeletonBox width="90%" height="14px" style={{ marginBottom: '10px' }} />
        <SkeletonBox width="70%" height="14px" />
      </div>

      {/* Stats skeleton */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            padding: '14px',
            background: 'var(--surface-2)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}>
            <SkeletonBox width="60px" height="20px" />
            <SkeletonBox width="50px" height="12px" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function SkeletonChartCard({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card"
      style={{ padding: '28px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <SkeletonBox width="36px" height="36px" radius="var(--radius-sm)" />
        <div style={{ flex: 1 }}>
          <SkeletonBox width="55%" height="16px" style={{ marginBottom: '8px' }} />
          <SkeletonBox width="35%" height="12px" />
        </div>
      </div>

      {/* Chart area */}
      <div style={{
        padding: '24px',
        background: 'var(--surface-2)',
        borderRadius: 'var(--radius-lg)',
        marginBottom: '20px',
        textAlign: 'center',
      }}>
        <SkeletonBox width="100px" height="12px" style={{ margin: '0 auto 12px' }} />
        <SkeletonBox width="140px" height="32px" style={{ margin: '0 auto 8px' }} />
        <SkeletonBox width="120px" height="12px" style={{ margin: '0 auto' }} />
      </div>

      {/* Bar chart skeleton */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: '24px',
        height: '120px',
        padding: '0 16px',
      }}>
        <SkeletonBox width="60px" height="100px" radius="8px 8px 0 0" />
        <SkeletonBox width="60px" height="65px" radius="8px 8px 0 0" />
        <SkeletonBox width="60px" height="40px" radius="8px 8px 0 0" />
      </div>
    </motion.div>
  );
}

export function SkeletonListCard({ delay = 0, items = 4 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card"
      style={{ padding: '28px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <SkeletonBox width="36px" height="36px" radius="var(--radius-sm)" />
        <div style={{ flex: 1 }}>
          <SkeletonBox width="50%" height="16px" style={{ marginBottom: '8px' }} />
          <SkeletonBox width="30%" height="12px" />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {Array.from({ length: items }).map((_, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '14px 16px',
            background: 'var(--surface-2)',
            borderRadius: 'var(--radius-md)',
          }}>
            <SkeletonBox width="32px" height="32px" radius="var(--radius-sm)" />
            <div style={{ flex: 1 }}>
              <SkeletonBox width="70%" height="14px" style={{ marginBottom: '6px' }} />
              <SkeletonBox width="40%" height="11px" />
            </div>
            <SkeletonBox width="60px" height="16px" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function SkeletonGaugeCard({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card"
      style={{ padding: '28px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <SkeletonBox width="36px" height="36px" radius="var(--radius-sm)" />
        <div style={{ flex: 1 }}>
          <SkeletonBox width="45%" height="16px" style={{ marginBottom: '8px' }} />
          <SkeletonBox width="30%" height="12px" />
        </div>
        <SkeletonBox width="90px" height="28px" radius="var(--radius-full)" />
      </div>

      {/* Gauge skeleton */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <SkeletonBox width="160px" height="90px" radius="80px 80px 0 0" />
      </div>

      <SkeletonBox width="70%" height="14px" style={{ margin: '16px auto 24px' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            padding: '12px 14px',
            background: 'var(--surface-2)',
            borderRadius: 'var(--radius-sm)',
          }}>
            <SkeletonBox width={`${80 - i * 10}%`} height="13px" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}
